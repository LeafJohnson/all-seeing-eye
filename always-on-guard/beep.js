#!/usr/bin/env node
// Beeps for the owner: one sound when a chat finishes its turn (Stop), another when a chat needs them: a permission
// or a long wait for their reply (Notification), a question (AskUserQuestion) or a plan to approve (ExitPlanMode).
// Only chats the owner started beep. A chat that another chat started is quiet: the Claude app puts "(from the
// session that started this one)" in its first message. Helpers never reach these hooks.
// The sound plays in a separate process, so the chat never waits for it. Switch: "/all-seeing-eye-guard:beep".
//   node beep.js --selftest
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawn } = require('child_process');
const note = require('./note');
const { isOff } = require('./bandaid-switch');

const STARTED_BY_A_CHAT = 'from the session that started this one';

// Whether the chat's first message came from another chat. Read once and kept beside the transcript.
function startedByAChat(input) {
  const kept = note.read(input, 'beep', null);
  if (kept && typeof kept.quiet === 'boolean') return kept.quiet;
  let quiet = false;
  try {
    const fd = fs.openSync(input.transcript_path, 'r');
    const buf = Buffer.alloc(256 * 1024);
    const n = fs.readSync(fd, buf, 0, buf.length, 0);
    fs.closeSync(fd);
    for (const line of buf.toString('utf8', 0, n).split('\n')) {
      let e;
      try { e = JSON.parse(line); } catch (err) { continue; }
      if (e.type !== 'user' || !e.message || e.message.role !== 'user') continue;
      quiet = JSON.stringify(e.message.content).includes(STARTED_BY_A_CHAT);
      break;
    }
  } catch (e) { return false; } // no transcript yet: treat it as the owner's
  note.write(input, 'beep', { quiet });
  return quiet;
}

// Which sound this moment calls for: 'done', 'needs' or null.
function decide(input) {
  if (!input || isOff('beep')) return null;
  const event = input.hook_event_name;
  let kind = null;
  if (event === 'Stop') kind = 'done';
  else if (event === 'Notification') kind = 'needs';
  else if (event === 'PreToolUse' && /^(AskUserQuestion|ExitPlanMode)$/.test(input.tool_name || '')) kind = 'needs';
  if (!kind || startedByAChat(input)) return null;
  return kind;
}

const SOUNDS = {
  win32: { done: ['tada.wav', 'chimes.wav'], needs: ['Windows Notify System Generic.wav', 'Windows Ding.wav'], dir: path.join(process.env.WINDIR || 'C:\\Windows', 'Media') },
  darwin: { done: ['Glass.aiff'], needs: ['Ping.aiff'], dir: '/System/Library/Sounds' },
  linux: { done: ['complete.oga'], needs: ['message-new-instant.oga', 'bell.oga'], dir: '/usr/share/sounds/freedesktop/stereo' },
};

// Plays the sound in its own process and returns at once. Known limit: no sound on a system without these files or
// players, and no setting for other sounds; add one if the owner asks.
function play(kind) {
  const s = SOUNDS[process.platform];
  if (!s) return false;
  const file = s[kind].map(f => path.join(s.dir, f)).find(f => fs.existsSync(f));
  if (!file) return false;
  if (process.env.ALL_SEEING_EYE_BEEP_DRYRUN) { process.stderr.write(`beep: ${kind} ${path.basename(file)}\n`); return true; }
  const [cmd, args] = process.platform === 'win32'
    ? ['powershell.exe', ['-NoProfile', '-NonInteractive', '-Command', `(New-Object Media.SoundPlayer '${file.replace(/'/g, "''")}').PlaySync()`]]
    : process.platform === 'darwin' ? ['afplay', [file]] : ['paplay', [file]];
  try { spawn(cmd, args, { detached: true, stdio: 'ignore', windowsHide: true }).unref(); return true; } catch (e) { return false; }
}

function selftest() {
  const assert = require('assert');
  process.env.ALL_SEEING_EYE_BANDAID_DIR = fs.mkdtempSync(path.join(os.tmpdir(), 'beep-off-'));
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'beep-t-'));
  const chat = (name, first) => {
    const t = path.join(dir, name + '.jsonl');
    fs.writeFileSync(t, [
      JSON.stringify({ type: 'system', content: 'start' }),
      JSON.stringify({ type: 'user', message: { role: 'user', content: first } }),
      JSON.stringify({ type: 'user', message: { role: 'user', content: 'later: ' + STARTED_BY_A_CHAT } }),
    ].join('\n'));
    return t;
  };
  const mine = chat('mine', 'Fix the login page, please.');
  const started = chat('started', [{ type: 'text', text: 'Background (from the session that started this one):\nTest it.' }]);
  assert.strictEqual(decide({ hook_event_name: 'Stop', transcript_path: mine }), 'done', "the owner's chat beeps when its turn ends");
  assert.strictEqual(decide({ hook_event_name: 'Notification', transcript_path: mine }), 'needs', 'and a different sound when it needs the owner');
  assert.strictEqual(decide({ hook_event_name: 'PreToolUse', tool_name: 'AskUserQuestion', transcript_path: mine }), 'needs', 'a question beeps too');
  assert.strictEqual(decide({ hook_event_name: 'PreToolUse', tool_name: 'Edit', transcript_path: mine }), null, 'other tools do not');
  assert.strictEqual(decide({ hook_event_name: 'Stop', transcript_path: started }), null, 'a chat started by another chat is quiet');
  assert.strictEqual(decide({ hook_event_name: 'Notification', transcript_path: started }), null, 'even when it waits');
  assert.strictEqual(decide({ hook_event_name: 'Stop', transcript_path: path.join(dir, 'missing.jsonl') }), 'done', 'a chat with no transcript yet counts as the owner\'s');
  fs.writeFileSync(path.join(process.env.ALL_SEEING_EYE_BANDAID_DIR, 'all-seeing-eye-beep-off'), '');
  assert.strictEqual(decide({ hook_event_name: 'Stop', transcript_path: mine }), null, 'nothing while the beeps are switched off');
  if (process.platform === 'win32') {
    process.env.ALL_SEEING_EYE_BEEP_DRYRUN = '1';
    assert.ok(play('done') && play('needs'), 'both sounds are found on this computer');
  }
  console.log('selftest passed');
}

if (require.main === module) {
  if (process.argv[2] === '--selftest') { selftest(); process.exit(0); }
  let raw = '';
  process.stdin.on('data', c => { raw += c; });
  process.stdin.on('end', () => {
    try { const kind = decide(JSON.parse(raw)); if (kind) play(kind); } catch (e) { /* a beep never gets in a chat's way */ }
    process.exit(0);
  });
}

module.exports = { decide, play };
