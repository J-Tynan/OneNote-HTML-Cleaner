import assert from 'node:assert/strict';
import path from 'node:path';
import JSZip from 'jszip';
import { expect } from '@playwright/test';
import { chromium } from 'playwright';
import { startStaticServer } from './playwright-server-helper.js';

const fixtures = path.join(process.cwd(), 'Tests', 'fixtures');
const mht = path.join(process.cwd(), 'Tests', 'Test File.mht');
const mhtml = path.join(fixtures, 'mht-full-snippet.mhtml');

async function openApp(browser, url, viewport) {
  const context = await browser.newContext({ viewport, acceptDownloads: true });
  const page = await context.newPage();
  await page.goto(url, { waitUntil: 'networkidle' });
  return { context, page };
}

async function downloadBytes(page, button, extension) {
  const [download] = await Promise.all([
    page.waitForEvent('download', { timeout: 15000 }),
    button.click()
  ]);
  assert.equal(await download.failure(), null);
  assert.ok(download.suggestedFilename().endsWith(extension), download.suggestedFilename());
  const chunks = [];
  for await (const chunk of await download.createReadStream()) chunks.push(chunk);
  const bytes = Buffer.concat(chunks);
  assert.ok(bytes.length > 0, 'download must not be empty');
  return bytes;
}

async function queueAndConvert(page, inputs) {
  await page.locator('#fileInput').setInputFiles(inputs);
  const rows = page.locator('.file-item');
  await expect(rows).toHaveCount(inputs.length);
  await expect(rows.locator('.file-item__status').filter({ hasText: /queued/i })).toHaveCount(inputs.length);
  await expect(page.locator('#convertButton')).toBeEnabled();
  await page.locator('#convertButton').click();
  await expect(rows.locator('.file-item__status').filter({ hasText: /success/i }))
    .toHaveCount(inputs.length, { timeout: 30000 });
  await expect(page.locator('#downloadZip')).toBeEnabled();
}

async function zipFiles(bytes) {
  const zip = await JSZip.loadAsync(bytes);
  return Object.values(zip.files).filter((entry) => !entry.dir);
}

async function checkDefaultBatch(browser, url) {
  const { context, page } = await openApp(browser, url);
  try {
    await page.locator('#advancedOptions summary').click();
    await expect(page.locator('#autoConvertEnabled')).toBeChecked();
    await expect(page.locator('#externalizeCssEnabled')).not.toBeChecked();
    await expect(page.locator('#experimentalExportEnabled')).not.toBeChecked();
    await expect(page.locator('#toolbarEnabled')).not.toBeChecked();
    await expect(page.locator('#convertedPageThemeToggleEnabled')).not.toBeChecked();
    await expect(page.locator('#exportFormat')).toBeDisabled();
    await page.locator('#autoConvertEnabled').uncheck();

    await queueAndConvert(page, [mht, mhtml]);
    const files = await zipFiles(await downloadBytes(page, page.locator('#downloadZip'), '.zip'));
    assert.equal(files.length, 2, 'default batch ZIP must contain two HTML files');
    const htmlFiles = files.filter((file) => file.name.endsWith('.html'));
    assert.equal(htmlFiles.length, 2);
    const outputs = await Promise.all(htmlFiles.map((file) => file.async('string')));
    assert.ok(outputs.some((html) => /Test note 1/i.test(html)), 'MHT content is missing');
    assert.ok(outputs.some((html) => /Row A/.test(html) && /data:image\/png;base64,/i.test(html)),
      'MHTML content or embedded image is missing');
    for (const html of outputs) {
      assert.match(html, /<main\b/i);
      assert.match(html, /<h1\b/i);
      assert.doesNotMatch(html, /data-onc-toolbar=["']v1["']/i);
      assert.doesNotMatch(html, /data-onc-converted-theme-toggle=["']v1["']/i);
    }

    const mhtmlRow = page.locator('.file-item').filter({ hasText: 'mht-full-snippet.mhtml' });
    await mhtmlRow.locator('[data-select-id]').check();
    const selected = await zipFiles(await downloadBytes(page, page.locator('#downloadSelected'), '.zip'));
    assert.equal(selected.length, 1, 'selected ZIP must contain only the selected page');
    assert.match(await selected[0].async('string'), /Row A/);
  } finally {
    await context.close();
  }
}

async function checkHtmlOptions(browser, url) {
  const { context, page } = await openApp(browser, url);
  try {
    await page.locator('#advancedOptions summary').click();
    await page.locator('#autoConvertEnabled').uncheck();
    await page.locator('#externalizeCssEnabled').check();
    await expect(page.locator('#externalizeCssMode')).toHaveValue('shared');
    await page.locator('#toolbarEnabled').check();
    await page.locator('#convertedPageThemeToggleEnabled').check();
    await queueAndConvert(page, [mhtml]);

    const files = await zipFiles(await downloadBytes(page, page.locator('#downloadZip'), '.zip'));
    const html = files.find((file) => file.name.endsWith('.html'));
    const css = files.find((file) => file.name === 'converted-shared.css');
    assert.ok(html, 'externalized ZIP must contain HTML');
    assert.ok(css, 'externalized ZIP must contain the shared stylesheet');
    assert.ok((await css.async('string')).trim(), 'shared stylesheet must not be empty');
    const output = await html.async('string');
    assert.match(output, /Row A/);
    assert.match(output, /data-onc-toolbar=["']v1["']/i);
    assert.match(output, /data-onc-converted-theme-toggle=["']v1["']/i);
    const cssHref = await page.evaluate((source) => {
      const doc = new DOMParser().parseFromString(source, 'text/html');
      return [...doc.querySelectorAll('link[rel="stylesheet"]')].map((link) => link.getAttribute('href'));
    }, output);
    assert.ok(cssHref.includes('converted-shared.css'), `HTML must link to the ZIP stylesheet: ${cssHref}`);
  } finally {
    await context.close();
  }
}

async function checkMarkdown(browser, url) {
  const { context, page } = await openApp(browser, url);
  try {
    await page.locator('#advancedOptions summary').click();
    await page.locator('#autoConvertEnabled').uncheck();
    await page.locator('#experimentalExportEnabled').check();
    await page.locator('#exportFormat').selectOption('markdown');
    await expect(page.locator('#markdownFlavor')).toBeVisible();
    await page.locator('#markdownFlavor').selectOption('obsidian');
    await expect(page.locator('#toolbarEnabled')).toBeDisabled();
    await expect(page.locator('#convertedPageThemeToggleEnabled')).toBeDisabled();
    await queueAndConvert(page, [mhtml]);
    const row = page.locator('.file-item');
    await row.locator('[data-actions-menu-trigger]').click();
    const markdown = await downloadBytes(page, row.locator('[data-download-id]'), '.md');
    assert.match(markdown.toString('utf8'), /Row A/);
    await page.locator('#experimentalExportEnabled').uncheck();
    await expect(page.locator('#exportFormat')).toBeDisabled();
    await expect(page.locator('#toolbarEnabled')).toBeEnabled();
    await expect(page.locator('#convertedPageThemeToggleEnabled')).toBeEnabled();
    await page.locator('#fileInput').setInputFiles(mht);
    const fallbackRow = page.locator('.file-item').filter({ hasText: 'Test File.mht' });
    await expect(fallbackRow.locator('.file-item__status')).toHaveText(/queued/i);
    await page.locator('#convertButton').click();
    await expect(fallbackRow.locator('.file-item__status')).toHaveText(/success/i, { timeout: 30000 });
    await fallbackRow.locator('[data-actions-menu-trigger]').click();
    const html = await downloadBytes(page, fallbackRow.locator('[data-download-id]'), '.html');
    assert.match(html.toString('utf8'), /Test note 1/i);
  } finally {
    await context.close();
  }
}

async function checkUnsupported(browser, url) {
  const { context, page } = await openApp(browser, url);
  try {
    await page.locator('#helpButton').click();
    const help = page.locator('#helpModal p').filter({ hasText: 'Native .one section conversion' });
    await expect(help).toContainText(/experimental/i);
    await expect(help).toContainText(/incomplete or inaccurate/i);
    await expect(help).toContainText(/\.onepkg.*not supported/i);
    await page.locator('#helpCloseButton').click();
    await page.locator('#dropzone').evaluate((dropzone) => {
      const transfer = new DataTransfer();
      transfer.items.add(new File(['unsupported package'], 'notebook.onepkg'));
      transfer.items.add(new File(['unsupported document'], 'document.docx'));
      dropzone.dispatchEvent(new DragEvent('drop', { bubbles: true, dataTransfer: transfer }));
    });
    const row = page.locator('.file-item').filter({ hasText: 'notebook.onepkg' });
    await expect(row.locator('.file-item__status')).toHaveText(/unsupported/i);
    await expect(row).toContainText(/package conversion is not enabled/i);
    await expect(row).toContainText(/\.mht or \.mhtml/i);
    const otherRow = page.locator('.file-item').filter({ hasText: 'document.docx' });
    await expect(otherRow.locator('.file-item__status')).toHaveText(/unsupported/i);
    await expect(otherRow).toContainText(/file type is not supported/i);
    await expect(page.locator('.file-item [data-download-id]')).toHaveCount(0);
    await expect(page.locator('#downloadZip')).toBeDisabled();
  } finally {
    await context.close();
  }
}

async function checkResponsive(browser, url, viewport) {
  const { context, page } = await openApp(browser, url, viewport);
  try {
    await page.locator('#advancedOptions summary').click();
    await page.locator('#autoConvertEnabled').uncheck();
    await queueAndConvert(page, [mhtml]);
    await page.locator('.file-item [data-select-id]').check();
    await expect(page.locator('#downloadSelected')).toBeEnabled();

    const layout = await page.evaluate(() => {
      const elements = [
        '#importButton', '#advancedOptions', '#convertButton', '#statusPanel',
        '.file-item', '#downloadSelected', '#downloadZip'
      ];
      return {
        width: window.innerWidth,
        scrollWidth: document.documentElement.scrollWidth,
        elements: elements.map((selector) => {
          const element = document.querySelector(selector);
          const rect = element.getBoundingClientRect();
          return { selector, left: rect.left, right: rect.right, width: rect.width, height: rect.height };
        })
      };
    });
    assert.ok(layout.scrollWidth <= layout.width + 1, `${viewport.width}px horizontal overflow: ${JSON.stringify(layout)}`);
    for (const rect of layout.elements) {
      assert.ok(rect.width > 0 && rect.height > 0 && rect.left >= -1 && rect.right <= layout.width + 1,
        `${viewport.width}px control outside viewport: ${JSON.stringify(rect)}`);
    }
    const selected = await zipFiles(await downloadBytes(page, page.locator('#downloadSelected'), '.zip'));
    assert.equal(selected.length, 1);
    assert.match(await selected[0].async('string'), /Row A/);
  } finally {
    await context.close();
  }
}

const server = await startStaticServer(process.cwd());
let browser;
try {
  browser = await chromium.launch({ headless: true });
  await checkDefaultBatch(browser, server.baseUrl);
  await checkHtmlOptions(browser, server.baseUrl);
  await checkMarkdown(browser, server.baseUrl);
  await checkUnsupported(browser, server.baseUrl);
  for (const viewport of [{ width: 390, height: 844 }, { width: 820, height: 1180 }]) {
    await checkResponsive(browser, server.baseUrl, viewport);
  }
  console.log(`release-smoke-playwright: OK (Chromium ${browser.version()})`);
} finally {
  if (browser) await browser.close();
  await server.close();
}
