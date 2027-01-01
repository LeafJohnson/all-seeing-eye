#!/usr/bin/env node
// Topic trackers: a short, current record for each topic of a project, so the owner can ask "where are we at".
// One script for three moments in a chat:
//   SessionStart   hands the chat the standing rule, lists the trackers in its folder, and flags a project that
//                  changed after its trackers were last updated (what a turn cut short, or shell edits, leave behind).
//   PostToolUse    notes which files this turn changed, and whether one of them was a tracker.
//   Stop           if this turn changed files but no tracker, stops the chat once and reminds it.
// turn-start.js empties the turn's note when the owner sends a message, and catches the owner's switch,
// "/all-seeing-eye-guard:topics enable|disable|status". Nothing here changes a project file, and a broken run lets
// everything through.
//   node topics.js --selftest
const fs = require('fs');
const os = require('os');
const path = require('path');
const note = require('./note');
const { isOff } = require('./bandaid-switch');

const FOLDER = 'Topic Trackers';
const INDEX = "Where we're at.md";
const SKIP = /^(node_modules|\.git|\.obsidian|\.venv|venv|__pycache__|9 - Archive|Archive|Backups?|Topic Trackers)$/i;

const RULE = [
  'Standing rule from the owner of this computer: keep a topic tracker for each topic of the project you work on, so the owner can ask "where are we at" and get a short, current answer.',
  `Where: a folder named "${FOLDER}" inside the project's notes vault (any Obsidian vault the project has: in its records folder if it has one, otherwise at its top), or, if it has none, in the folder where the project already keeps its notes (such as a "notes" folder), or in the project's own folder if it has neither. Inside it, one folder per area (for example "Physics body"), one note per topic inside its area (for example "Reach and catch.md"), never deeper than that; and one index, "${INDEX}", with one line per topic, grouped by area: the topic as a link, its stage, a one-line status and the date. Give each topic a name used for nothing else in the project.`,
  'A topic\'s note has three sections. "Now", at the top, is rewritten whenever work on the topic stops. It has six parts in this order, and a part with nothing in it says "none": Status (the date, and a stage: figuring out, building, working or parked; never a percentage); Works now (only what has been checked, and how); Broken or at risk; Next; Waiting on the owner; Connects to (links to other topics, each saying how, such as "waits on", "breaks" or "shares"). Then "What you\'ve asked for": each of the owner\'s requests on the topic, dated, in their words, and one line on what they add up to. Then "Log": one dated line each time work is done, added at the bottom and never rewritten.',
  'When: make a topic\'s tracker when real work on it starts, or when the owner asks about a topic that has none (build it from the project\'s notes and files, and say that you did). Update the tracker in the same turn as the work, as soon as it stops, and keep its line in the index in step. A question alone changes nothing.',
  'Answering "where are we at" (on a topic, an area, or everything): read the index line first; if that does not answer it, read only the Now section of that topic\'s note; open the Log only to say why, or how it got there. Say how old the record is. If you cannot tell which topic is meant, ask. If the project changed after the record\'s date, say it may be out of date, and bring it up to date from the files and the change log before answering.',
  'The owner switches this off or on by typing "/all-seeing-eye-guard:topics disable", "enable" or "status".',
].join('\n');

const slash = p => String(p || '').replace(/\\/g, '/').toLowerCase();
const isTracker = f => slash(f).includes(`/${FOLDER.toLowerCase()}/`);
// Both spellings of a folder: Windows may give the temporary folder as a short 8.3 name.
const forms = p => { const out = [slash(path.resolve(p))]; try { out.push(slash(fs.realpathSync.native(p))); } catch (e) { /* missing */ } return out; };
const AWAY = () => [os.tmpdir(), path.join(os.homedir(), '.claude', 'projects'), path.join(os.homedir(), '.claude', 'plans')].flatMap(forms);
// A chat's own scratch files, memory and transcripts are not project work.
const ignored = f => { const mine = forms(f); return AWAY().some(d => mine.some(m => m.startsWith(d + '/'))); };

// PostToolUse: writes down a changed file, or that a tracker was written.
function record(input) {
  if (isOff('topics')) return;
  const ti = (input && input.tool_input) || {};
  const file = ti.file_path || ti.notebook_path;
  const n = file && note.read(input, 'topics', null);
  if (!n) return; // no turn was started for this chat: nothing to keep
  if (isTracker(file)) n.tracker = true;
  else if (!ignored(file) && !n.changed.includes(file)) n.changed.push(file);
  note.write(input, 'topics', n);
}

// Stop: the reminder, at most once a turn.
function stop(input) {
  if (isOff('topics')) return null;
  const n = note.read(input, 'topics', null);
  if (!n || n.reminded || n.tracker || !n.changed.length) return null;
  if (n.started && writtenSince(n.started, (input && input.cwd) || process.cwd(), n.changed)) return null;
  n.reminded = true;
  note.write(input, 'topics', n);
  const shown = n.changed.slice(0, 3).map(f => path.basename(f)).join(', ') + (n.changed.length > 3 ? ` and ${n.changed.length - 3} more` : '');
  return {
    decision: 'block',
    reason: `Topic trackers: this turn changed ${shown}, but no topic tracker. If the work belongs to a topic, update that topic's tracker now ` +
      `(its Now section and its Log, and "What you've asked for" if the owner asked for something new), or make one if the topic has none, ` +
      `and keep its line in "${INDEX}" in step. If it belongs to no topic (a one-off fix or a setting), say so in one line and finish.`,
  };
}

// Whether a tracker note changed since the turn began, however it was written: a chat may write one with a shell
// command, which the edit hook does not see. It looks under the chat's folder, and near any changed file outside it.
function writtenSince(started, cwd, changed) {
  const inside = f => { const c = forms(cwd); return forms(f).some(m => c.some(d => m.startsWith(d + '/'))); };
  const roots = new Set([cwd]);
  for (const f of changed) if (!inside(f)) roots.add(path.dirname(path.dirname(path.dirname(f))));
  for (const root of roots) {
    for (const t of findTrackers(root)) {
      const last = newest(t, 1, f => /\.md$/i.test(f))[0];
      if (last && last.time >= started - 1000) return true;
    }
  }
  return false;
}

// Every "Topic Trackers" folder under root, nearest first, not looking inside archives, backups or hidden folders.
// It goes level by level, so one big folder cannot use up the search before the projects beside it are seen.
function findTrackers(root, maxDepth = 6) {
  const found = [];
  let budget = 4000;
  let level = [root];
  for (let depth = 0; depth <= maxDepth && level.length; depth++) {
    const next = [];
    for (const dir of level) {
      if (budget-- <= 0) return found;
      let entries;
      try { entries = fs.readdirSync(dir, { withFileTypes: true }); } catch (e) { continue; }
      for (const e of entries) {
        if (!e.isDirectory()) continue;
        if (e.name.toLowerCase() === FOLDER.toLowerCase()) found.push(path.join(dir, e.name));
        else if (!e.name.startsWith('.') && !SKIP.test(e.name)) next.push(path.join(dir, e.name));
      }
    }
    level = next;
  }
  return found;
}

const same = (a, b) => slash(path.resolve(a)) === slash(path.resolve(b));
const hasObsidian = d => fs.existsSync(path.join(d, '.obsidian'));
const named = d => /vault$/i.test(path.basename(d));

// The project a trackers folder belongs to, so the start of a chat can see whether the project changed after its
// trackers. A vault known only by its name ("Game Vault") sits inside its project: the project is the folder above.
// A vault with Obsidian's own settings folder may be the project itself: a vault of notes only, or a project folder that
// was opened as a vault. It is, when it sits straight in the chat's folder (unless that folder is a git project);
// otherwise the project is the folder above it, where its code sits. With no vault, the folder holding the trackers.
function projectOf(trackers, cwd) {
  let d = path.dirname(trackers);
  for (let i = 0; i < 3 && !hasObsidian(d) && !named(d) && !same(d, cwd); i++) d = path.dirname(d);
  if (hasObsidian(d)) {
    if (same(d, cwd)) return d;
    const above = path.dirname(d);
    if (!same(above, cwd)) return above;
    return fs.existsSync(path.join(cwd, '.git')) ? cwd : d;
  }
  if (named(d) && !same(d, cwd)) return path.dirname(d);
  return path.dirname(trackers);
}

// The newest files under dir, newest first, leaving out the folders in SKIP.
function newest(dir, count, keep = () => true) {
  const top = [];
  let budget = 20000;
  const walk = (d, depth) => {
    if (depth > 8) return;
    let entries;
    try { entries = fs.readdirSync(d, { withFileTypes: true }); } catch (e) { return; }
    for (const e of entries) {
      if (budget-- <= 0) return;
      const p = path.join(d, e.name);
      if (e.isDirectory()) { if (!e.name.startsWith('.') && !SKIP.test(e.name)) walk(p, depth + 1); continue; }
      if (!e.isFile() || !keep(p)) continue;
      let time;
      try { time = fs.statSync(p).mtimeMs; } catch (err) { continue; }
      top.push({ file: p, time });
      top.sort((a, b) => b.time - a.time);
      top.length = Math.min(top.length, count);
    }
  };
  walk(dir, 0);
  return top;
}

const stamp = t => {
  const d = new Date(t), p = n => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
};

// SessionStart: the rule, and what the trackers in this folder look like.
function startText(cwd) {
  const out = [RULE, ''];
  const all = findTrackers(cwd);
  if (!all.length) return out.concat('No project in this folder has topic trackers yet.').join('\n');
  out.push('Topic trackers in this folder:');
  for (const t of all) {
    const project = projectOf(t, cwd);
    const last = newest(t, 1, f => /\.md$/i.test(f))[0];
    const index = path.join(t, INDEX);
    let line = `- ${path.basename(project)}: ${fs.existsSync(index) ? index : `${t} (no "${INDEX}" yet)`}, ` +
      (last ? `last updated ${stamp(last.time)}` : 'no tracker notes yet');
    // A minute's grace: a tracker is written just after the work it records.
    const late = newest(project, 3).filter(c => last && c.time > last.time + 60000);
    if (late.length) line += `. Changed after that: ${late.map(c => `${path.relative(project, c.file)} (${stamp(c.time)})`).join(', ')}; the tracker for that work may be out of date.`;
    out.push(line);
  }
  if (all.length === 1) {
    try {
      const text = fs.readFileSync(path.join(all[0], INDEX), 'utf8');
      if (text.length <= 6000) out.push('', `The index, "${INDEX}":`, text);
    } catch (e) { /* no index yet */ }
  }
  return out.join('\n');
}

function selftest() {
  const assert = require('assert');
  process.env.ALL_SEEING_EYE_BANDAID_DIR = fs.mkdtempSync(path.join(os.tmpdir(), 'topics-off-'));
  const t = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'topics-t-')), 'chat.jsonl');
  const chat = { transcript_path: t, cwd: fs.mkdtempSync(path.join(os.tmpdir(), 'topics-cwd-')) };
  const turn = () => note.write(chat, 'topics', { changed: [], tracker: false, reminded: false, started: Date.now() });
  const edit = f => record({ ...chat, tool_name: 'Edit', tool_input: { file_path: f } });
  const code = path.join(os.homedir(), 'Projects', 'Game', 'Code', 'Body.luau');
  const tracker = path.join(os.homedir(), 'Projects', 'Game', 'Vault', FOLDER, 'Physics body', 'Reach and catch.md');

  turn(); edit(code);
  const r = stop(chat);
  assert.ok(r && r.decision === 'block' && /Body\.luau/.test(r.reason), 'a turn that changed a file but no tracker is stopped, naming the file');
  assert.strictEqual(stop(chat), null, 'but only once a turn');
  turn(); edit(code); edit(tracker);
  assert.strictEqual(stop(chat), null, 'a turn that also updated a tracker is not stopped');
  turn();
  assert.strictEqual(stop(chat), null, 'a turn that changed nothing is not stopped');
  turn(); edit(path.join(os.tmpdir(), 'scratch.js')); edit(path.join(os.homedir(), '.claude', 'projects', 'x', 'memory', 'a.md'));
  assert.strictEqual(stop(chat), null, "a chat's own scratch files and memory do not count as project work");
  note.remove(chat, 'topics'); edit(code);
  assert.strictEqual(stop(chat), null, 'with no turn started, nothing is kept and nothing stops');
  const shell = path.join(chat.cwd, 'Game', FOLDER, 'Ball', 'Speed.md');
  fs.mkdirSync(path.dirname(shell), { recursive: true });
  fs.writeFileSync(shell, '## Now\n');
  const old = new Date(Date.now() - 3600000);
  fs.utimesSync(shell, old, old);
  turn(); edit(code);
  assert.ok(stop(chat), 'a tracker last changed before the turn began does not count');
  turn(); edit(code); fs.writeFileSync(shell, '## Now\nchanged this turn\n');
  assert.strictEqual(stop(chat), null, 'a tracker written this turn with a shell command, which the edit hook cannot see, counts');

  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'topics-root-'));
  const vault = path.join(root, 'Game', 'Game Vault');
  const tr = path.join(vault, FOLDER);
  fs.mkdirSync(path.join(vault, '.obsidian'), { recursive: true });
  fs.mkdirSync(path.join(tr, 'Physics body'), { recursive: true });
  fs.mkdirSync(path.join(root, 'Game', 'Code'), { recursive: true });
  fs.mkdirSync(path.join(root, 'Game', 'Backups', FOLDER), { recursive: true });
  fs.writeFileSync(path.join(tr, INDEX), '- Physics body\n  - [[Reach and catch]]: building, hands hold on walls, 2027-01-01\n');
  fs.writeFileSync(path.join(tr, 'Physics body', 'Reach and catch.md'), '## Now\n');
  fs.writeFileSync(path.join(root, 'Game', 'Code', 'Body.luau'), 'x');
  const at = (f, minutes) => fs.utimesSync(f, new Date(Date.now() + minutes * 60000), new Date(Date.now() + minutes * 60000));
  at(path.join(tr, INDEX), -30); at(path.join(tr, 'Physics body', 'Reach and catch.md'), -30); at(path.join(root, 'Game', 'Code', 'Body.luau'), -5);
  assert.deepStrictEqual(findTrackers(root), [tr], 'the trackers folder is found, and none inside a backup');
  assert.strictEqual(projectOf(tr, root), path.join(root, 'Game'), 'a trackers folder inside a vault belongs to the project that holds the vault');
  const mv = path.join(root, 'Notes', '3 - Records', FOLDER);
  fs.mkdirSync(path.join(root, 'Notes', '.obsidian'), { recursive: true });
  fs.mkdirSync(mv, { recursive: true });
  assert.strictEqual(projectOf(mv, root), path.join(root, 'Notes'), "trackers in a vault's records folder, with the vault straight in the chat's folder, belong to that vault");
  const repo = fs.mkdtempSync(path.join(os.tmpdir(), 'topics-repo-'));
  fs.mkdirSync(path.join(repo, '.git'));
  fs.mkdirSync(path.join(repo, 'notes vault', FOLDER), { recursive: true });
  assert.strictEqual(projectOf(path.join(repo, 'notes vault', FOLDER), repo), repo, 'a vault inside a git project belongs to the whole project');
  fs.rmSync(path.join(root, 'Notes'), { recursive: true, force: true });
  let s = startText(root);
  assert.ok(s.startsWith('Standing rule') && s.includes(INDEX) && s.includes('Reach and catch'), 'the start gives the rule, the index path and the index itself');
  assert.ok(/Changed after that: Code[\\/]Body\.luau/.test(s), 'and flags a change made after the last tracker update');
  at(path.join(tr, 'Physics body', 'Reach and catch.md'), 0);
  assert.ok(!/Changed after that/.test(startText(root)), 'no flag once the tracker is newer than the change');
  fs.mkdirSync(path.join(root, 'Tool', FOLDER), { recursive: true });
  assert.strictEqual(projectOf(path.join(root, 'Tool', FOLDER), root), path.join(root, 'Tool'), 'a trackers folder in a project with no vault belongs to that project');
  s = startText(root);
  assert.ok(s.includes('- Tool: ') && s.includes('no tracker notes yet') && !s.includes('The index,'), 'with two projects, each is listed and no index is copied in');
  assert.ok(startText(fs.mkdtempSync(path.join(os.tmpdir(), 'topics-none-'))).endsWith('No project in this folder has topic trackers yet.'), 'a folder with none says so');

  fs.writeFileSync(path.join(process.env.ALL_SEEING_EYE_BANDAID_DIR, 'all-seeing-eye-topics-off'), '');
  turn(); edit(code);
  assert.strictEqual(stop(chat), null, 'nothing is reminded while topic trackers are switched off');
  console.log('selftest passed');
}

if (require.main === module) {
  if (process.argv[2] === '--selftest') { selftest(); process.exit(0); }
  let raw = '';
  process.stdin.on('data', c => { raw += c; });
  process.stdin.on('end', () => {
    try {
      const input = JSON.parse(raw);
      let out = null;
      if (input.hook_event_name === 'SessionStart' && !isOff('topics')) {
        out = { hookSpecificOutput: { hookEventName: 'SessionStart', additionalContext: startText(input.cwd || process.cwd()).slice(0, 9500) } };
      } else if (input.hook_event_name === 'PostToolUse') record(input);
      else if (input.hook_event_name === 'Stop') out = stop(input);
      if (out) console.log(JSON.stringify(out));
    } catch (e) { /* a broken run never stops a chat */ }
    process.exit(0);
  });
}

module.exports = { record, stop, startText, findTrackers, projectOf, RULE };
