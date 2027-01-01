#!/usr/bin/env node
// Runs when a chat is about to finish a turn (Stop), side by side with the independent reviewer (reviewer-hook.json).
// It hands the reviewer this turn's edits by renaming the turn's note to the review note, which the reviewer reads.
// The rename takes a few milliseconds; the reviewer needs a second or more before its first read, so it finds the
// edits of this turn. It allows two reviews in a row at most: a first one, and one more after the chat has answered a
// review that stopped it. It never stops a chat itself; the reviewer decides.
//   node review-gate.js --selftest
const note = require('./note');
const { isOff } = require('./bandaid-switch');

function handOver(input) {
  note.remove(input, 'review');
  if (isOff('review')) { note.remove(input, 'edits'); note.write(input, 'rounds', { n: 0 }); return 'off'; }
  const current = note.read(input, 'edits', { edits: [] });
  const active = Boolean(input && input.stop_hook_active);
  const rounds = (note.read(input, 'rounds', { n: 0 }) || {}).n || 0;
  if (!current.edits || !current.edits.length) { if (!active) note.write(input, 'rounds', { n: 0 }); return 'nothing'; }
  if (active && rounds >= 1) { note.remove(input, 'edits'); note.write(input, 'rounds', { n: 0 }); return 'enough'; }
  note.move(input, 'edits', 'review');
  note.write(input, 'rounds', { n: active ? rounds + 1 : 0 });
  return 'handed';
}

function selftest() {
  const assert = require('assert');
  const os = require('os'), fs = require('fs'), path = require('path');
  process.env.ALL_SEEING_EYE_BANDAID_DIR = fs.mkdtempSync(path.join(os.tmpdir(), 'bandaid-off-'));
  const t = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'bandaid-g-')), 'chat.jsonl');
  const stop = active => handOver({ transcript_path: t, stop_hook_active: active });
  const edits = list => note.write({ transcript_path: t }, 'edits', { prompt: 'fix it', edits: list.map(f => ({ file: f })) });
  const review = () => note.read({ transcript_path: t }, 'review', null);

  assert.strictEqual(stop(false), 'nothing', 'a turn with no edits hands nothing to the reviewer');
  edits(['a.js']);
  assert.strictEqual(stop(false), 'handed', 'a turn with edits hands them over');
  assert.deepStrictEqual(review().edits.map(e => e.file), ['a.js'], 'the reviewer finds this turn\'s edits');
  assert.strictEqual(note.read({ transcript_path: t }, 'edits', null), null, 'and the turn\'s note is emptied');
  assert.strictEqual(stop(false), 'nothing', 'a later turn with no new edits hands nothing');
  assert.strictEqual(review(), null, 'and the old review note is gone, so nothing is reviewed twice');
  edits(['b.js']);
  stop(false); edits(['c.js']);
  assert.strictEqual(stop(true), 'handed', 'after a review stopped the chat, its follow-up edits get one more review');
  assert.deepStrictEqual(review().edits.map(e => e.file), ['c.js'], 'only the follow-up edits');
  edits(['d.js']);
  assert.strictEqual(stop(true), 'enough', 'a third review in a row is not asked for');
  assert.strictEqual(review(), null, 'so the reviewer finds nothing');
  edits(['e.js']);
  fs.writeFileSync(path.join(process.env.ALL_SEEING_EYE_BANDAID_DIR, 'all-seeing-eye-bandaid-review-off'), '');
  assert.strictEqual(stop(false), 'off', 'with the review switched off nothing is handed over');
  assert.strictEqual(review(), null, 'and nothing is left for the reviewer');
  console.log('selftest passed');
}

if (require.main === module) {
  if (process.argv[2] === '--selftest') selftest();
  else {
    let raw = '';
    process.stdin.on('data', c => { raw += c; });
    process.stdin.on('end', () => {
      try { handOver(JSON.parse(raw)); } catch (e) { /* never stop a chat from finishing */ }
      process.exit(0);
    });
  }
}

module.exports = { handOver };
