// Where the bandaid checks keep their small notes about the current turn: beside the chat's own transcript,
// named after it, so each chat has its own and the independent reviewer can find them from the transcript path.
//   <transcript>.bandaid-edits.json    the edits made since the turn began
//   <transcript>.bandaid-review.json   the edits handed to the independent reviewer when the turn ends
//   <transcript>.bandaid-before.json   a file's text just before a Write replaced it
//   <transcript>.bandaid-rounds.json   how many reviews in a row this turn has had
//   <transcript>.bandaid-topics.json   the files this turn changed, and whether a topic tracker was written (topics.js)
const fs = require('fs');
const os = require('os');
const path = require('path');

function base(input) {
  if (input && input.transcript_path) return String(input.transcript_path);
  const id = String((input && input.session_id) || 'none').replace(/[^\w.-]/g, '_');
  return path.join(process.env.ALL_SEEING_EYE_BANDAID_TMP || path.join(os.tmpdir(), 'all-seeing-eye-bandaid'), id);
}
const file = (input, kind) => `${base(input)}.bandaid-${kind}.json`;

function read(input, kind, fallback) {
  try { return JSON.parse(fs.readFileSync(file(input, kind), 'utf8')); } catch (e) { return fallback; }
}
function write(input, kind, value) {
  try {
    const f = file(input, kind);
    fs.mkdirSync(path.dirname(f), { recursive: true });
    fs.writeFileSync(f, JSON.stringify(value));
    return true;
  } catch (e) { return false; }
}
function remove(input, kind) { try { fs.rmSync(file(input, kind), { force: true }); } catch (e) { /* nothing to remove */ } }
function move(input, from, to) {
  try { fs.rmSync(file(input, to), { force: true }); fs.renameSync(file(input, from), file(input, to)); return true; } catch (e) { return false; }
}
// Keeps a long text to its start and end, so a note stays small; the reviewer can Read the file for the rest.
function trim(text, max = 6000) {
  const s = String(text == null ? '' : text);
  return s.length <= max ? s : `${s.slice(0, max / 2)}\n... [${s.length - max} characters left out] ...\n${s.slice(-max / 2)}`;
}

module.exports = { file, read, write, remove, move, trim };
