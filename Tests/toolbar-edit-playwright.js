import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';
import { injectConvertedPageThemeToggle, injectOutputToolbar } from '../src/pipeline/toolbarInjector.js';
import { startRouteServer } from './playwright-server-helper.js';

const options = { ToolbarEnabled: true, ToolbarEditToggleEnabled: true, ToolbarBundleMode: 'inline' };
const basicText = fs.readFileSync(path.join('Tests', 'Cleaned', 'Test Basic Text.html'), 'utf8');
const mixedText = `<!doctype html><html><head><title>Mixed text</title></head><body>
  <main>Direct text <span id="inline-text">Inline text</span>
    <h1>Title</h1><p>Paragraph</p><pre>Preformatted</pre>
    <blockquote><p>Nested quote</p></blockquote>
    <ul><li>List text<ul><li>Nested item</li></ul></li></ul>
    <table data-onc-table-layout="two-column"><thead><tr><th>Header</th></tr></thead>
      <tbody><tr><td data-onc-col-role="detail"><p>Cell text</p></td></tr></tbody></table>
    <dl><dt>Term</dt><dd>Definition</dd></dl><figure><figcaption>Caption</figcaption></figure>
    <button id="note-button">A control</button>
  </main>
</body></html>`;
const server = await startRouteServer({
  '/basic': injectOutputToolbar(basicText, options),
  '/mixed': injectConvertedPageThemeToggle(injectOutputToolbar(mixedText, options), {
    ConvertedPageThemeToggleEnabled: true, ExportFormat: 'html'
  })
});

let browser;
try {
  browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.addInitScript(() => {
    window.showSaveFilePicker = async () => ({
      async createWritable() {
        return {
          async write(content) { window.savedHtml = content; },
          async close() {}
        };
      }
    });
  });
  await page.goto(`${server.baseUrl}/basic`);
  await page.click('#onc-toolbar-show');

  const blocks = page.locator('main h1, main h2, main h3, main h4, main h5, main h6, main blockquote');
  assert.equal(await blocks.count(), 8, 'Expected the page title, six headings and quote');
  for (const block of await blocks.all()) {
    const before = await block.innerText();
    await block.click();
    await page.keyboard.press('End');
    await page.keyboard.insertText(' edited');
    assert.equal(await block.innerText(), `${before} edited`, `Expected text to be editable: ${before}`);
  }

  await page.locator('main h2').first().evaluate((element) => {
    element.focus();
    const range = document.createRange();
    range.selectNodeContents(element);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
  });
  await page.click('[data-onc-edit-command="italic"]');
  assert(await page.locator('main h2').first().evaluate((element) => Boolean(element.querySelector('i, em'))),
    'Expected the toolbar to format a converted heading');

  await blocks.last().click();
  await page.selectOption('[data-onc-role="style-select"]', 'heading-3');
  assert(await page.locator('main').getByText('Quote edited').evaluate((element) => element.isContentEditable),
    'Text should remain editable after changing its block style');
  assert(await page.locator('main').getByText('Quote edited').evaluate((element) => Boolean(element.closest('h3'))),
    'Expected the toolbar to apply a heading style to the quote');
  await page.click('[data-onc-action="save"]');
  await page.waitForFunction(() => typeof window.savedHtml === 'string');
  const savedText = await page.evaluate(() => new DOMParser().parseFromString(window.savedHtml, 'text/html').querySelector('main').textContent);
  assert(savedText.includes('Heading 6 edited') && savedText.includes('Quote edited'), 'Saved HTML should contain the edits');
  await page.click('[data-onc-action="edit-toggle"]');
  assert.equal(await page.locator('main [contenteditable="true"]').count(), 0, 'Disabling edit should remove editable targets');
  assert.equal(await page.getByText('Quote edited').count(), 1, 'Edits should survive disabling edit');
  await page.click('[data-onc-action="edit-toggle"]');
  assert(await page.getByText('Quote edited').evaluate((element) => element.isContentEditable), 'Quote should be editable after re-enabling');

  await page.goto(`${server.baseUrl}/mixed`);
  await page.click('#onc-toolbar-show');
  const textStates = await page.locator('main').evaluate((main) => {
    const walker = document.createTreeWalker(main, NodeFilter.SHOW_TEXT);
    const states = [];
    while (walker.nextNode()) {
      const text = walker.currentNode;
      if (!text.nodeValue.trim() || text.parentElement.closest('button')) continue;
      states.push([text.nodeValue.trim(), text.parentElement.isContentEditable]);
    }
    return states;
  });
  for (const [text, editable] of textStates) assert(editable, `Expected editable note text: ${text}`);
  assert.equal(await page.locator('main, table, thead, tbody, tr').evaluateAll(
    (elements) => elements.some((element) => element.hasAttribute('contenteditable'))
  ), false, 'Structural containers should not become editing hosts');
  assert.equal(await page.locator('#note-button, #onc-converted-theme-toggle, #onenote-cleaner-toolbar').evaluateAll(
    (elements) => elements.some((element) => element.isContentEditable)
  ), false, 'Controls should not be editable');

  for (const [selector, text] of [
    ['main > [data-onc-edit-wrapper]', 'Direct text'],
    ['#inline-text [data-onc-edit-wrapper]', 'Inline text'],
    ['th', 'Header'],
    ['td p', 'Cell text']
  ]) {
    const target = page.locator(selector);
    await target.click();
    await page.keyboard.press('End');
    await page.keyboard.insertText(' edited');
    assert((await target.innerText()).endsWith(' edited'), `Expected typing to update ${text}`);
  }
  await page.click('[data-onc-action="hide-toolbar"]');
  assert.equal(await page.locator('[data-onc-editable], [data-onc-edit-wrapper]').count(), 0,
    'Hiding the toolbar should remove temporary editing hosts');
  const unwrappedText = await page.locator('main').innerText();
  assert(/Direct text\s+edited/.test(unwrappedText), `Unwrapping must preserve edits: ${unwrappedText}`);
  assert.equal(await page.locator('table').getAttribute('data-onc-table-layout'), 'two-column');
  assert.equal(await page.locator('td').getAttribute('data-onc-col-role'), 'detail');
  await page.click('#onc-toolbar-show');
  assert(await page.locator('main > [data-onc-edit-wrapper]').evaluate((element) => element.isContentEditable));

  console.log('toolbar-edit-playwright: OK');
} finally {
  if (browser) await browser.close();
  await server.close();
}
