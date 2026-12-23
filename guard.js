#!/usr/bin/env node
// Rule 1, enforced: refuses a file change inside a project that an All Seeing Eye run
// has not yet been allowed to change. Runs as a PreToolUse hook: the tool call arrives
// as JSON on stdin; exit code 2 with a message refuses it, exit code 0 lets it through.
//
// State is all-seeing-eye-state.json in the user's own .claude folder, never in this
// folder, so the skill itself holds nobody's folder paths:
//   { "runs": [ { "project": "<folder>", "notes": ["<folder>", ...], "approved": false } ] }
// A run's "notes" folders stay writable. "approved" becomes true after the owner's yes.
//
// Anything unexpected (no state file, bad JSON, no path) lets the change through, so a
// broken guard never blocks ordinary work.
// shortcut: sees file edits only, not changes made through shell commands; upgrade if a
// run is ever caught changing a project that way.
//
//   node guard.js --selftest
//
// The run list is changed only through these commands, so the file is always plain JSON
// and no editing tool has to write inside Claude Code's protected settings folder:
//   node guard.js --register "<project folder>" "<notes folder>" ["<another notes folder>" ...]
//   node guard.js --approve  "<project folder>" "<the owner's words>, <date>"
//   node guard.js --remove   "<project folder>"
//   node guard.js --list

const fs = require('fs');
const path = require('path');

const STATE = path.join(require('os').homedir(), '.claude', 'all-seeing-eye-state.json');
const fold = s => (process.platform === 'win32' ? s.toLowerCase() : s);
const norm = p => fold(path.resolve(p).replace(/\\/g, '/').replace(/\/+$/, ''));
const inside = (file, dir) => { const f = norm(file), d = norm(dir); return f === d || f.startsWith(d + '/'); };

// Returns the refusal message, or null to allow.
function decide(filePath, state, stateFile = STATE) {
  if (!filePath || !state || !Array.isArray(state.runs)) return null;
  if (norm(filePath) === norm(stateFile)) return null;
  for (const run of state.runs) {
    if (!run || !run.project || run.approved) continue;
    if (!inside(filePath, run.project)) continue;
    if ((run.notes || []).some(n => inside(filePath, n))) continue;
    return `All Seeing Eye, rule 1: nothing in the project changes before the owner's yes in step 6. ` +
      `"${filePath}" is inside the project "${run.project}", and that run is not approved yet. ` +
      `Write this skill's own notes in its notes folder instead. Only after the owner has said yes to "Start fixing?", ` +
      `approve the run with "node guard.js --approve", as step 6 says.`;
  }
  return null;
}

// Some editors and shells save a file with an invisible marker at its start; JSON cannot be read until it is removed.
const MARKER = String.fromCharCode(0xFEFF);
const readState = file => {
  const text = fs.readFileSync(file, 'utf8');
  return JSON.parse(text.startsWith(MARKER) ? text.slice(1) : text);
};
const unreadable = (file, why) =>
  `All Seeing Eye: the guard could not read ${file} (${why}), so it is not protecting any project right now. ` +
  `Rewrite that file as plain JSON with the file-writing tool, not a typed command.`;

const describe = state => state.runs.length
  ? state.runs.map(r => `${r.approved ? 'APPROVED' : 'NOT APPROVED'}: ${r.project} | notes: ${(r.notes || []).join('; ')}` +
      (r.approvedBy ? ` | approved by: ${r.approvedBy}` : '')).join('\n')
  : 'No runs are registered.';

// One change to the run list. Returns { ok, text }; text is what the caller prints.
function change(args, stateFile = STATE) {
  const [cmd, project, ...rest] = args;
  let state = { runs: [] };
  try {
    if (fs.existsSync(stateFile)) state = readState(stateFile);
    if (!state || !Array.isArray(state.runs)) throw new Error('it has no "runs" list');
  } catch (e) { return { ok: false, text: unreadable(stateFile, e.message) }; }
  const same = r => r && r.project && norm(r.project) === norm(project);
  if (cmd !== '--list') {
    if (!project) return { ok: false, text: 'Name the project folder after the command.' };
    const run = state.runs.find(same);
    if (cmd === '--register') {
      if (!rest.length) return { ok: false, text: 'Name the notes folder after the project folder.' };
      // Registering twice keeps the run as it is: an approval already given is not lost.
      if (run) run.notes = [...new Set([...(run.notes || []), ...rest])];
      else state.runs.push({ project, notes: rest, approved: false });
    } else if (cmd === '--approve') {
      if (!run) return { ok: false, text: `No run is registered for "${project}". Register it first.` };
      if (!rest.length) return { ok: false, text: "Give the owner's words and the date after the project folder." };
      run.approved = true; run.approvedBy = rest.join(' ');
    } else if (cmd === '--remove') state.runs = state.runs.filter(r => !same(r));
    else return { ok: false, text: `Unknown command ${cmd}.` };
    fs.mkdirSync(path.dirname(stateFile), { recursive: true });
    fs.writeFileSync(stateFile, JSON.stringify(state, null, 2) + '\n');
  }
  return { ok: true, text: describe(state) };
}

function selftest() {
  const assert = require('assert');
  assert.ok(!inside(STATE, __dirname), 'the run list is kept outside the skill folder');
  const state = { runs: [{ project: '/work/game', notes: ['/work/game/vault/All Seeing Eye'], approved: false }] };
  assert.ok(decide('/work/game/src/player.lua', state), 'a project file is refused before approval');
  assert.strictEqual(decide('/work/game/vault/All Seeing Eye/Understanding.md', state), null, 'notes stay writable');
  assert.strictEqual(decide('/work/gamer/readme.md', state), null, 'a folder that only starts with the same letters is outside');
  assert.strictEqual(decide('/work/other/readme.md', state), null, 'other folders are untouched');
  assert.strictEqual(decide('/work/game/src/player.lua', { runs: [{ ...state.runs[0], approved: true }] }), null, 'allowed after approval');
  assert.strictEqual(decide('/work/game/state.json', state, '/work/game/state.json'), null, 'the state file itself is always writable');
  assert.strictEqual(decide('/work/game/a.txt', null), null, 'no state: allow');
  assert.strictEqual(decide(undefined, state), null, 'no path: allow');
  const tmp = path.join(require('os').tmpdir(), 'ase-guard-selftest.json');
  fs.writeFileSync(tmp, MARKER + JSON.stringify(state));
  assert.ok(decide('/work/game/src/player.lua', readState(tmp)), 'a state file saved with a leading marker is still read');
  fs.writeFileSync(tmp, '{ "runs": [ oops');
  assert.throws(() => readState(tmp), 'a damaged state file is reported, not read as empty');
  fs.unlinkSync(tmp);
  assert.ok(change(['--register', '/work/game', '/work/game/notes'], tmp).ok, 'a run can be registered when no state file exists');
  assert.ok(decide('/work/game/a.txt', readState(tmp)), 'a registered run is guarded');
  assert.ok(!change(['--approve', '/work/other', 'yes'], tmp).ok, 'a project that was never registered cannot be approved');
  assert.ok(change(['--approve', '/work/game', 'yes, 2026-01-01'], tmp).ok);
  change(['--register', '/work/game', '/work/game/more'], tmp);
  assert.strictEqual(decide('/work/game/a.txt', readState(tmp)), null, 'registering again does not take an approval back');
  assert.strictEqual(readState(tmp).runs[0].notes.length, 2, 'registering again adds the new notes folder');
  change(['--remove', '/work/game'], tmp);
  assert.strictEqual(readState(tmp).runs.length, 0, 'a removed run is gone');
  fs.writeFileSync(tmp, '{ "runs": [ oops');
  assert.ok(!change(['--list'], tmp).ok, 'a damaged state file is reported by the commands too');
  fs.unlinkSync(tmp);
  console.log('selftest passed');
}

if (require.main === module) {
  if (process.argv[2] === '--selftest') { selftest(); process.exit(0); }
  if (['--register', '--approve', '--remove', '--list'].includes(process.argv[2])) {
    const result = change(process.argv.slice(2));
    console[result.ok ? 'log' : 'error'](result.text);
    process.exit(result.ok ? 0 : 1);
  }
  let raw = '';
  process.stdin.on('data', c => { raw += c; });
  process.stdin.on('end', () => {
    let call, file, state = null, warning = null;
    try {
      call = JSON.parse(raw);
      file = call.tool_input && (call.tool_input.file_path || call.tool_input.notebook_path);
    } catch (e) { process.exit(0); }
    // A state file that cannot be read still lets the change through, but says so:
    // a guard that is off without a word is worse than no guard.
    try { if (fs.existsSync(STATE)) state = readState(STATE); } catch (e) { warning = unreadable(STATE, e.message); }
    const message = decide(file, state);
    try {
      // Debugging aid: create an empty file named debug.on beside this script to log every decision.
      if (fs.existsSync(path.join(__dirname, 'debug.on'))) {
        fs.appendFileSync(path.join(__dirname, 'hook-log.txt'),
          `${new Date().toISOString()} ${call.tool_name} ${file} agent=${call.agent_type || call.agent_id || 'main'} -> ${message ? 'REFUSED' : warning ? 'allowed, STATE UNREADABLE' : 'allowed'}\n`);
      }
    } catch (e) { /* logging never blocks */ }
    if (message) { console.error(message); process.exit(2); }
    // systemMessage is shown to the person; additionalContext is what the assistant itself receives.
    if (warning) console.log(JSON.stringify({ systemMessage: warning, hookSpecificOutput: { hookEventName: "PreToolUse", additionalContext: warning } }));
    process.exit(0);
  });
}

module.exports = { decide };
