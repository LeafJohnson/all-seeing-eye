#!/usr/bin/env node
// Runs when a chat starts, resumes, is cleared or is shortened, and hands the chat one standing
// instruction. It reads nothing and changes nothing: it only prints the instruction for Claude Code to add.
//   node standing-rule.js --selftest
const RULE = [
  'Standing rule from the owner of this computer, for every task in every chat: fix the source of a problem, never its symptom.',
  'Whenever something does not work, find out why before you change anything. Reproduce the fault. Read the code, and the documentation or source that owns the behaviour. If that does not explain it, research it against primary sources (the official documentation, the source code, the original paper), using a fresh helper when it is more than a quick look. Write the cause in your reply, then change that. A plain cause needs only a quick read; one you cannot explain needs the research. An experiment to find the cause is fine; an experiment left in as the fix is not. If you cannot say why it fails, keep looking.',
  'A change that only hides a fault is a bandaid, and is not a fix. These are bandaids: words added to read as fixed; a special case for the one example that failed; a check, test or warning that is switched off or loosened; an error that is caught and ignored; a limit added so the fault cannot show while the thing still cannot do what was wanted.',
  'Prefer the fix that gives the project the ability it lacks over one that only stops it failing.',
  'If the source cannot be fixed within this task, say so plainly, say what is left and why, and do not hide it. A fault that is reported is better than one that is covered up.',
].join(' ');

const { isOff } = require('./bandaid-switch');
const output = () => JSON.stringify({ hookSpecificOutput: { hookEventName: 'SessionStart', additionalContext: RULE } });

if (process.argv[2] === '--selftest') {
  const assert = require('assert');
  const o = JSON.parse(output());
  assert.strictEqual(o.hookSpecificOutput.hookEventName, 'SessionStart', 'it answers the session-start event');
  assert.ok(o.hookSpecificOutput.additionalContext.includes('never its symptom'), 'it carries the rule');
  assert.ok(o.hookSpecificOutput.additionalContext.includes('do not hide it'), 'it says to report what cannot be fixed');
  assert.ok(o.hookSpecificOutput.additionalContext.includes('research it against primary sources'), 'it says to research a cause it cannot explain');
  console.log('selftest passed');
} else if (!isOff('all')) {
  console.log(output());
}
