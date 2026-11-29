import { chromium } from 'playwright';
import { startStaticServer } from './playwright-server-helper.js';

(async () => {
  const serverHandle = await startStaticServer(process.cwd());
  const url = `${serverHandle.baseUrl}/`;

  let browser;
  try {
    browser = await chromium.launch({ headless: true });
    const ctx = await browser.newContext();
    const page = await ctx.newPage();

    page.on('console', (msg) => console.log('PAGE LOG:', msg.text()));
    page.on('pageerror', (err) => console.log('PAGE ERROR:', err && err.stack ? err.stack : err));

    await page.goto(url, { waitUntil: 'networkidle' });

    const importText = await page.locator('.import-stage').innerText();
    if (/\.onepkg|recovery may be incomplete/i.test(importText)) {
      throw new Error('Expected native format guidance to be in Help, not the import area');
    }

    await page.locator('#helpButton').click();
    const nativeHelp = page.locator('#helpModal p').filter({ hasText: 'Native .one section conversion' });
    const nativeHelpText = await nativeHelp.innerText();
    if (!await nativeHelp.isVisible()
      || !/experimental/i.test(nativeHelpText)
      || !/incomplete or inaccurate/i.test(nativeHelpText)
      || !/review/i.test(nativeHelpText)
      || !/\.onepkg.*not supported/i.test(nativeHelpText)) {
      throw new Error(`Expected native format limitations in Help, got: ${nativeHelpText}`);
    }
    await page.locator('#helpCloseButton').click();

    // A malformed native section must fail during worker preflight and expose
    // the specific reason without offering a download.
    await page.setInputFiles('#fileInput', {
      name: 'test.one',
      mimeType: 'application/octet-stream',
      buffer: Buffer.from('dummy')
    });

    // Wait for the file list entry to render and assert it contains 'error'.
    await page.waitForSelector('.file-item');
    const statusText = await page.$eval('.file-item__status', (el) => el.textContent);
    if (!/error/i.test(statusText || '')) {
      throw new Error('Expected UI to mark malformed .one input as an error — got: ' + String(statusText));
    }

    const detailText = await page.$eval('.file-item__detail', (el) => el.textContent || '');
    if (!/does not have a supported OneNote section signature/i.test(detailText)) {
      throw new Error(`Expected native signature failure guidance, got: ${detailText}`);
    }

    const menuTrigger = page.locator('[data-actions-menu-trigger]');
    await menuTrigger.click();
    const menuItems = await page.locator('[role="menuitem"]').count();
    const hasDownloadAction = await page.locator('[data-download-id]').count();
    if (menuItems !== 1 || hasDownloadAction !== 0) {
      throw new Error(`Expected only Remove in malformed-file actions menu, got ${JSON.stringify({ menuItems, hasDownloadAction })}`);
    }

    console.log('unsupported-file-playwright: OK');
    await browser.close();
    await serverHandle.close();
    process.exit(0);
  } catch (err) {
    if (browser) await browser.close();
    await serverHandle.close();
    console.error('unsupported-file-playwright: FAIL', err && err.stack ? err.stack : err);
    process.exit(1);
  }
})();