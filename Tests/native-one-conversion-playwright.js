import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import JSZip from 'jszip';
import { chromium } from 'playwright';
import { startStaticServer } from './playwright-server-helper.js';

const fixturePath = path.resolve(process.cwd(), 'Tests', 'Test section.one');
const fixture = fs.readFileSync(fixturePath);

async function downloadZip(page, selector) {
  const [download] = await Promise.all([
    page.waitForEvent('download', { timeout: 10000 }),
    page.locator(selector).click()
  ]);
  const chunks = [];
  for await (const chunk of await download.createReadStream()) chunks.push(chunk);
  return JSZip.loadAsync(Buffer.concat(chunks));
}

(async () => {
  const serverHandle = await startStaticServer(process.cwd());
  let browser;
  try {
    browser = await chromium.launch({ headless: true });
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto(`${serverHandle.baseUrl}/`, { waitUntil: 'networkidle' });

    await page.setInputFiles('#fileInput', {
      name: 'Test Section.one',
      mimeType: 'application/octet-stream',
      buffer: fixture
    });

    await page.waitForFunction(() => Array.from(document.querySelectorAll('.file-item'))
      .some((row) => /Test Section/i.test(row.textContent || '') && /partial/i.test(row.textContent || '')),
    { timeout: 8000 });

    const sectionRow = page.locator('.file-item.workbench-row', { hasText: 'Test Section' });
    await sectionRow.locator('[data-expand-id]').click();
    const pageRow = page.locator('.file-item.workbench-row', { hasText: 'Search & Tags' });
    if (await sectionRow.locator('.file-item__type').textContent() !== 'Section' || await pageRow.locator('.file-item__type').textContent() !== 'Page') {
      throw new Error('Expected native hierarchy rows to identify sections and pages');
    }
    const detailText = await page.$eval('.file-item__detail', (element) => element.textContent || '');
    if (!/Converted \d+ native page.*heuristic recovery.*Review the output before use/i.test(detailText)) {
      throw new Error(`Expected partial native conversion summary, got: ${detailText}`);
    }

    await page.evaluate(async () => {
      const { state } = await import('./src/ui.js');
      const nativePage = state.queue[0].nativeResult.pages[0];
      nativePage.resources.push({
        path: nativePage.path.replace(/[^/]+$/, '_resources/probe.bin'),
        bytes: new Uint8Array([0, 128, 255])
      });
      nativePage.html += '<a href="_resources/probe.bin">Resource</a>';
    });
    assert.equal(await page.locator('#downloadZip').isDisabled(), false, 'Native output should enable Download all');
    const allZip = await downloadZip(page, '#downloadZip');
    const allPages = Object.keys(allZip.files).filter((name) => name.endsWith('.html'));
    assert.equal(allPages.length, 1, 'Download all should contain the converted native page');
    const metadataName = allPages[0].replace(/\.html$/, '.metadata.json');
    const metadata = JSON.parse(await allZip.file(metadataName).async('string'));
    assert.equal(metadata.path, allPages[0], 'Native metadata should reference the packaged page');
    const resourceName = allPages[0].replace(/[^/]+$/, '_resources/probe.bin');
    assert.deepEqual(await allZip.file(resourceName).async('uint8array'), new Uint8Array([0, 128, 255]));
    assert.match(await allZip.file(allPages[0]).async('string'), /href="_resources\/probe\.bin"/);

    await pageRow.locator('[data-select-id]').check();
    if (await page.locator('#downloadSelected').isDisabled()) {
      throw new Error('Selecting a native page should enable Download selected');
    }

    await pageRow.locator('[data-actions-menu-trigger]').click();
    const download = pageRow.locator('[data-download-id]');
    if (await download.count() !== 1 || !/Download page ZIP/i.test(await download.textContent() || '') || !await download.getAttribute('data-native-page-path')) {
      throw new Error('Expected a page-specific native ZIP download action');
    }
    const selectedZip = await downloadZip(page, '#downloadSelected');
    const selectedPages = Object.keys(selectedZip.files).filter((name) => name.endsWith('.html'));
    assert.equal(selectedPages.length, 1, 'Download selected should contain only the selected native page');
    assert(allPages.some((name) => name.endsWith(selectedPages[0])), 'Selected page should be included in Download all');

    await page.setInputFiles('#fileInput', [
      { name: 'Test Section.one', mimeType: 'application/octet-stream', buffer: fixture },
      { name: 'Test File.mht', mimeType: 'multipart/related', buffer: fs.readFileSync(path.resolve(process.cwd(), 'Tests', 'Test File.mht')) }
    ]);
    await page.waitForFunction(() => {
      const rows = [...document.querySelectorAll('.file-item')];
      return rows.some((row) => /Test File\.mht/i.test(row.textContent || '') && /success/i.test(row.textContent || ''))
        && rows.filter((row) => row.querySelector('.file-item__type')?.textContent === 'Section'
          && /partial|success/i.test(row.querySelector('.file-item__status')?.textContent || '')).length === 2;
    }, null, { timeout: 30000 });
    const mixedZip = await downloadZip(page, '#downloadZip');
    const mixedPages = Object.keys(mixedZip.files).filter((name) => name.endsWith('.html'));
    assert.equal(mixedPages.length, allPages.length * 2 + 1, 'Mixed archive should retain both native sections and the MHT output');
    assert(mixedPages.includes('Test File.html'), 'Mixed archive should contain the MHT output');

    await page.locator('#clearFilesButton').click();
    await page.setInputFiles('#fileInput', path.resolve(process.cwd(), 'Tests', 'onenote-fixtures', 'Fixture-2.one'));
    await page.waitForFunction(() => [...document.querySelectorAll('.file-item__type')]
      .some((type) => type.textContent === 'Section'
        && /partial|success/i.test(type.parentElement?.querySelector('.file-item__status')?.textContent || '')),
    null, { timeout: 30000 });
    await page.locator('[data-expand-id]').first().click();
    const multiZip = await downloadZip(page, '#downloadZip');
    assert.equal(Object.keys(multiZip.files).filter((name) => name.endsWith('.html')).length, 2, 'Download all should contain both native pages');
    await page.locator('.file-item').filter({ hasText: 'Normal Page 1' }).locator('[data-select-id]').check();
    const onePageZip = await downloadZip(page, '#downloadSelected');
    const onePageNames = Object.keys(onePageZip.files).filter((name) => name.endsWith('.html'));
    assert.equal(onePageNames.length, 1);
    assert.match(onePageNames[0], /Normal Page 1/i);

    console.log('native-one-conversion-playwright: OK');
  } catch (error) {
    console.error('native-one-conversion-playwright: FAIL', error && error.stack ? error.stack : error);
    process.exitCode = 1;
  } finally {
    if (browser) await browser.close();
    await serverHandle.close();
  }
})();