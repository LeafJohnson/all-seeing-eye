# All Seeing Eye

A skill for Claude Code that audits and grades a whole project, then offers to fix what lowers the grade.

Write "all seeing" in a chat inside your project. It then:

1. reads everything about the project;
2. confirms with you, one part at a time, that it has understood it;
3. agrees the themes to grade and the pass mark with you;
4. researches what "good" means for each theme, from primary sources: the principles, how each can be measured, and which ones the others rest on;
5. has measuring tools built for anything that cannot be seen by looking, then has fresh graders grade every theme, with evidence;
6. shows you the grade and asks before it changes anything;
7. fixes one thing at a time, starting with the fixes the rest depend on, has each fix checked for bandaids and graded again, and keeps going by itself until the theme reaches your pass mark;
8. writes a record of the run.

Nothing in your project changes before you have seen the grade and said yes, and a small guard script enforces that. The one exception is measuring tools: the skill may add them to the project in a folder of their own, `All Seeing Eye tools`, where they only watch. It tells you what it added and how to remove it.

## Install

Copy this folder into your personal skills folder, named `all-seeing-eye`:

- Windows: `C:\Users\<you>\.claude\skills\all-seeing-eye`
- macOS and Linux: `~/.claude/skills/all-seeing-eye`

With git, that is one command:

    git clone https://github.com/LeafJohnson/all-seeing-eye ~/.claude/skills/all-seeing-eye

Open a new chat in the project you want graded and write `all seeing`.

## What it needs

- **Claude Code**, with helpers (subagents), web search and a web page reader.
- **Node.js**, for the two scripts: `totals.js` works out the grade and `guard.js` is the guard.
- **Two other skills, optional:** `grilling` and `research` from [mattpocock/skills](https://github.com/mattpocock/skills). When they are not installed, the copies in `backups.md` are used.

## Keeping the guard on in every chat (optional)

Claude Code switches a skill's guard off when a chat is closed and reopened. The small plugin in `always-on-guard` keeps it on. It also gives every chat two things of its own, each with a switch only you can use: the bandaid checks (fix the source of a fault, never hide it) and the topic trackers (ask any chat "where are we at" on a topic). Its own README has the two install commands and the details.

## What it costs

A full run uses a lot of usage: each rubric row is graded by its own fresh grader, and rows are graded again after every fix. In testing, a full run on a very small project (six files) used 69 helpers and about 3 million new tokens, plus about 41 million re-read from cache.

## The files

- `SKILL.md`: the rules and the list of steps. Start here.
- `steps.md`: each step in full.
- `templates.md`: the layout of every note and brief a run writes.
- `backups.md`: copies of the two skills it relies on.
- `tests.md`: the test scenarios for the skill itself.
- `totals.js`, `guard.js`: the two scripts. The guard keeps its list of runs in your own `.claude` folder (`all-seeing-eye-state.json`), not in this folder.
- `always-on-guard`: the optional plugin.

## Licence

MIT, see `LICENSE`. The copies in `backups.md` are by Matt Pocock, also under MIT; their notice is at the end of that file.
