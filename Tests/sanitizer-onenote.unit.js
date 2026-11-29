import assert from 'node:assert';
import { JSDOM } from 'jsdom';
import { disableTestLogging, ensureDomParserGlobals } from './node-test-helper.js';
import * as sanitize from '../src/pipeline/sanitize.js';
import { FIXTURE_FILES, readFixture } from './fixtures.js';
import { parseMht } from '../src/pipeline/mht.js';
import { runPipeline } from '../src/pipeline/pipeline.js';

ensureDomParserGlobals();

function sanitizeHtml(html) {
  const dom = new JSDOM(html);
  const doc = dom.window.document;
  sanitize.removeOneNoteMeta(doc);
  sanitize.removeOfficeArtifacts(doc);
  sanitize.normalizeTableCellParagraphMargins(doc);
  sanitize.sanitizeImageAttributes(doc);
  sanitize.removeNbsp(doc);
  return doc.documentElement.outerHTML;
}

function normalizeFooterGap(html) {
  const dom = new JSDOM(html);
  const doc = dom.window.document;
  sanitize.normalizeContentBlankLineSpacers(doc);
  sanitize.ensureCreatedWithOneNoteFooterGap(doc);
  return doc.documentElement.outerHTML;
}

function normalizeContentBlankLineSpacersHtml(html) {
  const dom = new JSDOM(html);
  const doc = dom.window.document;
  sanitize.normalizeContentBlankLineSpacers(doc);
  return doc.documentElement.outerHTML;
}

function normalizeLeadingTagParagraphIndentHtml(html) {
  const dom = new JSDOM(html);
  const doc = dom.window.document;
  sanitize.normalizeLeadingTagParagraphIndent(doc);
  return doc.documentElement.outerHTML;
}

(function main() {
  console.log('running OneNote sanitizer unit tests');
  const cases = [
    {
      name: 'basic xmlns and links',
      input: '<html xmlns:o="urn:foo"><head><link rel="Main-File" href=x></head><body>Hello</body></html>',
      forbid: ['xmlns:o', 'Main-File'],
    },
    {
      name: 'mso attributes removal',
      input: '<p class="MsoNormal" style="mso-style-name:Normal;font-size:12pt">text</p>',
      forbid: ['MsoNormal', 'mso-style-name'],
    },
    {
      name: 'spacerun collapse',
      input: '<span style="mso-spacerun:yes"> </span>',
      forbid: ['mso-spacerun'],
      expectContains: [' '],
    },
    {
      name: 'bullet span flatten',
      input: '<span>•</span>',
      expectContains: ['•'],
    },
    {
      name: 'list style cleaning',
      input: '<ul style="padding-left:40px;mso-list:l0 level1 lfo1"><li>one</li></ul>',
      forbid: ['mso-list'],
    },
    {
      name: 'table cell paragraph margin normalization',
      input: '<table><tr><td><p><code style="margin:0in">Header 1</code></p></td><td><p style="margin:0in">Row 1</p></td></tr></table>',
      expectContains: ['<p style="margin: 0"><code style="margin:0in">Header 1</code></p>', '<p style="margin:0in">Row 1</p>'],
    }
  ];

  let failed = false;
  for (const c of cases) {
    const out = sanitizeHtml(c.input);
    if (c.forbid) {
      for (const token of c.forbid) {
        if (out.includes(token)) {
          console.error(`${c.name}: output still contains ${token}`);
          failed = true;
        }
      }
    }
    if (c.expectContains) {
      for (const token of c.expectContains) {
        if (!out.includes(token)) {
          console.error(`${c.name}: output missing expected ${token}`);
          failed = true;
        }
      }
    }
    if (!failed) console.log(`${c.name}: OK`);
  }

  const footerGapInput = `
    <html><body><main>
      <div>
        <p><img src="data:image/png;base64,AAAA" width="16" height="16" alt="GemIcon"></p>
      </div>
      <div>
        <p>Created with OneNote.</p>
      </div>
    </main></body></html>
  `;
  const footerGapOutput = normalizeFooterGap(footerGapInput);
  if (!footerGapOutput.includes('data:image/png;base64,AAAA')) {
    console.error('footer gap normalization should not remove image-only paragraphs before footer');
    failed = true;
  } else if (!/Created with OneNote\.<\/p>/.test(footerGapOutput) || !/margin-left:\s*8px/i.test(footerGapOutput)) {
    console.error('footer gap normalization should add a small left inset to the Created with OneNote footer');
    failed = true;
  } else if (!failed) {
    console.log('footer gap icon preservation: OK');
  }

  const detailCellSpacerInput = `
    <html><body><main>
      <table><tr>
        <td>Cues</td>
        <td>Notes</td>
        <td>Extras</td>
      </tr><tr>
        <td style="font-size:11.0pt">Label</td>
        <td>
          <p style="margin:0;font-family:Calibri;font-size:11.0pt">First line</p>
          <p style="margin:0;font-family:Calibri;font-size:11.0pt"> </p>
          <p style="margin:0;font-family:Calibri;font-size:11.0pt">Second line</p>
        </td>
        <td>
          <p style="margin:0;font-size:1pt"> </p>
        </td>
      </tr></table>
    </main></body></html>
  `;
  const detailCellSpacerOutput = normalizeContentBlankLineSpacersHtml(detailCellSpacerInput);
  if (!detailCellSpacerOutput.includes('class="converted-content-spacer"') || !detailCellSpacerOutput.includes('<br>')) {
    console.error('content blank lines inside semantic detail columns should normalize to explicit spacer blocks before table annotation');
    failed = true;
  } else if (detailCellSpacerOutput.includes('<td>\n          <p style="margin:0;font-size:1pt" class="converted-content-spacer"><br></p>')) {
    console.error('tiny filler paragraphs in non-semantic table cells should not normalize to content spacers');
    failed = true;
  } else if (!failed) {
    console.log('detail cell blank-line spacer normalization: OK');
  }

  {
    const doc = new JSDOM(`
      <html><body><main>
        <p id="text">Before<br>After</p>
        <p id="trailing">Text<br> </p>
        <div id="nested">Before<br><span>Nested text</span></div>
        <blockquote id="quote"><br>Quoted text</blockquote>
        <p id="media"><br><video src="movie.mp4"></video></p>
        <p id="interactive"><br><input type="checkbox"><a href="#target"></a></p>
        <p id="anchor"><br><span id="target"></span></p>
        <div id="container"><p><img src="image.png" alt="image"></p></div>
        <p id="empty"> &nbsp;<br> </p>
        <p id="wrapped-empty"><span> &nbsp;<br></span></p>
        <table><tr><td>Cues</td><td>Notes</td></tr><tr>
          <td>Cue</td><td><p id="table-note" style="font-size:11pt">Text<br><a href="#target">Link</a></p></td>
        </tr><tr><td>Cue</td><td><p id="table-spacer" style="font-size:11pt"> <br> </p></td></tr></table>
      </main></body></html>
    `).window.document;
    const contentIds = ['text', 'trailing', 'nested', 'quote', 'media', 'interactive', 'anchor', 'container', 'table-note'];
    const before = contentIds.map((id) => doc.getElementById(id).outerHTML);
    sanitize.normalizeContentBlankLineSpacers(doc);
    assert.deepEqual(contentIds.map((id) => doc.getElementById(id).outerHTML), before, 'line-break cleanup must preserve content');
    for (const id of ['empty', 'wrapped-empty', 'table-spacer']) {
      const spacer = doc.getElementById(id);
      assert(spacer.classList.contains('converted-content-spacer'), `${id} should remain a visible spacer`);
      assert.equal(spacer.innerHTML, '<br>');
    }
  }

  const leadingTagIndentInput = `
    <html><body><main>
      <p style="margin:0;font-family:Calibri;font-size:11.0pt">Regular text</p>
      <p style="color:#000000;margin:0;text-indent:-.1666in;font-family:Calibri;font-size:11.0pt"><img src="data:image/png;base64,AAAA" width="16" height="16" alt="Idea"> Some normal text with a tag.</p>
    </main></body></html>
  `;
  const leadingTagIndentOutput = normalizeLeadingTagParagraphIndentHtml(leadingTagIndentInput);
  if (!leadingTagIndentOutput.includes('text-indent: calc(-.1666in - 0.23em)')) {
    console.error('leading tag paragraphs should get the normalized hanging indent override');
    failed = true;
  } else if (!failed) {
    console.log('leading tag paragraph indent normalization: OK');
  }

  if (failed) {
    console.error('sanitizer-onenote: FAIL');
    process.exit(1);
  }
  console.log('sanitizer-onenote: PASS');
})();

await disableTestLogging();
{
  const parsed = parseMht(readFixture(FIXTURE_FILES.COMMUNICATE_MARKDOWN), { EnableCharsetFallback: true });
  assert(parsed.html, 'fixture should contain decoded HTML');
  const source = new DOMParser().parseFromString(parsed.html, 'text/html');
  const result = await runPipeline(parsed.html, { imageMap: parsed.imageMap || {} });
  const output = new DOMParser().parseFromString(result.output, 'text/html');
  const getNote = (doc, cue) => {
    const row = Array.from(doc.querySelectorAll('tr')).find((candidate) =>
      candidate.cells.length === 2 && candidate.cells[0].textContent.trim() === cue
    );
    assert(row, `missing cue: ${cue}`);
    return row.cells[1];
  };
  const normalizeText = (value) => value.replace(/\s+/g, ' ').trim();
  for (const cue of ['What is Markdown?', 'Adding images', 'Adding code blocks', 'File extensions?', 'Adding a task list']) {
    assert.equal(normalizeText(getNote(output, cue).textContent), normalizeText(getNote(source, cue).textContent), `${cue} note should survive conversion`);
  }
  const sourceLink = getNote(source, 'What is Markdown?').querySelector('a');
  const outputLink = getNote(output, 'What is Markdown?').querySelector('a');
  assert(sourceLink && outputLink, 'the Markdown note link should survive conversion');
  assert.equal(outputLink.getAttribute('href'), sourceLink.getAttribute('href'));
  assert.match(getNote(output, 'Adding images').textContent, /!\[Image of Yaktocat\]\(https:\/\/octodex\.github\.com\/images\/yaktocat\.png\)/);
  assert.match(getNote(output, 'Adding code blocks').textContent, /``` javascript/);
  console.log('mht note content preservation: PASS');
}
