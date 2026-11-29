import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { chromium } from 'playwright';
import { startRouteServer } from './playwright-server-helper.js';
import { setupNodeTestEnvironment } from './node-test-helper.js';
import { parseMht } from '../src/pipeline/mht.js';
import { runPipeline } from '../src/pipeline/pipeline.js';

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

(async () => {
  await setupNodeTestEnvironment();
  const injectorPath = path.resolve(process.cwd(), 'src', 'pipeline', 'toolbarInjector.js');
  const injector = await import(pathToFileURL(injectorPath).href);

  const base = '<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Converted Page</title></head><body><main><h1>Converted</h1><h2 id="summary-heading" style="color:#1E4E79">Summary</h2><ul><li id="study-question" style="color:#000000">Study Questions</li></ul><p><span id="code-red" style="color:#c00000; background: white">var</span><span id="code-blue" style="color:#1861A7; background: white">\"Hello\"</span></p><p>Body</p></main></body></html>';
  const withToolbarBase = '<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Converted Page</title></head><body><main><h1>Converted</h1><p>Body</p></main></body></html>';

  const standardHtml = injector.injectConvertedPageThemeToggle(base, {
    ConvertedPageThemeToggleEnabled: true,
    ExperimentalExportEnabled: false,
    ExportFormat: 'html'
  });

  const toolbarInjected = injector.injectOutputToolbar(withToolbarBase, {
    ToolbarEnabled: true,
    ToolbarEditToggleEnabled: true,
    ToolbarMetadataToggleEnabled: true,
    ToolbarBundleMode: 'inline',
    SourceName: 'Sample.mht',
    SourceKind: 'mht',
    Profile: 'onenote',
    WarningSummary: { total: 0, info: 0, warning: 0, error: 0 }
  });

  const toolbarHtml = injector.injectConvertedPageThemeToggle(toolbarInjected, {
    ConvertedPageThemeToggleEnabled: true,
    ExperimentalExportEnabled: false,
    ExportFormat: 'html'
  });

  const rawMht = fs.readFileSync(path.resolve('Tests', 'Test Basic Text.mht'), 'latin1');
  const parsedMht = parseMht(rawMht);
  assert(parsedMht.html, 'Expected Basic Text MHT to contain HTML');
  const fixture = await runPipeline(parsedMht.html, {
    ConvertedPageThemeToggleEnabled: true,
    InjectTailwindCss: false,
    imageMap: parsedMht.imageMap
  });

  const highlightInput = `<!doctype html><html lang="en"><head><title>Highlights</title></head><body><main>
    <p id="yellow-block" style="background:yellow">Structural background</p>
    <p><span id="named" style="background:yellow">Named <strong id="nested-color" style="color:#c00000">colored</strong></span>
    <span id="hex" style="background-color:#ff0">Hex</span>
    <span id="long-hex" style="background-color:#FFFF00">Long hex</span>
    <span id="rgb" style="background:rgb(255,255,0)">RGB</span>
    <span id="important" style="background:yellow !important;color:#c00000 !important">Important <strong id="important-child" style="color:#000000 !important">child</strong></span>
    <span id="other" style="background:lime;color:#c00000">Other</span>
    <span id="outside" style="color:#c00000">Outside</span></p>
    <p><span id="repeated-1" style="background:yellow;font-weight:bold">One</span>
    <span id="repeated-2" style="background:yellow;font-weight:bold">Two</span>
    <span id="repeated-3" style="background:yellow;font-weight:bold">Three</span></p>
    </main></body></html>`;
  const highlightConfig = { ConvertedPageThemeToggleEnabled: true, InjectTailwindCss: false, CollapseInlineStyles: true };
  const inlineHighlights = await runPipeline(highlightInput, highlightConfig);
  assert(inlineHighlights.logs.some(entry => entry.step === 'CollapseInlineStyles'), 'Expected repeated highlight styles to exercise collapsing');
  const externalHighlights = await runPipeline(highlightInput, {
    ...highlightConfig,
    ExternalizeCssEnabled: true,
    ExternalizeCssMode: 'shared'
  });
  const externalCss = externalHighlights.assets.find(asset => asset.type === 'text/css');
  assert(externalCss, 'Expected externalized CSS asset');
  const disabledHighlights = await runPipeline(highlightInput, {
    ...highlightConfig,
    ConvertedPageThemeToggleEnabled: false
  });
  assert(!disabledHighlights.output.includes('onc-yellow-highlight'), 'Expected no highlight markers when the theme toggle is disabled');
  const externalHtml = externalHighlights.output.replace('</head>', '<link rel="stylesheet" href="/highlights.css"></head>');

  const serverHandle = await startRouteServer({
    '/standard': standardHtml,
    '/toolbar': toolbarHtml,
    '/fixture': fixture.output,
    '/highlights-inline': inlineHighlights.output,
    '/highlights-external': externalHtml,
    '/highlights.css': { body: externalCss.content, headers: { 'Content-Type': 'text/css' } }
  });
  const baseUrl = serverHandle.baseUrl;

  let browser;
  try {
    browser = await chromium.launch({ headless: true });
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto(`${baseUrl}/standard`, { waitUntil: 'networkidle' });
    await page.waitForSelector('#onc-converted-theme-toggle');

    await page.evaluate(() => {
      try { localStorage.setItem('onc:converted-theme:' + location.pathname, 'light'); } catch (_err) {}
    });
    await page.reload({ waitUntil: 'networkidle' });
    await page.waitForSelector('#onc-converted-theme-toggle');

    const initialTheme = await page.evaluate(() => document.documentElement.getAttribute('data-onc-converted-theme'));
    assert(initialTheme === 'light', 'Expected default converted-page theme to be light');
    const initialIcon = await page.textContent('#onc-converted-theme-toggle');
    assert((initialIcon || '').trim() === '🔆', `Expected light-theme toggle icon to be 🔆, got ${(initialIcon || '').trim()}`);
    const initialToggleChrome = await page.evaluate(() => {
      const toggle = document.getElementById('onc-converted-theme-toggle');
      if (!toggle) return { borderTopWidth: '', backgroundColor: '' };
      const style = getComputedStyle(toggle);
      return { borderTopWidth: style.borderTopWidth, backgroundColor: style.backgroundColor };
    });
    assert(initialToggleChrome.borderTopWidth === '0px', `Expected icon-only toggle with no border, got ${initialToggleChrome.borderTopWidth}`);

    await page.click('#onc-converted-theme-toggle');
    const blackTheme = await page.evaluate(() => document.documentElement.getAttribute('data-onc-converted-theme'));
    assert(blackTheme === 'black', 'Expected converted-page theme to switch to black on click');
    const blackIcon = await page.textContent('#onc-converted-theme-toggle');
    assert((blackIcon || '').trim() === '🌑', `Expected black-theme toggle icon to be 🌑, got ${(blackIcon || '').trim()}`);

    const blackState = await page.evaluate(() => {
      const bodyBg = getComputedStyle(document.body).backgroundColor;
      const heading = document.getElementById('summary-heading');
      const question = document.getElementById('study-question');
      const redToken = document.getElementById('code-red');
      const blueToken = document.getElementById('code-blue');
      return {
        bodyBg,
        headingColor: heading ? getComputedStyle(heading).color : '',
        questionColor: question ? getComputedStyle(question).color : '',
        redTokenColor: redToken ? getComputedStyle(redToken).color : '',
        redTokenBg: redToken ? getComputedStyle(redToken).backgroundColor : '',
        blueTokenColor: blueToken ? getComputedStyle(blueToken).color : '',
        blueTokenBg: blueToken ? getComputedStyle(blueToken).backgroundColor : ''
      };
    });

    assert(blackState.bodyBg === 'rgb(0, 0, 0)', `Expected black-theme body background to be black, got ${blackState.bodyBg}`);
    assert(blackState.questionColor === 'rgb(214, 214, 207)', `Expected Study Questions text to recolor in black theme, got ${blackState.questionColor}`);
    assert(blackState.redTokenColor === 'rgb(192, 0, 0)', `Expected red syntax token color to be preserved, got ${blackState.redTokenColor}`);
    assert(blackState.blueTokenColor === 'rgb(24, 97, 167)', `Expected blue syntax token color to be preserved, got ${blackState.blueTokenColor}`);
    assert(blackState.redTokenBg === 'rgba(0, 0, 0, 0)', `Expected red syntax token white background to be cleared, got ${blackState.redTokenBg}`);
    assert(blackState.blueTokenBg === 'rgba(0, 0, 0, 0)', `Expected blue syntax token white background to be cleared, got ${blackState.blueTokenBg}`);

    await page.reload({ waitUntil: 'networkidle' });
    await page.waitForSelector('#onc-converted-theme-toggle');
    const persistedTheme = await page.evaluate(() => document.documentElement.getAttribute('data-onc-converted-theme'));
    assert(persistedTheme === 'black', 'Expected converted-page theme to persist per file via localStorage');

    for (const route of ['/fixture', '/highlights-inline', '/highlights-external']) {
      await page.goto(`${baseUrl}${route}`, { waitUntil: 'networkidle' });
      const fixturePage = route === '/fixture';
      const highlightSelector = fixturePage ? '.onc-yellow-highlight' : '#named';
      assert(await page.locator(highlightSelector).count() === 1, `${route}: expected a marked yellow highlight`);
      if (fixturePage) {
        assert((await page.locator(highlightSelector).textContent()).includes('Highlighted text.'), 'Expected the MHT fixture highlight text');
      }

      const lightState = await page.evaluate(({ selector, fixturePage }) => {
        const highlight = document.querySelector(selector);
        const nested = fixturePage ? null : document.getElementById('nested-color');
        return {
          bg: getComputedStyle(highlight).backgroundColor,
          nestedColor: nested ? getComputedStyle(nested).color : '',
          importantBg: fixturePage ? '' : getComputedStyle(document.getElementById('important')).backgroundColor,
          importantColor: fixturePage ? '' : getComputedStyle(document.getElementById('important')).color,
          importantChildColor: fixturePage ? '' : getComputedStyle(document.getElementById('important-child')).color,
          importantStyle: fixturePage ? '' : document.getElementById('important').getAttribute('style'),
          importantChildStyle: fixturePage ? '' : document.getElementById('important-child').getAttribute('style')
        };
      }, { selector: highlightSelector, fixturePage });
      assert(lightState.bg === 'rgb(255, 255, 0)', `${route}: expected original yellow highlight in light theme, got ${lightState.bg}`);
      if (!fixturePage) assert(lightState.nestedColor === 'rgb(192, 0, 0)', `${route}: expected original nested text color in light theme`);
      if (!fixturePage) assert(lightState.importantColor === 'rgb(192, 0, 0)' && lightState.importantChildColor === 'rgb(0, 0, 0)', `${route}: expected original important text colors in light theme`);

      await page.click('#onc-converted-theme-toggle');
      const darkState = await page.evaluate(({ selector, fixturePage }) => {
        const highlight = document.querySelector(selector);
        const style = getComputedStyle(highlight);
        const luminance = (color) => {
          const channels = color.match(/\d+/g).slice(0, 3).map(value => {
            const channel = Number(value) / 255;
            return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
          });
          return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
        };
        const contrast = (a, b) => {
          const values = [luminance(a), luminance(b)].sort((x, y) => y - x);
          return (values[0] + 0.05) / (values[1] + 0.05);
        };
        const getStyle = (id, property) => getComputedStyle(document.getElementById(id))[property];
        return {
          bg: style.backgroundColor,
          color: style.color,
          textContrast: contrast(style.color, style.backgroundColor),
          backgroundContrast: contrast(style.backgroundColor, getComputedStyle(document.body).backgroundColor),
          nestedColor: fixturePage ? '' : getStyle('nested-color', 'color'),
          importantColor: fixturePage ? '' : getStyle('important', 'color'),
          importantChildColor: fixturePage ? '' : getStyle('important-child', 'color'),
          importantStyle: fixturePage ? '' : document.getElementById('important').getAttribute('style'),
          importantChildStyle: fixturePage ? '' : document.getElementById('important-child').getAttribute('style'),
          otherBg: fixturePage ? '' : getStyle('other', 'backgroundColor'),
          otherColor: fixturePage ? '' : getStyle('other', 'color'),
          outsideColor: fixturePage ? '' : getStyle('outside', 'color'),
          blockBg: fixturePage ? '' : getStyle('yellow-block', 'backgroundColor'),
          variants: fixturePage ? [] : ['hex', 'long-hex', 'rgb', 'important', 'repeated-1', 'repeated-2', 'repeated-3'].map(id => getStyle(id, 'backgroundColor'))
        };
      }, { selector: highlightSelector, fixturePage });
      assert(darkState.bg === 'rgb(94, 94, 0)', `${route}: expected dark yellow highlight, got ${darkState.bg}`);
      assert(darkState.textContrast >= 4.5, `${route}: text contrast ${darkState.textContrast} must be at least 4.5:1`);
      assert(darkState.backgroundContrast >= 3, `${route}: highlight contrast ${darkState.backgroundContrast} against black must be at least 3:1`);
      if (!fixturePage) {
        assert(darkState.nestedColor === darkState.color, `${route}: expected nested explicit color to use the light foreground`);
        assert(darkState.importantColor === darkState.color && darkState.importantChildColor === darkState.color, `${route}: expected important text colors to use the light foreground`);
        assert(darkState.importantStyle === lightState.importantStyle && darkState.importantChildStyle === lightState.importantChildStyle, `${route}: theme switching must not mutate saved inline styles`);
        assert(darkState.variants.every(bg => bg === darkState.bg), `${route}: expected yellow variants and collapsed highlights to darken`);
        assert(darkState.otherBg === 'rgb(0, 255, 0)' && darkState.otherColor === 'rgb(192, 0, 0)', `${route}: expected other highlight colors unchanged`);
        assert(darkState.outsideColor === 'rgb(192, 0, 0)', `${route}: expected outside text colors unchanged`);
        assert(darkState.blockBg === 'rgb(255, 255, 0)', `${route}: expected structural yellow background unchanged`);
      }
      await page.reload({ waitUntil: 'networkidle' });
      assert(await page.locator('html').getAttribute('data-onc-converted-theme') === 'black', `${route}: expected black theme after reload`);
      const reloadedBg = await page.locator(highlightSelector).evaluate(element => getComputedStyle(element).backgroundColor);
      assert(reloadedBg === darkState.bg, `${route}: expected dark highlight after reload`);
      if (!fixturePage) {
        const reloadedImportant = await page.locator('#important-child').evaluate(element => getComputedStyle(element).color);
        assert(reloadedImportant === darkState.color, `${route}: expected important text color override after reload`);
      }
      await page.click('#onc-converted-theme-toggle');
      const restored = await page.evaluate(({ selector, fixturePage }) => ({
        bg: getComputedStyle(document.querySelector(selector)).backgroundColor,
        nestedColor: fixturePage ? '' : getComputedStyle(document.getElementById('nested-color')).color,
        importantBg: fixturePage ? '' : getComputedStyle(document.getElementById('important')).backgroundColor,
        importantColor: fixturePage ? '' : getComputedStyle(document.getElementById('important')).color,
        importantChildColor: fixturePage ? '' : getComputedStyle(document.getElementById('important-child')).color
      }), { selector: highlightSelector, fixturePage });
      assert(restored.bg === lightState.bg && restored.nestedColor === lightState.nestedColor && restored.importantBg === lightState.importantBg && restored.importantColor === lightState.importantColor && restored.importantChildColor === lightState.importantChildColor, `${route}: expected original light-theme colors after toggling back`);
    }

    await page.goto(`${baseUrl}/toolbar`, { waitUntil: 'networkidle' });
    await page.waitForSelector('#onc-converted-theme-toggle');
    await page.waitForSelector('#onenote-cleaner-toolbar', { state: 'attached' });
    await page.waitForFunction(() => {
      const root = document.getElementById('onenote-cleaner-toolbar');
      return Boolean(root && root.dataset && root.dataset.oncInitialized === '1');
    });

    const defaultHiddenLayout = await page.evaluate(() => {
      const toolbar = document.getElementById('onenote-cleaner-toolbar');
      const toggle = document.getElementById('onc-converted-theme-toggle');
      const reveal = document.getElementById('onc-toolbar-show');
      const toggleRect = toggle ? toggle.getBoundingClientRect() : null;
      const revealRect = reveal ? reveal.getBoundingClientRect() : null;
      return {
        toolbarHidden: Boolean(toolbar && toolbar.hidden),
        toggleTop: toggleRect ? Math.round(toggleRect.top) : -1,
        revealTop: revealRect ? Math.round(revealRect.top) : -1
      };
    });
    assert(defaultHiddenLayout.toolbarHidden === true, 'Expected injected toolbar to be hidden by default');
    assert(defaultHiddenLayout.toggleTop <= 24, `Expected default toggle near top when toolbar hidden, got ${defaultHiddenLayout.toggleTop}`);
    assert(Math.abs(defaultHiddenLayout.toggleTop - defaultHiddenLayout.revealTop) <= 6, `Expected Toolbar reveal button to align with toggle by default, toggleTop=${defaultHiddenLayout.toggleTop} revealTop=${defaultHiddenLayout.revealTop}`);

    await page.click('#onc-toolbar-show');

    const topOffset = await page.evaluate(() => {
      const toggle = document.getElementById('onc-converted-theme-toggle');
      const top = toggle ? getComputedStyle(toggle).top : '0px';
      return Number.parseFloat(top || '0');
    });

    assert(topOffset > defaultHiddenLayout.toggleTop, `Expected converted-page theme toggle to move down when toolbar is shown, default=${defaultHiddenLayout.toggleTop} shown=${topOffset}`);

    await page.click('#onc-converted-theme-toggle');
    const toolbarBlackState = await page.evaluate(() => {
      const toolbar = document.getElementById('onenote-cleaner-toolbar');
      const style = toolbar ? getComputedStyle(toolbar) : null;
      return {
        bg: style ? style.backgroundColor : '',
        color: style ? style.color : ''
      };
    });
    assert(toolbarBlackState.bg === 'rgb(0, 0, 0)', `Expected toolbar background to follow black theme, got ${toolbarBlackState.bg}`);

    const beforeExpandTop = await page.evaluate(() => {
      const toggle = document.getElementById('onc-converted-theme-toggle');
      return toggle ? Number.parseFloat(getComputedStyle(toggle).top || '0') : 0;
    });
    await page.click('[data-onc-action="metadata-toggle"]');
    await page.waitForTimeout(50);
    const expandedTop = await page.evaluate(() => {
      const toggle = document.getElementById('onc-converted-theme-toggle');
      return toggle ? Number.parseFloat(getComputedStyle(toggle).top || '0') : 0;
    });
    assert(expandedTop > beforeExpandTop, `Expected theme toggle to move down when metadata expands, before=${beforeExpandTop} after=${expandedTop}`);

    await page.click('[data-onc-action="hide-toolbar"]');
    await page.waitForSelector('#onc-toolbar-show:not([hidden])');
    const hiddenLayout = await page.evaluate(() => {
      const toggle = document.getElementById('onc-converted-theme-toggle');
      const reveal = document.getElementById('onc-toolbar-show');
      const toolbar = document.getElementById('onenote-cleaner-toolbar');
      const toggleRect = toggle ? toggle.getBoundingClientRect() : null;
      const revealRect = reveal ? reveal.getBoundingClientRect() : null;
      return {
        toolbarHidden: Boolean(toolbar && toolbar.hidden),
        toggleTop: toggleRect ? Math.round(toggleRect.top) : -1,
        revealTop: revealRect ? Math.round(revealRect.top) : -1
      };
    });
    assert(hiddenLayout.toolbarHidden === true, 'Expected toolbar to be hidden after hide action');
    assert(hiddenLayout.toggleTop <= 24, `Expected toggle to return near top when toolbar hidden, got top=${hiddenLayout.toggleTop}`);
    assert(Math.abs(hiddenLayout.toggleTop - hiddenLayout.revealTop) <= 6, `Expected reveal button to align with toggle when hidden, toggleTop=${hiddenLayout.toggleTop} revealTop=${hiddenLayout.revealTop}`);

    await page.click('#onc-toolbar-show');
    const shownTop = await page.evaluate(() => {
      const toggle = document.getElementById('onc-converted-theme-toggle');
      const toolbar = document.getElementById('onenote-cleaner-toolbar');
      return {
        toolbarHidden: Boolean(toolbar && toolbar.hidden),
        top: toggle ? Number.parseFloat(getComputedStyle(toggle).top || '0') : 0
      };
    });
    assert(shownTop.toolbarHidden === false, 'Expected toolbar to reappear after clicking Toolbar reveal button');
    assert(shownTop.top >= 60, `Expected toggle to reposition below restored toolbar, got top=${shownTop.top}`);

    console.log('converted-page-theme-toggle-playwright: OK');
    await browser.close();
    await serverHandle.close();
    process.exit(0);
  } catch (err) {
    if (browser) await browser.close();
    await serverHandle.close();
    console.error('converted-page-theme-toggle-playwright: FAIL', err && err.stack ? err.stack : err);
    process.exit(1);
  }
})();
