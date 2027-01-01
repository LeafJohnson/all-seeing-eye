#!/usr/bin/env node
// Runs when the owner sends a message (UserPromptSubmit), before any chat sees it.
// 1. The switch: a message that is only "/all-seeing-eye-guard:bandaid enable|disable|status [review]" (or the same
//    without the plugin name, or without the slash) flips the switch here and is stopped: the chat never runs, so
//    only the owner's own typing can change it. A chat cannot send a message as the owner.
//    "/all-seeing-eye-guard:topics enable|disable|status" is caught the same way, for the topic trackers.
// 2. Otherwise it starts fresh notes for the turn: what was asked and an empty list of edits, for the bandaid checks;
//    and an empty list of changed files, for the topic trackers (topics.js).
//   node turn-start.js --selftest
const note = require('./note');
const { isOff, change } = require('./bandaid-switch');

const CMD = /^\s*\/?(?:all-seeing-eye-guard:)?bandaid\s+(enable|disable|status)(?:\s+(review))?\s*$/i;
const TOPICS = /^\s*\/?(?:all-seeing-eye-guard:)?topics\s+(enable|disable|status)\s*$/i;
const BEEP = /^\s*\/?(?:all-seeing-eye-guard:)?beeps?\s+(enable|disable|status)\s*$/i;

// Returns what to print, or null.
function decide(input, doChange = change) {
  const prompt = String((input && input.prompt) || '');
  const m = prompt.match(CMD);
  if (m) {
    const r = doChange(m[1].toLowerCase(), (m[2] || '').toLowerCase());
    return { decision: 'block', reason: r.text };
  }
  const t = prompt.match(TOPICS);
  if (t) return { decision: 'block', reason: doChange(t[1].toLowerCase(), 'topics').text };
  const b = prompt.match(BEEP);
  if (b) return { decision: 'block', reason: doChange(b[1].toLowerCase(), 'beep').text };
  if (!isOff('topics')) note.write(input, 'topics', { changed: [], tracker: false, reminded: false, started: Date.now() });
  if (isOff('all')) { note.remove(input, 'edits'); return null; }
  note.write(input, 'edits', { prompt: note.trim(prompt, 1500), edits: [] });
  note.write(input, 'rounds', { n: 0 });
  return null;
}

function selftest() {
  const assert = require('assert');
  const os = require('os'), fs = require('fs'), path = require('path');
  process.env.ALL_SEEING_EYE_BANDAID_DIR = fs.mkdtempSync(path.join(os.tmpdir(), 'bandaid-off-'));
  const t = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'bandaid-t-')), 'chat.jsonl');
  const calls = [];
  const fake = (cmd, part) => { calls.push(cmd + ' ' + part); return { ok: true, text: 'switched' }; };
  for (const line of ['/all-seeing-eye-guard:bandaid disable review', '/bandaid disable', 'bandaid STATUS', '  /bandaid enable  ', '/all-seeing-eye-guard:topics disable', 'topics status', '/all-seeing-eye-guard:beep disable']) {
    const d = decide({ prompt: line, transcript_path: t }, fake);
    assert.ok(d && d.decision === 'block' && d.reason === 'switched', `"${line}" is caught and stopped before the chat runs`);
  }
  assert.deepStrictEqual(calls, ['disable review', 'disable ', 'status ', 'enable ', 'disable topics', 'status topics', 'disable beep'], 'each command reaches the switch as typed');
  assert.strictEqual(decide({ prompt: 'what topics are open?', transcript_path: t }, fake), null, 'a sentence about topics is not a command');
  assert.strictEqual(decide({ prompt: 'please disable the bandaid check for now', transcript_path: t }, fake), null, 'an ordinary sentence is not a command');
  assert.strictEqual(decide({ prompt: 'fix the login bug', transcript_path: t }, fake), null, 'an ordinary message goes to the chat');
  assert.deepStrictEqual(note.read({ transcript_path: t }, 'edits', null), { prompt: 'fix the login bug', edits: [] }, 'and starts a fresh note for the turn');
  assert.deepStrictEqual(note.read({ transcript_path: t }, 'rounds', null), { n: 0 }, 'with no reviews yet');
  const tn = note.read({ transcript_path: t }, 'topics', null);
  assert.ok(tn && tn.changed.length === 0 && tn.tracker === false && tn.reminded === false && Math.abs(Date.now() - tn.started) < 60000, 'and an empty list of changed files for the topic trackers, with the time the turn began');
  console.log('selftest passed');
}

if (require.main === module) {
  if (process.argv[2] === '--selftest') selftest();
  else {
    let raw = '';
    process.stdin.on('data', c => { raw += c; });
    process.stdin.on('end', () => {
      try { const out = decide(JSON.parse(raw)); if (out) console.log(JSON.stringify(out)); } catch (e) { /* never stop the owner's message */ }
      process.exit(0);
    });
  }
}

module.exports = { decide };
