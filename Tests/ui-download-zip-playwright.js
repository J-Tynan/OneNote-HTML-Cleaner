import assert from 'node:assert/strict';
import path from 'node:path';
import JSZip from 'jszip';
import { chromium } from 'playwright';
import { startStaticServer } from './playwright-server-helper.js';

async function checkDownload(page, button, index, extension) {
  const [download] = await Promise.all([
    page.waitForEvent('download', { timeout: 15000 }),
    button.click()
  ]);
  let timeout;
  const failure = await Promise.race([
    download.failure(),
    new Promise((_, reject) => {
      timeout = setTimeout(() => reject(new Error('Download did not finish within 15 seconds')), 15000);
    })
  ]).finally(() => clearTimeout(timeout));
  assert.equal(failure, null, `Download failed: ${failure}`);
  assert(download.suggestedFilename().endsWith(extension));

  const chunks = [];
  for await (const chunk of await download.createReadStream()) chunks.push(chunk);
  const bytes = Buffer.concat(chunks);
  assert(bytes.length > 0, 'Download must not be empty');

  await page.waitForFunction((i) => window.__downloadProbes[i]?.readComplete, index, { timeout: 5000 });
  const probe = await page.evaluate((i) => window.__downloadProbes[i], index);
  assert.equal(probe.error, null, `Download URL became inaccessible before the next task: ${probe.error}`);
  assert.equal(probe.size, bytes.length, 'Download URL should contain the downloaded data');
  await page.waitForFunction((i) => window.__downloadProbes[i]?.revoked, index, { timeout: 5000 });
  const stillAccessible = await page.evaluate(async (i) => {
    try {
      await fetch(window.__downloadProbes[i].url);
      return true;
    } catch {
      return false;
    }
  }, index);
  assert.equal(stillAccessible, false, 'Download URL should be released after use');
  return bytes;
}

(async () => {
  const serverHandle = await startStaticServer(process.cwd());
  const url = `${serverHandle.baseUrl}/Tests/ui-download-zip.html`;

  let browser;
  try {
    const channel = process.argv.includes('--edge') ? 'msedge' : undefined;
    browser = await chromium.launch({ headless: true, channel });
    const ctx = await browser.newContext({ acceptDownloads: true });
    const page = await ctx.newPage();
    await page.goto(url, { waitUntil: 'networkidle' });

    // Wait for the final PASS message to appear (gives the page time to run)
    await page.waitForFunction(() => {
      return document.body && document.body.innerText && document.body.innerText.includes('PASS: ZIP generation invoked (JSZip.generateAsync called)');
    }, { timeout: 5000 });

    // Ensure all PASS messages are present
    const text = await page.evaluate(() => document.body.innerText);
    const checks = [
      'PASS: Per-file Download menu item rendered',
      'PASS: Per-file menu keyboard navigation works',
      'PASS: Per-file download blocked when CSS sidecar exists',
      'PASS: Per-file download attempted with title-derived filename',
      'PASS: Per-file download inlines bundled stylesheet for standalone HTML',
      'PASS: Download ZIP button enabled',
      'PASS: ZIP generation invoked (JSZip.generateAsync called)',
      'PASS: ZIP uses title-derived page filenames',
      'PASS: ZIP includes externalized CSS sidecar asset',
      'PASS: ZIP omits deferred export enhancement stylesheet',
      'PASS: ZIP avoids extra bundled stylesheet file in shared mode',
      'PASS: ZIP uses only converted-shared.css for shared externalized HTML pages',
      'PASS: ZIP still inlines bundled stylesheet for non-externalized HTML pages',
      'PASS: ZIP keeps deferred export HTML self-contained without packaging styles.css',
      'PASS: ZIP includes fallback README warning for missing sidecar'
    ];

    for (const chk of checks) {
      if (!text.includes(chk)) {
        throw new Error('Missing expected check: ' + chk);
      }
    }

    const app = await ctx.newPage();
    await app.goto(serverHandle.baseUrl, { waitUntil: 'networkidle' });
    await app.locator('#fileInput').setInputFiles(path.join(process.cwd(), 'Tests', 'Test File.mht'));
    await app.waitForFunction(() => [...document.querySelectorAll('.file-item__status')]
      .some((row) => /success/i.test(row.textContent || '')), null, { timeout: 30000 });

    await app.evaluate(() => {
      window.__downloadProbes = [];
      const click = HTMLAnchorElement.prototype.click;
      const revoke = URL.revokeObjectURL.bind(URL);
      HTMLAnchorElement.prototype.click = function () {
        if (this.download && this.href.startsWith('blob:')) {
          const url = this.href;
          const probe = { url, size: 0, error: null, readComplete: false, revoked: false };
          window.__downloadProbes.push(probe);
          setTimeout(async () => {
            try {
              const response = await fetch(url);
              probe.size = (await response.blob()).size;
            } catch (error) {
              probe.error = String(error);
            } finally {
              probe.readComplete = true;
            }
          }, 0);
        }
        return click.call(this);
      };
      URL.revokeObjectURL = (url) => {
        const probe = window.__downloadProbes.find((item) => item.url === url);
        if (probe) probe.revoked = true;
        revoke(url);
      };
    });

    const allBytes = await checkDownload(app, app.locator('#downloadZip'), 0, '.zip');
    const allZip = await JSZip.loadAsync(allBytes);
    assert.match(await allZip.file('Test File.html').async('string'), /Test note 1/i);

    await app.locator('.file-item [data-select-id]').first().check();
    const selectedBytes = await checkDownload(app, app.locator('#downloadSelected'), 1, '.zip');
    const selectedZip = await JSZip.loadAsync(selectedBytes);
    assert.match(await selectedZip.file('Test File.html').async('string'), /Test note 1/i);

    await app.locator('.file-item [data-actions-menu-trigger]').first().click();
    const htmlBytes = await checkDownload(app, app.locator('[data-download-id]').first(), 2, '.html');
    assert.match(htmlBytes.toString('utf8'), /Test note 1/i);

    console.log('ui-download-zip-playwright: OK');
    await browser.close();
    await serverHandle.close();
    process.exit(0);
  } catch (err) {
    if (browser) await browser.close();
    await serverHandle.close();
    console.error('ui-download-zip-playwright: FAIL', err && err.stack ? err.stack : err);
    process.exit(1);
  }
})();