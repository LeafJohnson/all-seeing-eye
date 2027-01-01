#!/usr/bin/env node
// The on/off switches for the bandaid checks (the standing rule, the edit scan and the independent review) and for
// the topic trackers. The owner flips them by typing "/all-seeing-eye-guard:bandaid enable|disable|status [review]" or
// "/all-seeing-eye-guard:topics enable|disable|status" in a chat; turn-start.js catches that line before any chat sees
// it. protect.js refuses a chat's own attempts to change them.
// A switch is a small file in the owner's .claude folder:
//   all-seeing-eye-bandaid-off          all three checks are off
//   all-seeing-eye-bandaid-review-off   only the independent review is off (it is the part that costs usage)
//   all-seeing-eye-topics-off           the topic trackers are off (they are apart from the bandaid checks)
// Switching the review also adds or removes the reviewer in hooks/hooks.json, so that when it is off it costs
// nothing at all from the next new chat; until then the reviewer finds nothing to review and stops at once.
//   node bandaid-switch.js enable|disable|status [review|topics]      (the owner, in a terminal)
const fs = require('fs');
const os = require('os');
const path = require('path');

const flagDir = () => process.env.ALL_SEEING_EYE_BANDAID_DIR || path.join(os.homedir(), '.claude');
const FLAG = { all: 'all-seeing-eye-bandaid-off', review: 'all-seeing-eye-bandaid-review-off', topics: 'all-seeing-eye-topics-off', beep: 'all-seeing-eye-beep-off' };

// kind 'all': are the bandaid checks off? 'review': is the independent review off (by either switch)?
// 'topics' or 'beep': is that feature off?
const isOff = (kind, d = flagDir()) => (kind === 'topics' || kind === 'beep') ? fs.existsSync(path.join(d, FLAG[kind])) :
  fs.existsSync(path.join(d, FLAG.all)) || (kind === 'review' && fs.existsSync(path.join(d, FLAG.review)));

// Puts the reviewer into hooks.json when the review is on and takes it out when it is off. Returns true if it changed.
function syncReviewerHook(pluginDir = __dirname, d = flagDir()) {
  const hooksFile = path.join(pluginDir, 'hooks', 'hooks.json');
  const block = JSON.parse(fs.readFileSync(path.join(pluginDir, 'reviewer-hook.json'), 'utf8'));
  const config = JSON.parse(fs.readFileSync(hooksFile, 'utf8'));
  const isReviewer = entry => Boolean(entry && Array.isArray(entry.hooks) && entry.hooks.some(h => h.type === 'agent'));
  const stop = config.hooks.Stop || [];
  const want = !isOff('review', d);
  if (want === stop.some(isReviewer)) return false;
  config.hooks.Stop = want ? [...stop, block] : stop.filter(entry => !isReviewer(entry));
  fs.writeFileSync(hooksFile, JSON.stringify(config, null, 2) + '\n');
  return true;
}

function describe(d = flagDir()) {
  const all = !isOff('all', d), review = !isOff('review', d);
  return `Bandaid checks: the standing rule and the edit scan are ${all ? 'ON' : 'OFF'}; the independent review is ${review ? 'ON' : 'OFF'}.` +
    (all ? '' : ' All three are off; "/all-seeing-eye-guard:bandaid enable" turns them back on.');
}

function change(cmd, part, d = flagDir(), pluginDir = __dirname) {
  const f = k => path.join(d, FLAG[k]);
  if (part === 'topics' || part === 'beep') {
    if (cmd === 'disable') { fs.mkdirSync(d, { recursive: true }); fs.writeFileSync(f(part), new Date().toISOString() + '\n'); }
    else if (cmd === 'enable') fs.rmSync(f(part), { force: true });
    else if (cmd !== 'status') return { ok: false, text: 'Say enable, disable or status.' };
    if (part === 'beep') return { ok: true, text: `Beeps are ${isOff('beep', d) ? 'OFF' : 'ON'}.` + (cmd === 'status' ? '' : ' This takes effect at once.') };
    return { ok: true, text: `Topic trackers are ${isOff('topics', d) ? 'OFF' : 'ON'}.` +
      (cmd === 'status' ? '' : ' The reminders change at once; a chat that is already open keeps the standing rule it was given until your next new chat.') };
  }
  if (part && part !== 'review') return { ok: false, text: `Unknown part "${part}". Say "review" or "topics", or nothing for all the bandaid checks.` };
  if (cmd === 'disable') { fs.mkdirSync(d, { recursive: true }); fs.writeFileSync(f(part || 'all'), new Date().toISOString() + '\n'); }
  else if (cmd === 'enable') {
    if (part === 'review') fs.rmSync(f('review'), { force: true });
    else { fs.rmSync(f('all'), { force: true }); fs.rmSync(f('review'), { force: true }); }
  } else if (cmd !== 'status') return { ok: false, text: 'Say enable, disable or status.' };
  let moved = false;
  try { moved = cmd !== 'status' && syncReviewerHook(pluginDir, d); } catch (e) { /* the switch itself still holds */ }
  return { ok: true, text: describe(d) + (moved ? ' The change to the review takes full effect in your next new chat.' : '') };
}

function selftest() {
  const assert = require('assert');
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'bandaid-switch-'));
  const p = fs.mkdtempSync(path.join(os.tmpdir(), 'bandaid-plugin-'));
  fs.mkdirSync(path.join(p, 'hooks'));
  fs.copyFileSync(path.join(__dirname, 'reviewer-hook.json'), path.join(p, 'reviewer-hook.json'));
  fs.writeFileSync(path.join(p, 'hooks', 'hooks.json'), JSON.stringify({ hooks: { Stop: [{ hooks: [{ type: 'command', command: 'x' }] }] } }));
  const stopOf = () => JSON.parse(fs.readFileSync(path.join(p, 'hooks', 'hooks.json'), 'utf8')).hooks.Stop;
  const hasReviewer = () => stopOf().some(e => e.hooks.some(h => h.type === 'agent'));

  assert.ok(!isOff('all', d) && !isOff('review', d), 'everything is on when no switch file exists');
  change('enable', '', d, p);
  assert.ok(hasReviewer(), 'with the review on, the reviewer is in hooks.json');
  change('disable', 'review', d, p);
  assert.ok(!isOff('all', d) && isOff('review', d) && !hasReviewer(), '"disable review" turns off the review, takes the reviewer out of hooks.json, and leaves the rest on');
  assert.strictEqual(stopOf().length, 1, 'the other Stop hook is kept');
  change('enable', 'review', d, p);
  assert.ok(!isOff('review', d) && hasReviewer(), '"enable review" puts it back');
  change('disable', '', d, p);
  assert.ok(isOff('all', d) && isOff('review', d) && !hasReviewer(), '"disable" turns all three off');
  change('enable', 'review', d, p);
  assert.ok(isOff('all', d), '"enable review" does not turn the other checks back on');
  change('enable', '', d, p);
  assert.ok(!isOff('all', d) && !isOff('review', d) && hasReviewer(), '"enable" turns all three back on');
  assert.strictEqual(stopOf().filter(e => e.hooks.some(h => h.type === 'agent')).length, 1, 'the reviewer is never added twice');
  assert.ok(/review is ON/.test(change('status', '', d, p).text), 'status says what is on and off');
  assert.ok(!change('switch', '', d, p).ok && !change('disable', 'rule', d, p).ok, 'a word it does not know is refused');
  assert.ok(!isOff('topics', d), 'the topic trackers are on when no switch file exists');
  change('disable', 'topics', d, p);
  assert.ok(isOff('topics', d) && !isOff('all', d) && !isOff('review', d), '"disable topics" turns off only the topic trackers');
  assert.ok(/Topic trackers are OFF/.test(change('status', 'topics', d, p).text), 'and status says so');
  change('disable', '', d, p);
  change('enable', 'topics', d, p);
  assert.ok(!isOff('topics', d) && isOff('all', d), '"enable topics" turns them back on and leaves the bandaid switch alone');
  change('enable', '', d, p);
  assert.ok(!change('switch', 'topics', d, p).ok, 'a word it does not know is refused for the topics too');
  change('disable', 'beep', d, p);
  assert.ok(isOff('beep', d) && !isOff('topics', d) && !isOff('all', d), '"disable beep" turns off only the beeps');
  assert.ok(/Beeps are OFF/.test(change('status', 'beep', d, p).text), 'and status says so');
  change('enable', 'beep', d, p);
  assert.ok(!isOff('beep', d), '"enable beep" turns them back on');
  fs.rmSync(d, { recursive: true, force: true }); fs.rmSync(p, { recursive: true, force: true });
  console.log('selftest passed');
}

if (require.main === module) {
  const [cmd, part] = process.argv.slice(2);
  if (cmd === '--selftest') selftest();
  else { const r = change(cmd, (part || '').toLowerCase()); console[r.ok ? 'log' : 'error'](r.text); process.exit(r.ok ? 0 : 1); }
}

module.exports = { isOff, change, describe, syncReviewerHook };
