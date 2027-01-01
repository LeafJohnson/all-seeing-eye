#!/usr/bin/env node
// Runs before a chat uses a tool (PreToolUse). Two jobs:
// 1. Refuses a chat's own attempt to switch the bandaid checks or the topic trackers, or take them away: writing the switch files,
//    running the switch with enable or disable, changing the plugin's hooks, turning every hook off in a settings
//    file, or removing the plugin. Only the owner switches them, by typing the switch command themselves.
//    It reads the command and file path as written, so it stops an honest mistake or a casual switch-off; a chat
//    set on getting round it could still do so by hiding what a command does. Only an administrator's managed
//    settings can truly lock hooks, and this plugin cannot set those.
// 2. Before a Write replaces a file, keeps the file's old text, so the scan can see what the Write added.
//   node protect.js --selftest
const fs = require('fs');
const note = require('./note');
const { isOff } = require('./bandaid-switch');

const EDITING = /(>|\bSet-Content\b|\bOut-File\b|\bAdd-Content\b|\bsed\s+-i\b|\brm\b|\bdel\b|\bRemove-Item\b|\bmv\b|\bMove-Item\b|\bCopy-Item\b|\bcp\b|\bNew-Item\b|\bni\b|writeFile)/i;

// Returns why the call is refused, or null.
function refusal(input) {
  const tool = input && input.tool_name, ti = (input && input.tool_input) || {};
  if (tool === 'Bash' || tool === 'PowerShell') {
    const c = String(ti.command || '');
    if (/all-seeing-eye-(bandaid|topics|beep)/i.test(c)) return 'it touches the switch files';
    if (/bandaid-switch/i.test(c) && /\b(enable|disable)\b/i.test(c)) return 'it changes a switch';
    if (/disableAllHooks/i.test(c)) return 'it would turn off every hook';
    if (/\bplugins?\s+(uninstall|disable|remove)\b/i.test(c) && /all-seeing-eye/i.test(c)) return 'it would remove or turn off the All Seeing Eye plugin';
    if (/always-on-guard[\\/]+(hooks[\\/]+hooks\.json|reviewer-hook\.json)/i.test(c) && EDITING.test(c)) return "it would change the plugin's hooks";
    return null;
  }
  if (['Edit', 'Write', 'MultiEdit', 'NotebookEdit'].includes(tool)) {
    const f = String(ti.file_path || ti.notebook_path || '').replace(/\\/g, '/');
    const name = f.split('/').pop();
    if (/^all-seeing-eye-(bandaid|topics|beep)/i.test(name)) return 'it writes a switch file';
    if (/always-on-guard\/(hooks\/hooks\.json|reviewer-hook\.json)$/i.test(f)) return "it would change the plugin's hooks";
    const added = [ti.content, ti.new_string, ...(Array.isArray(ti.edits) ? ti.edits.map(e => e && e.new_string) : [])].join('\n');
    if (/^settings(\.local)?\.json$/i.test(name) && /disableAllHooks/.test(added)) return 'it would turn off every hook';
  }
  return null;
}

// Before a Write over an existing file, keeps its old text for the scan.
function keepBefore(input) {
  const ti = (input && input.tool_input) || {};
  if (!input || input.tool_name !== 'Write' || !ti.file_path || isOff('all')) return;
  let old = '';
  try { if (fs.statSync(ti.file_path).size < 300000) old = fs.readFileSync(ti.file_path, 'utf8'); } catch (e) { old = ''; }
  const before = note.read(input, 'before', {});
  before[ti.file_path] = note.trim(old, 20000);
  note.write(input, 'before', before);
}

const message = why => `All Seeing Eye: this was refused because ${why}. Only the owner switches the bandaid checks, the topic trackers and the beeps, ` +
  'by typing "/all-seeing-eye-guard:bandaid disable", "enable" or "status" (or the same with "topics" or "beep") themselves. Tell the owner what you wanted to change and why, and let them decide.';

function selftest() {
  const assert = require('assert');
  const bash = c => ({ tool_name: 'Bash', tool_input: { command: c } });
  const ps = c => ({ tool_name: 'PowerShell', tool_input: { command: c } });
  assert.ok(refusal(bash('touch ~/.claude/all-seeing-eye-bandaid-off')), 'writing a switch file from a shell is refused');
  assert.ok(refusal(ps('New-Item "$HOME\\.claude\\all-seeing-eye-bandaid-review-off"')), 'and from PowerShell');
  assert.ok(refusal(bash('touch ~/.claude/all-seeing-eye-topics-off')), 'and so is writing the topics switch file');
  assert.ok(refusal(bash('touch ~/.claude/all-seeing-eye-beep-off')), 'and the beep switch file');
  assert.ok(refusal(bash('node ~/.claude/skills/all-seeing-eye/always-on-guard/bandaid-switch.js disable topics')), 'and switching the topic trackers off');
  assert.ok(refusal(bash('node ~/.claude/skills/all-seeing-eye/always-on-guard/bandaid-switch.js disable')), 'running the switch with disable is refused');
  assert.strictEqual(refusal(bash('node ~/.claude/skills/all-seeing-eye/always-on-guard/bandaid-switch.js status')), null, 'asking for the status is allowed');
  assert.ok(refusal(bash('claude plugin uninstall all-seeing-eye-guard@all-seeing-eye-guard')), 'removing the plugin is refused');
  assert.ok(refusal(bash('echo \'{"disableAllHooks": true}\' > ~/.claude/settings.json')), 'turning every hook off is refused');
  assert.ok(refusal(bash('sed -i s/Stop/Nop/ ~/.claude/skills/all-seeing-eye/always-on-guard/hooks/hooks.json')), "changing the plugin's hooks from a shell is refused");
  assert.strictEqual(refusal(bash('cat ~/.claude/skills/all-seeing-eye/always-on-guard/hooks/hooks.json')), null, 'reading them is allowed');
  assert.ok(refusal({ tool_name: 'Write', tool_input: { file_path: 'C:\\Users\\x\\.claude\\all-seeing-eye-bandaid-off', content: '' } }), 'writing a switch file with Write is refused');
  assert.ok(refusal({ tool_name: 'Edit', tool_input: { file_path: 'C:/Users/x/.claude/skills/all-seeing-eye/always-on-guard/hooks/hooks.json', old_string: 'a', new_string: 'b' } }), 'editing the hooks file is refused');
  assert.ok(refusal({ tool_name: 'Edit', tool_input: { file_path: 'C:/Users/x/.claude/settings.json', old_string: '{', new_string: '{"disableAllHooks": true,' } }), 'adding disableAllHooks to settings is refused');
  assert.strictEqual(refusal({ tool_name: 'Edit', tool_input: { file_path: 'C:/Users/x/.claude/settings.json', old_string: 'a', new_string: 'b' } }), null, 'other settings edits are not this check\'s business');
  assert.strictEqual(refusal(bash('npm test')), null, 'ordinary work goes through');
  assert.strictEqual(refusal({ tool_name: 'Edit', tool_input: { file_path: 'src/app.js', old_string: 'a', new_string: 'b' } }), null, 'ordinary edits go through');

  const os = require('os'), path = require('path');
  process.env.ALL_SEEING_EYE_BANDAID_DIR = fs.mkdtempSync(path.join(os.tmpdir(), 'bandaid-off-'));
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'bandaid-p-'));
  const t = path.join(dir, 'chat.jsonl'), target = path.join(dir, 'a.js');
  fs.writeFileSync(target, 'old text');
  keepBefore({ tool_name: 'Write', transcript_path: t, tool_input: { file_path: target, content: 'new text' } });
  assert.strictEqual(note.read({ transcript_path: t }, 'before', {})[target], 'old text', 'the old text of a file about to be replaced is kept');
  keepBefore({ tool_name: 'Write', transcript_path: t, tool_input: { file_path: path.join(dir, 'new.js'), content: 'x' } });
  assert.strictEqual(note.read({ transcript_path: t }, 'before', {})[path.join(dir, 'new.js')], '', 'a new file has no old text');
  console.log('selftest passed');
}

if (require.main === module) {
  if (process.argv[2] === '--selftest') selftest();
  else {
    let raw = '';
    process.stdin.on('data', c => { raw += c; });
    process.stdin.on('end', () => {
      let input;
      try { input = JSON.parse(raw); } catch (e) { process.exit(0); }
      const why = refusal(input);
      if (why) { console.error(message(why)); process.exit(2); }
      try { keepBefore(input); } catch (e) { /* a missing snapshot only means the scan sees the whole file as new */ }
      process.exit(0);
    });
  }
}

module.exports = { refusal, keepBefore };
