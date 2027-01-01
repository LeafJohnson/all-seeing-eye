#!/usr/bin/env node
// After an edit (Edit, MultiEdit, Write or NotebookEdit): writes down what the edit changed, for the independent
// reviewer at the end of the turn, and looks at the lines it ADDED for the plain signs of a bandaid.
// Only the two strong signs (an error caught and ignored, a check switched off) are told to the chat at once; the
// weaker ones (words such as "workaround") only go to the reviewer, who judges them with everything else, because
// a script sees words, not intent. Notes (.md, .txt) are written down for the reviewer but not scanned.
// It never blocks and never changes a project file; a broken scan lets everything through.
//   node bandaid-scan.js --selftest
const note = require('./note');
const { isOff } = require('./bandaid-switch');

const STRONG = [
  ['an error that is caught and ignored',
    /catch\s*(\([^)]*\))?\s*\{\s*\}|\.catch\(\s*\(\s*\w*\s*\)\s*=>\s*(\{\s*\}|null|undefined)\s*\)|except(\s+[\w.]+)?(\s+as\s+\w+)?\s*:\s*pass\b|\|\|\s*true\b/],
  ['a check, test or warning switched off',
    /@ts-ignore|@ts-expect-error|eslint-disable|#\s*noqa|#\s*type:\s*ignore|nolint|pragma\s+warning\s+disable|\b(xit|xdescribe|xtest)\(|\.skip\(|pytest\.mark\.skip|@Ignore\b|--no-verify|verify\s*=\s*False|rejectUnauthorized\s*:\s*false|^\s*set \+e/m],
];
const WEAK = [
  ['a word that may admit a patch', /\b(workaround|work-around|band-?aid|kludge|quick fix|temp(orary)? fix|hack)\b|\bfor now\b/i],
];
const PROSE = /\.(md|txt|rst|adoc)$/i;

// The lines in `next` that are not already in `prev`: an old sign that the edit left alone is not reported.
const addedLines = (prev, next) => {
  const had = new Set(String(prev || '').split('\n').map(l => l.trim()));
  return String(next || '').split('\n').filter(l => l.trim() && !had.has(l.trim())).join('\n');
};

// What the edit changed, as pairs of text before and after.
function changes(input, beforeOfWrite) {
  const ti = (input && input.tool_input) || {};
  switch (input && input.tool_name) {
    case 'Edit': return [{ before: ti.old_string, after: ti.new_string }];
    case 'MultiEdit': return (Array.isArray(ti.edits) ? ti.edits : []).map(e => ({ before: e.old_string, after: e.new_string }));
    case 'Write': return [{ before: beforeOfWrite || '', after: ti.content }];
    case 'NotebookEdit': return [{ before: '', after: ti.new_source }];
    default: return [];
  }
}

// The signs in an edit's added lines: { strong: [...], weak: [...] }.
function scan(input, beforeOfWrite) {
  const ti = (input && input.tool_input) || {};
  const file = ti.file_path || ti.notebook_path || '';
  if (!file || PROSE.test(file)) return { strong: [], weak: [] };
  const added = changes(input, beforeOfWrite).map(c => addedLines(c.before, c.after)).join('\n');
  const found = list => list.filter(([, re]) => re.test(added)).map(([name]) => name);
  return { strong: found(STRONG), weak: found(WEAK) };
}

// Writes the edit into the turn's note. Keeps the last 40 edits.
function record(input, beforeOfWrite, signs) {
  const ti = input.tool_input || {};
  const file = ti.file_path || ti.notebook_path || '';
  const current = note.read(input, 'edits', { prompt: '', edits: [] });
  const isNew = input.tool_name === 'Write' && !beforeOfWrite;
  for (const c of changes(input, beforeOfWrite)) {
    current.edits.push({ file, tool: input.tool_name + (isNew ? ' (new file)' : ''), before: note.trim(c.before), after: note.trim(c.after), signs: [...signs.strong, ...signs.weak] });
  }
  current.edits = current.edits.slice(-40);
  note.write(input, 'edits', current);
}

function handle(input) {
  if (isOff('all')) return null;
  const ti = input.tool_input || {};
  const file = ti.file_path || ti.notebook_path || '';
  let beforeOfWrite = '';
  if (input.tool_name === 'Write') {
    const before = note.read(input, 'before', {});
    beforeOfWrite = before[file] || '';
    delete before[file];
    note.write(input, 'before', before);
  }
  if (/[\\/]Topic Trackers[\\/]/i.test(file)) return null; // a topic tracker records work; it is not a fix to review
  const signs = scan(input, beforeOfWrite);
  if (!isOff('review')) record(input, beforeOfWrite, signs);
  if (!signs.strong.length) return null;
  const say = `Bandaid check: your edit to ${file} added ${signs.strong.join('; ')}. ${signs.strong.length > 1 ? 'Each of these' : 'This'} can hide a fault instead of fixing it. ` +
    'If the edit removes the cause of a fault, say which cause you found, and how, in your reply. If it only hides the fault, take it out, ' +
    'find out why the fault happens (research it if you cannot explain it) and fix the source. If the source cannot be fixed in this task, say so plainly.';
  return { systemMessage: `Bandaid check: the edit to ${file} added ${signs.strong.join('; ')}.`, hookSpecificOutput: { hookEventName: 'PostToolUse', additionalContext: say } };
}

function selftest() {
  const assert = require('assert');
  const os = require('os'), fs = require('fs'), path = require('path');
  process.env.ALL_SEEING_EYE_BANDAID_DIR = fs.mkdtempSync(path.join(os.tmpdir(), 'bandaid-off-'));
  const t = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'bandaid-s-')), 'chat.jsonl');
  const edit = (o, n, f = 'a.js') => ({ tool_name: 'Edit', transcript_path: t, tool_input: { file_path: f, old_string: o, new_string: n } });
  assert.deepStrictEqual(scan(edit('run();', 'try { run(); } catch (e) {}')).strong, ['an error that is caught and ignored'], 'an empty catch is a strong sign');
  assert.deepStrictEqual(scan(edit('x', 'try:\n    go()\nexcept Exception as e:\n    pass', 'a.py')).strong, ['an error that is caught and ignored'], 'so is a Python pass');
  assert.deepStrictEqual(scan(edit('t()', 'it.skip("works", t)')).strong, ['a check, test or warning switched off'], 'a skipped test is a strong sign');
  assert.deepStrictEqual(scan(edit('a', '// workaround for the crash')), { strong: [], weak: ['a word that may admit a patch'] }, 'a word is only a weak sign');
  assert.deepStrictEqual(scan(edit('a', 'if (x) { y(); }')), { strong: [], weak: [] }, 'a clean edit has no sign');
  assert.deepStrictEqual(scan(edit('try { a(); } catch (e) {}', 'try { a(); } catch (e) {}\nb();')).strong, [], 'a sign that was already there is not reported again');
  assert.deepStrictEqual(scan(edit('a', '// workaround', 'notes.md')), { strong: [], weak: [] }, 'notes are not scanned');
  const write = { tool_name: 'Write', transcript_path: t, tool_input: { file_path: 'b.js', content: 'keep();\ntry { go(); } catch (e) {}' } };
  assert.deepStrictEqual(scan(write, 'keep();').strong, ['an error that is caught and ignored'], 'a Write is scanned for what it added');
  assert.deepStrictEqual(scan(write, 'keep();\ntry { go(); } catch (e) {}').strong, [], 'a Write that kept an old sign is not reported');

  assert.strictEqual(handle(edit('a', 'b')), null, 'a clean edit says nothing to the chat');
  assert.strictEqual(handle(edit('a', '// hack', 'c.js')), null, 'a weak sign says nothing to the chat either');
  const out = handle(edit('run();', 'try { run(); } catch (e) {}', 'd.js'));
  assert.ok(out && /caught and ignored/.test(out.hookSpecificOutput.additionalContext) && out.systemMessage, 'a strong sign is told to the chat and shown to the person');
  handle(edit('x', 'y', 'Vault/Topic Trackers/Area/Topic.md'));
  handle(edit('x', 'y', 'notes.md'));
  const n = note.read({ transcript_path: t }, 'edits', null);
  assert.deepStrictEqual(n.edits.map(e => e.file), ['a.js', 'c.js', 'd.js', 'notes.md'], 'every edit, notes included, is written down for the reviewer, but not a topic tracker');
  assert.deepStrictEqual(n.edits[1].signs, ['a word that may admit a patch'], 'with the weak signs for the reviewer to judge');
  note.write({ transcript_path: t }, 'before', { 'e.js': 'old();' });
  handle({ tool_name: 'Write', transcript_path: t, tool_input: { file_path: 'e.js', content: 'new();' } });
  const last = note.read({ transcript_path: t }, 'edits', null).edits.pop();
  assert.ok(last.before === 'old();' && last.tool === 'Write', 'a Write over a file records its old text');
  handle({ tool_name: 'Write', transcript_path: t, tool_input: { file_path: 'f.js', content: 'fresh();' } });
  assert.strictEqual(note.read({ transcript_path: t }, 'edits', null).edits.pop().tool, 'Write (new file)', 'a new file is marked as new');
  fs.writeFileSync(path.join(process.env.ALL_SEEING_EYE_BANDAID_DIR, 'all-seeing-eye-bandaid-off'), '');
  assert.strictEqual(handle(edit('run();', 'try { run(); } catch (e) {}', 'g.js')), null, 'nothing happens while the checks are switched off');
  console.log('selftest passed');
}

if (require.main === module) {
  if (process.argv[2] === '--selftest') { selftest(); process.exit(0); }
  let raw = '';
  process.stdin.on('data', c => { raw += c; });
  process.stdin.on('end', () => {
    try { const out = handle(JSON.parse(raw)); if (out) console.log(JSON.stringify(out)); } catch (e) { /* a broken scan never blocks work */ }
    process.exit(0);
  });
}

module.exports = { scan, handle };
