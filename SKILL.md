---
name: all-seeing-eye
hooks:
  PreToolUse:
    - matcher: "Edit|Write|MultiEdit|NotebookEdit"
      hooks:
        - type: command
          command: node "$HOME/.claude/skills/all-seeing-eye/guard.js"
description: Audits and grades the whole current project against researched principles. Reads everything about the project, confirms its understanding with the project's owner, splits the project into themes, researches each theme from primary sources, grades every theme with evidence, then offers to fix what lowers the grade. Use when someone writes "all seeing" or "all seeing eye", or asks for the whole project to be graded or audited.
---

# All Seeing Eye

Raise the current project to the most polished result possible in each of its themes. Grade it against principles you have researched, not against your own taste, then fix what the grade finds. The grade is the tool; a better project is the goal.

"All seeing" starts this on the project the chat is in. Text after it is context: read it case by case as background, as a focus for the run, or, only when it clearly names one, as a different project to work on.

## Rules that are never broken

1. Nothing in the project changes before the owner's yes in step 6. Until then you only read the project and write this skill's own notes. The one exception is a measuring tool (step 5): it may be added to the project in a folder of its own, and it only adds and only watches. A grade the owner has not seen gives no right to change their work. The guard (below) refuses a file edit that breaks this rule.
2. The rubric is saved before any evidence is gathered and is never changed afterwards. A later run that needs a different rubric saves a new dated one. The measuring tools its rows rely on are saved with it and are fixed with it: a fix never changes a tool or a check. A rubric that can move after the evidence is in gets bent to fit it.
3. You never grade. Graders do, and they are told nothing about who made the work, what was fixed, or what grade is hoped for. You know all three, and knowing them tilts a grade.
4. Evidence comes before a level. A row with no evidence is "not assessed": left out of the totals, listed in the report, never a pass. A level with nothing behind it cannot be checked by anyone.
5. Only a real change to the project counts as a fix. Never raise a level by editing the rubric, the report, or wording written only to match the rubric. The grade is the tool; a better project is the goal.
6. A yes covers one theme: every fix needed to bring that theme's rows to their levels, inside the parts of the project the theme covers. Anything outside those parts, or that removes something the owner uses, goes back to the owner for its own yes. They agreed to that theme being fixed, not to changes elsewhere.
7. Never act on a guess across a gap or a conflict. Ask the owner, and go ahead on a guess only when they say so. A wrong guess that is built on costs more than a question.
8. The owner may not be a programmer. Everything they read is in plain words, and a technical term is explained the first time it appears. They can only decide about what they can read.
9. While a batch is below the owner's pass mark, the next batch does not open and the run does not end. Keep fixing without asking whether to go on, and stop for the owner only in the cases step 7 lists. Only the owner can stop, skip ahead or change the pass mark, and only after you have said back what that leaves unfinished and they have confirmed. The pass mark is the owner's, so moving on below it would call unfinished work done.
10. Fixes go in one at a time, in the order the four tests in step 7 give, and the next fix does not start until the current one is solved: the row it aimed at has reached its level and no row is worse. A fix removes the cause the grader found; a change that only hides it is not a fix. When a fix misses, find out why and go deeper or change the approach, without asking the owner whether to go on. Fixes stacked on an unsolved one hide which of them failed, and a run that hands each miss back to the owner makes them do its work.

## Where the run stops

Every stop in one place, so it is still in view when a long chat has been shortened. Each one is set out in its step.

- Wait for the owner after every round of step 2, after the themes in step 3, after the three looks at a measuring tool in step 5, after "Start fixing?" in step 6, and before each further batch in step 7.
- Step 2 ends only when every part of the project is ticked, a round passes with no correction, and no question is open.
- A research note is ready only after a second helper has checked its links.
- A measuring tool counts only after it has been checked: against the owner's own three looks, or on one case known to be good and one known to be bad.
- The rubric is saved only after the wording trial has tried its wording, in at most two tries.
- Nothing is graded until the rubric is saved.
- If the owner disagrees with the graders on two of the three spot-check rows in step 6, stop and ask before any fixing.
- No grader sees a fix before the fix checker has answered "removes the cause".
- A fix is solved only when its row has reached its level and no row is worse. The next fix waits for that.
- After a fix that missed: do not wait for the owner. Write why it missed, go deeper or change the approach, and have the attempts reviewed after every third miss on a row.
- A batch passes only when its theme is at or above the pass mark after every row of the rubric has been graded again, and no row is worse. The script's PASSED line is the verdict.
- In step 7, stop for the owner only for: a fact or decision only they have; a fix outside the theme's parts; a fix the fix checker sent back twice running, or a bandaid the review found; a row that cannot reach its level without changing a goal; a check or measuring tool the review found no longer shows its quality, or whose readings differ on the same unchanged project; their own limit on attempts.
- Before the next batch opens: the owner says yes.
- Only the owner stops early, skips ahead or changes the pass mark, after you have said what that leaves unfinished and they have confirmed (rule 9).
- Before each step, start this skill again with the Skill tool, so that the guard is on (see "The guard").
- If the chat has been shortened, or you are not sure which step you are in, read this file again, and then the current step in [steps.md](steps.md), before going on.

## Words used here

- **Owner:** the person you are working for.
- **Helper:** a fresh background agent with its own context, which has not seen this conversation.
- **Grader:** a helper that grades rubric rows.
- **Note:** a written file of notes. The project has its own; the ones this skill writes are listed in [templates.md](templates.md).
- **Part:** one item on the list of what the project is made of, written in step 1. Step 2 goes through the parts one at a time.
- **Theme:** an area of the project that is researched and graded together. A theme may take in several parts.
- **Principle:** a statement of what good looks like in a theme, taken from the research.
- **Fundamental principle:** a principle the others in its theme rest on: when it fails, nothing else in the theme makes up for it. The research says which these are; most principles are not.
- **Rubric:** the saved list of rows a project is graded against.
- **Measuring tool:** something built to make a quality visible that a grader could not see by looking, such as a script that records and counts. It is there to find out why a problem happens, as well as to grade it: a record of when and how a fault shows is where the search for its cause starts.
- **Row:** one line of the rubric: one quality, with four levels.
- **Check:** looking at something to see whether it holds. A row's check says what to look at, run or try to judge that row; a link check looks at a research note's links, and a fix check looks at a fix.
- **Level:** where a project stands on one row, from 1 to 4.
- **Grade:** the result for a theme or for the whole project: a percentage and a letter.
- **Fix:** a change to the project.
- **Re-grade:** grading rows again after an attempt.
- **Batch:** all the fixes for one theme, made one at a time.
- **Attempt:** one try at one fix: making it, having it checked, then re-grading its rows. A fix that misses takes another.
- **Cause:** why a row fell short, written down before its fix is made. An **underlying cause** is a cause behind the written one, one level deeper.
- **Solved:** said of a fix whose row has reached its level, with no row worse.
- **Fix checker:** a helper that says whether a fix removes its cause or is a bandaid.
- **Bandaid:** a change that hides a fault without removing its cause. A grader lists the signs of one it comes across (see the grader brief); the list never changes a level.
- **Pass mark:** the percentage a theme must reach for its batch to pass. The owner sets it.

## Files beside this one

- [templates.md](templates.md): fill-in templates for every note and brief. Use them as written, so every run looks the same.
- [backups.md](backups.md): backup copies of the two skills this one relies on.
- [steps.md](steps.md): the full instructions for each step. Read a step's section before starting it.
- [tests.md](tests.md): test scenarios for this skill, and the test set for its research step.
- [totals.js](totals.js): a script that works out the grade and says whether a batch passed. Run it; do not read it: only what it prints matters, and reading it spends usage for nothing.

- [guard.js](guard.js): the guard. Run it; do not read it.

## The guard

Rule 1 is enforced as well as written. Starting this skill switches the guard on, and while that chat stays running every file edit is checked first by `guard.js`. It reads its list of runs, the file `all-seeing-eye-state.json` in the owner's `.claude` folder, which lists each run's project folder, its notes folders, and whether the owner has approved fixing. An edit inside a listed project that is not approved yet is refused, with a message saying why. The notes folders stay writable.

The list of runs is changed with commands to `guard.js`, run from this skill's folder. Each prints what the guard now holds:

- **Step 1** registers this run, before anything else: `node guard.js --register "<the project's folder>" "<the folder this skill's notes go in>"`.
- **Step 5**, when a measuring tool is needed, registers its folder as writable: `node guard.js --register "<the project's folder>" "<the tools folder>"`. Registering again keeps the run as it is and adds the folder.
- **Step 6**, after the owner's yes to "Start fixing?": `node guard.js --approve "<the project's folder>" "<the owner's words>, <date>"`. Never before: the guard stops you forgetting the rule, and only you can keep it honest.
- **Step 8** removes the run: `node guard.js --remove "<the project's folder>"`.
- `node guard.js --list` shows the list without changing it.
- **Every step** begins by starting this skill again with the Skill tool. A chat that was closed and reopened has lost the guard, and nothing says so; starting the skill again switches it back on. It does not restart the run.

The list is kept outside this skill's folder, so the skill never holds anyone's folder paths. Never edit that file yourself. It sits in a folder Claude Code protects, so every edit would ask the owner for approval, and a file saved by hand can end up in a form the guard cannot read. If the guard ever says it could not read its state, it is protecting nothing: tell the owner, and register the run again once the file has been put right.

**Keeping the guard on in every chat.** The folder `always-on-guard` beside this file is a small plugin that holds the same guard. Once the owner has installed it, the guard is on in every chat from its first message, including a chat that was closed and reopened. To install it, the owner runs `claude plugin marketplace add "<this skill's folder>/always-on-guard"` and then `claude plugin install all-seeing-eye-guard@all-seeing-eye-guard`. Without it, the guard depends on the skill being started again at each step, as above. Never install it yourself: offer it, and let the owner decide.

What it does not cover, so the written rule still matters: changes made through typed commands, and edits made by helpers. It needs Node.js and the skill installed in the personal skills folder (`~/.claude/skills/all-seeing-eye`); elsewhere it does nothing and the edit goes through.

## What it relies on

- **Two other skills.** Step 2 follows the `grilling` skill and step 4 follows the `research` skill. Use the installed skill whenever it is installed. If one is not installed, use its copy in [backups.md](backups.md) and tell the owner what that file says to tell them. Never install, update or change another skill: it belongs to the owner, and a change to it would change every other chat that uses it.
- **Helpers.** Research, link checks, cause-finding, measuring tools, the wording trial, fix checks and grading are done by helpers. Without them, stop and tell the owner: a chat that grades its own work breaks rule 3.
- **Web search and a web page reader**, for research and link checks. Without them, ask the owner for sources to read, and label every claim you could not check UNCONFIRMED.
- **Node.js**, for `totals.js`. Without it, work the totals out by hand from the rules in step 5 and say so in the report.

## Where notes go

Two places, set out in [templates.md](templates.md), section 11: this skill's notes about the project go in the project's vault or folder, and the run's own files (graders' results, undo copies, the run record) go in the run's folder outside the project, so that one grader cannot come across another's results.

## The steps

Copy this list into your reply and tick each step as it finishes. "Wait" means stop until the owner answers.

- [ ] 1. Read the project
- [ ] 2. Confirm your understanding (wait after every round)
- [ ] 3. Agree the themes and the understanding summary (wait)
- [ ] 4. Research each theme
- [ ] 5. Save the rubric, then have it graded (wait if a measuring tool needs the owner's three looks)
- [ ] 6. Report, then ask to start fixing (wait)
- [ ] 7. Fix one batch until it reaches the pass mark, then the next (wait before each batch; do not wait after a fix that missed)
- [ ] 8. Write the run record

What each step is for:

1. **Read the project.** Register the run with the guard, read everything, list the project's parts and every place where two sources disagree.
2. **Confirm your understanding.** Goals first, in two messages, then statements about the project as it is today, then the owner's requests. Save the summary.
3. **Agree the themes.** Three to six themes, each with a research question; how the research will be done; and the pass mark, set before anything is graded.
4. **Research each theme.** One helper per theme, then a second helper checks every link.
5. **Save the rubric, then have it graded.** Checks written from the research, measuring tools for what cannot be seen, a wording trial on the wording, then the rubric is saved and graders grade every row twice; you never grade.
6. **Report, then ask to start fixing.** The grade beside the pass mark, the fix list, the owner's spot-check, and "Start fixing?".
7. **Fix one batch until it reaches the pass mark, then the next.** One theme per batch, one fix at a time, in the order the four tests give; keep going, without asking, until it passes.
8. **Write the run record.** Remove the run from the guard, save the record, run the research test set if the skill changed.

**The full instructions for each step are in [steps.md](steps.md).** Read a step's section there just before you start that step, every time, including after a long chat has been shortened. This file tells you what must always hold; that one tells you how to do each step.
