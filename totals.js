#!/usr/bin/env node
// Works out the grade from a grading results file, so the sums are never done by hand.
//
//   node totals.js <grading results file> [--pass 85 --theme 3] [--before <earlier grading results file>] [--accept 1.6,2.2]
//   node totals.js --selftest
//
// The file holds one row per line, the row's number then each grader's level, for example
//   1.1 3 3
//   1.2 3 4
//   1.3 2 4 3
//   1.4 na
// "na" means not assessed. A line "weight 2 1.5" gives theme 2 a weight of 1.5 (default 1).
// Every other line is ignored, so the levels can sit inside a longer notes file.

const fs = require('fs');

const pct = level => ((level - 1) / 3) * 100;
const letter = p => (p >= 90 ? 'A' : p >= 80 ? 'B' : p >= 70 ? 'C' : p >= 60 ? 'D' : 'F');
const mean = xs => xs.reduce((a, b) => a + b, 0) / xs.length;
const median = xs => { const s = [...xs].sort((a, b) => a - b); return s[(s.length - 1) >> 1]; };

function parse(text) {
  const rows = new Map(), weights = new Map();
  for (const line of text.split(/\r?\n/)) {
    const w = line.match(/^\s*weight\s+(\d+)\s+([\d.]+)\s*$/i);
    if (w) { weights.set(w[1], Number(w[2])); continue; }
    const m = line.match(/^\s*(\d+)\.(\d+)\s+((?:[1-4]|na)(?:\s+(?:[1-4]|na))*)\s*$/i);
    if (!m) continue;
    const levels = m[3].split(/\s+/).filter(x => x.toLowerCase() !== 'na').map(Number);
    rows.set(`${m[1]}.${m[2]}`, { theme: m[1], levels });
  }
  return { rows, weights };
}

// Settles one row from its graders' levels. Returns the counted level and a note.
function settle(levels) {
  if (levels.length === 0) return { counted: null, note: 'not assessed' };
  if (levels.length === 1) return { counted: levels[0], note: '' };
  if (levels.length === 2) {
    const gap = Math.abs(levels[0] - levels[1]);
    if (gap === 0) return { counted: levels[0], note: '' };
    if (gap === 1) return { counted: (levels[0] + levels[1]) / 2, note: 'graders one level apart: averaged' };
    return { counted: (levels[0] + levels[1]) / 2, note: 'NEEDS A THIRD GRADER (two or more levels apart)', needsThird: true };
  }
  const allDiffer = new Set(levels).size === levels.length;
  return { counted: median(levels), note: allDiffer ? 'uncertain: every grader differs; middle level counts' : 'middle level counts' };
}

function themePercents(rows, override) {
  const byTheme = new Map();
  for (const [id, row] of rows) {
    const counted = override && override.id === id ? override.level : settle(row.levels).counted;
    if (counted === null) continue;
    if (!byTheme.has(row.theme)) byTheme.set(row.theme, []);
    byTheme.get(row.theme).push(pct(counted));
  }
  return new Map([...byTheme].map(([t, ps]) => [t, mean(ps)]));
}

function report(text, opts = {}) {
  const { rows, weights } = parse(text);
  const out = [], problems = [];
  if (rows.size === 0) return { out: ['No rows found in the grading results file.'], verdict: 'NOT PASSED' };

  let twice = 0, agreed = 0;
  for (const [id, row] of rows) {
    const s = settle(row.levels);
    if (row.levels.length >= 2) { twice++; if (row.levels[0] === row.levels[1]) agreed++; }
    if (s.note) out.push(`row ${id}: graders ${row.levels.join(', ') || 'none'} -> counts as ${s.counted ?? 'nothing'} (${s.note})`);
    if (s.needsThird) problems.push(`row ${id} needs a third grader`);
  }
  if (twice) out.push(`Two graders gave the same level on ${agreed} of ${twice} rows.`);

  const themes = themePercents(rows);
  let sum = 0, wsum = 0;
  for (const [t, p] of [...themes].sort()) {
    const w = weights.get(t) ?? 1;
    sum += p * w; wsum += w;
    out.push(`Theme ${t}: ${letter(p)}, ${p.toFixed(1)}%${w !== 1 ? ` (weight ${w})` : ''}`);
  }
  const overall = sum / wsum;
  out.push(`Overall: ${letter(overall)}, ${overall.toFixed(1)}%`);

  let verdict = null;
  if (opts.pass !== undefined && opts.theme !== undefined) {
    const p = themes.get(String(opts.theme));
    if (p === undefined) problems.push(`theme ${opts.theme} has no assessed rows`);
    else {
      if (p < opts.pass) problems.push(`theme ${opts.theme} is at ${p.toFixed(1)}%, below the pass mark of ${opts.pass}%`);
      // A pass must not rest on a row two graders disagree about.
      for (const [id, row] of rows) {
        if (row.theme !== String(opts.theme) || row.levels.length !== 2 || row.levels[0] === row.levels[1]) continue;
        const sides = row.levels.map(level => themePercents(rows, { id, level }).get(row.theme) >= opts.pass);
        if (sides[0] !== sides[1]) problems.push(`row ${id} decides the pass and its two graders differ: it needs a third grader`);
      }
    }
    if (opts.before) {
      const accepted = new Set(opts.accept || []);
      const earlier = parse(opts.before).rows;
      for (const [id, row] of rows) {
        const was = earlier.has(id) ? settle(earlier.get(id).levels).counted : null;
        const now = settle(row.levels).counted;
        if (was !== null && now !== null && now < was && !accepted.has(id))
          problems.push(`row ${id} is worse than before (${was} -> ${now}) and the owner has not accepted the drop`);
      }
    }
    verdict = problems.length ? 'NOT PASSED' : 'PASSED';
    out.push(`Batch for theme ${opts.theme}, pass mark ${opts.pass}%: ${verdict}`);
  }
  for (const p of problems) out.push(`  - ${p}`);
  return { out, verdict, overall, themes };
}

function selftest() {
  const assert = require('assert');
  assert.strictEqual(settle([3, 3]).counted, 3);
  assert.strictEqual(settle([3, 4]).counted, 3.5);
  assert.ok(settle([2, 4]).needsThird);
  assert.strictEqual(settle([2, 4, 3]).counted, 3);
  assert.strictEqual(settle([]).counted, null);
  const r = report('1.1 4 4\n1.2 3 3\n2.1 2 2\n2.2 na\n', { pass: 85, theme: 1 });
  assert.strictEqual(r.themes.get('1').toFixed(1), '83.3');   // (100 + 66.7) / 2
  assert.strictEqual(r.themes.get('2').toFixed(1), '33.3');   // "na" is left out
  assert.strictEqual(r.verdict, 'NOT PASSED');
  // Seven rows at 4 and one split 2/3: passes at 3, fails at 2, so the split row must go to a third grader.
  const split = '5.1 4 4\n5.2 4 4\n5.3 3 3\n5.4 4 4\n5.5 2 3\n5.6 4 4\n5.7 4 4\n5.8 3 3\n';
  assert.strictEqual(report(split, { pass: 85, theme: 5 }).verdict, 'NOT PASSED');
  assert.strictEqual(report(split.replace('5.5 2 3', '5.5 2 3 3'), { pass: 85, theme: 5 }).verdict, 'PASSED');
  // A row that is worse than before fails the batch unless the owner accepted it.
  const now = '1.1 4 4\n1.2 4 4\n2.1 2 2\n', was = '1.1 3 3\n1.2 3 3\n2.1 3 3\n';
  assert.strictEqual(report(now, { pass: 85, theme: 1, before: was }).verdict, 'NOT PASSED');
  assert.strictEqual(report(now, { pass: 85, theme: 1, before: was, accept: ['2.1'] }).verdict, 'PASSED');
  console.log('selftest passed');
}

if (require.main === module) {
  const args = process.argv.slice(2);
  if (args[0] === '--selftest') { selftest(); process.exit(0); }
  const flag = name => { const i = args.indexOf(name); return i === -1 ? undefined : args[i + 1]; };
  if (!args[0] || args[0].startsWith('--')) { console.error('Usage: node totals.js <grading results file> [--pass 85 --theme 3] [--before <file>] [--accept 1.6,2.2]'); process.exit(2); }
  const opts = {
    pass: flag('--pass') === undefined ? undefined : Number(flag('--pass')),
    theme: flag('--theme'),
    before: flag('--before') ? fs.readFileSync(flag('--before'), 'utf8') : undefined,
    accept: flag('--accept') ? flag('--accept').split(',') : [],
  };
  const r = report(fs.readFileSync(args[0], 'utf8'), opts);
  console.log(r.out.join('\n'));
  process.exit(r.verdict === 'NOT PASSED' ? 1 : 0);
}

module.exports = { settle, report, parse };
