# Templates

Fill these in as written. Keep the headings and their order, so two runs can be compared. Text in `<angle brackets>` is replaced.

## Contents

1. Understanding summary
2. Research brief
3. Research note
4. Rubric
5. Grader brief
6. Grade report
7. Grade report: after fixes
8. Fix plan
9. Run record
10. Link check brief
11. Where each file goes
12. Grading results
13. Fact-finding brief
14. Examples for the judgement steps
15. Change record
16. Fix check brief
17. Review brief
18. Tool builder brief
19. Wording-trial brief
20. Cause-finding brief

## 1. Understanding summary

Saved as `Understanding.md`.

```markdown
# Understanding of <project>

Confirmed by the owner on <date>, after <number> rounds.
What was read: <the folders, files and running state read, and the date or version, so a later run can tell whether the project has changed>.
Pass mark: <percent> for every theme, set by the owner on <date>, before anything was graded ("<their words>"). <Any theme with its own pass mark.> Limit on attempts for one row: <"none", or the owner's number and their words>.

## Goals, in the owner's words, ranked
| Rank | Goal | Example that would show it is met | What happens if it is not met |
|---|---|---|---|
| G1 | "<the owner's words>" | <concrete example> | <the owner's answer> |

## The project as it is today
One row per statement, grouped by the parts listed in step 1. Facts only: nothing here says what should change.

| # | Part | Statement | Where it came from | Status |
|---|---|---|---|---|
| F1 | <part> | <specific statement, in plain words> | <from the notes / from the code / seen running / owner said> | <confirmed / corrected / open> |

Parts covered: <every part from step 1, each ticked>.

## Assumptions
<What the run takes as given without having checked it. "None" if none.>

## Open questions
| Question | Best guess | Goal it affects | Needed by | Owner said go ahead on the guess? |
|---|---|---|---|---|
<"None" when the list is empty. Step 2 ends only when it is, or when the owner's words are in the last column for every row.>

## Out of scope
<What the owner said will not be looked at or changed in this run. "Nothing" if nothing.>

## Requests
Kept apart from the facts above. Not graded.

| # | Request, in the owner's words | Goal it serves | Where it went |
|---|---|---|---|
| R1 | "<their words>" | <G1 ...> | <the fix list / the wish list / dropped> |

## Corrections the owner made
<Each statement as first put, and as corrected.>

## Changes to this summary
<Dated lines for any edit made after it was confirmed. "None" if none.>
```

## 2. Research brief

One per theme. Give the helper this and nothing else.

```markdown
Research task. Write your findings to one file and touch nothing else on disk:
<full path>/Research - <theme>.md

Question: <the question agreed with the owner for this theme>

Who it is for: a project whose owner wants, in this order: <the ranked goals and their examples, from the understanding summary>. The reader is not a programmer.

In scope: <one line>
Out of scope (other helpers cover these): <the other themes, by name>

Sources, in order of trust:
1. The standard, specification or official documentation that owns the claim.
2. The original paper or book by the people who did the work.
3. A first-party write-up by the team that built the thing.
Never use as the basis for a claim: content farms, forums, AI-written summaries, or a page restating someone else's work. If only a secondary page can be found, use it and label the claim UNCONFIRMED.

Tools: use web search and the web page reader only. Do not download files or save copies of pages yourself: nothing from the web should be left in the owner's folders, where it could be taken for their own. The page reader keeps its own copy of a PDF it opens, in its own store; that is not the owner's folders, so you may read PDFs, and may print that copy's text to read it. If a source cannot be read (blocked, behind a sign-in, or a scan with no text), do not work around it: list it under "Excluded, and why", and label any claim that rests on it UNCONFIRMED.

How to search: start broad, then narrow. Before you start, name one or two anchor sources you expect to find for this field; if you have not found them by the end, say so. Stop when two further searches add no new principle and no new source, or after 60 searches or page reads, whichever comes first. In the note's "Searches" section, list each search in the words you used and each page you read, in order, and say which of the two stopping rules ended your search.

Why this note is being written (copy it into the note's "Written because" line): <"First note on this question", or why an earlier note was not reused>.

Output: 4 to 8 principles, using the research note layout below. Follow each claim to the source that owns it. Put the link next to the claim, with a short quote or the section it is in. For each principle, also find how the sources say it is observed or measured, and how far they say that measure can be trusted. Where no source says, write "No source found" and give your own check, labelled as yours: a check you made up must not read as a source's. Say also, for each principle, whether the sources treat it as fundamental: one the other principles rest on, so that nothing else makes up for it when it fails. Most principles are not. Give the source for a "yes"; where no source says, write "No source says" and do not decide it yourself. Put the fundamental principles first in the note.

Your reply to me: the file path, its size, and the principles as one line each.

<paste template 3 here>
```

## 3. Research note

```markdown
# Research - <theme>

Researched on: <date>. Covers: <versions of any standard or tool named>.
Checked, still current: <dates of later freshness checks, or "not yet">.
Links checked by a second helper on: <date>.
Written because: <"First note on this question", or why an earlier note was not reused: too old, the question changed, or what the quick check found>.

## Scope and changes
Question: <as agreed>. In scope: <...>. Out of scope: <...>.
Changes since agreed: <"None", or what changed and why>.

## Searches
<Each search in the words used, and each page read, in order, with the date. The anchor sources expected, and whether each was found. Which stopping rule ended the search: two searches that added nothing new, or the cap of 60.>

## Principles
### 1. <the principle in one sentence>
- Evidence: <claim> (<link>, <quote or section>). Kind of source: <standard / official documentation / paper / first-party write-up>.
- What good looks like: <...>
- How it is observed: <how the sources say this quality is seen or measured, and how far that measure can be trusted> (<link>, <quote or section>). <Or: "No source found; the check below is the helper's own.">
- Check: <something a grader can observe in a project, taken from the line above where there is one>
- Seen directly? <"Yes", or "No: <why a grader looking at the project could not see it, such as a feel, a fault that shows only now and then, or something too fast to watch>">
- Fundamental? <"Yes: <what the sources say rests on it, or that nothing makes up for it when it fails>" (<link>, <quote or section>), or "No", or "No source says">
- Rests on: <the numbers of the principles in this note that have to hold before this one can, or "none">

## Where sources disagree
<Or "No disagreement found".>

## Excluded, and why
<Sources or ideas left out.>

## Unconfirmed
<Every claim not confirmed from a primary source, or whose link failed the check. "None" if none.>
```

## 4. Rubric

Saved as `Rubric YYYY-MM-DD.md` before any evidence is gathered.

```markdown
# Rubric, <date>

Saved before any evidence was gathered. It does not change after this.

What is graded: <the project and where it is>.
Owner's goals, ranked: <G1, G2, ... from the understanding summary>.
Measuring tools: <"None", or each tool: the rows that use it, where it is, how to run it and what reading to take, and how it was checked (the owner's three looks and their answer, or the known-good and known-bad cases and the readings)>.
Wording trial: <the date, how many tries (one or two), and the rows that were reworded, or "none reworded">. Doubts left after the last try: <each row and what was still unclear, or "none">.
Levels: 1 absent or broken (0%); 2 present, with serious gaps (33%); 3 sound, with minor gaps (67%); 4 meets the principle fully (100%). No evidence is "not assessed". Two graders one level apart count as the half level between them. A row that leans partly on an unconfirmed research claim has "(part unconfirmed)" after its principle.

## Theme <n>: <name> (weight <w>)

<Rows marked fundamental first, then the rest, each after the principles it rests on.>

| Row | Principle and check | What good looks like | Judged against | Level 1 | Level 2 | Level 3 | Level 4 |
|---|---|---|---|---|---|---|---|
| <n.1> | **<principle>.** <"(fundamental)" where the research note marks the principle so> <the check, naming any measuring tool to run and the reading to take; then "(check not from a source)" where the research note gave none> | <from the research note> | <G1, F3 ...> | <what you would see> | <...> | <...> | <...> |
```

Example of one row, for a game's movement theme:

| Row | Principle and check | What good looks like | Judged against | Level 1 | Level 2 | Level 3 | Level 4 |
|---|---|---|---|---|---|---|---|
| 2.3 | **A push moves the body by its weight.** Push a light and a heavy character with the same force. | The light one travels clearly further; neither passes through a wall | G1 | A push does nothing, or sends the body through walls | Bodies move, but light and heavy travel the same distance | Light travels further; a body sometimes clips a wall | Light travels further in every test and no body clips |

## 5. Grader brief

One per row (step 5). Give the grader this and nothing else.

```markdown
You are grading a project against a fixed rubric. Grade only against the rubric, never against other work you know of. Do not use the web: the level rests on the project and the rubric, not on what you can look up. Change nothing on disk: the next grader has to find the project as you did.

The rubric: <full path>. Grade only this row: <row number>.

What is graded: <where the project is, file by file or folder by folder>.
How to reach its running state: <the connected tool and how to open it, or "there is none; the evidence is the files and what is or is not on disk">.
Measuring tools you may run: <"None", or each tool this row names: how to run it and what reading to take>. Running one is not a change to the project; editing one is.
Do not open, and do not search in a way that would print lines from: <the run's folder; any file whose name starts with "Grade" or "Fix plan"; the project's change log; any other note that records what was changed or how the project was graded before>. These would tell you what someone else concluded, and your grade has to be your own.

Give these, in this order:
1. Evidence: a short exact quote with file name and line number, or what you observed when you ran something, or a plain statement of what you looked for, where, and did not find.
2. One sentence of reasoning that ties the evidence to the level descriptions.
3. The level: 1, 2, 3 or 4.
4. Bandaid signs: apart from the level, any sign of a bandaid you came across in what you read for this row, each with its file and line. The signs are: an error that is caught and ignored; a check, test or warning that is switched off or loosened; a special case written for one example, when other examples would still go wrong; words such as "workaround" or "hack", or words added to say a thing is fixed with nothing else changed; a limit or cap that stops a fault showing while the thing still cannot do what it is for. Report only what you happened to read: do not go looking for more, and do not let what you find change your level, which rests on this row alone. Write "none seen" if there are none.

How much to do: read what this row needs and no more. If the row is still unsettled after about ten file reads or searches, stop looking and give the level you lean to.

Judge the row on its own evidence. If you find no evidence either way, answer "not assessed". If a file or tool you need cannot be opened, say which, and answer "not assessed". If the row sits between two levels and you cannot settle it, give the level you lean to and add "between N and M".

Your reply to me: the evidence, the reasoning, the level and the bandaid signs, in that order.
```

## 6. Grade report

Saved as `Grade YYYY-MM-DD.md`.

```markdown
# Grade, <date>: <project>

**Overall: <letter>, <percent>.** <Change since the last report, or "First report".>
**Biggest problem:** <one sentence in plain words>.
**Fundamental rows below their level:** <the rows, which are fixed first; or "none"; or "the research marked no principle as fundamental">.
**Decision asked of you:** <what the owner is asked to approve>.

Rubric used: `<the rubric's file name>` (<number> rows, saved before grading).
**How steady the grade is:** two graders gave the same level on <n> of <m> rows. Rows where they differed: <list, or "none">.

## Themes
| Theme | Weight | Grade | Change |
|---|---|---|---|

## Every row
| Row | Judged against | First grader | Second grader | Counts as | Evidence | Reasoning |
|---|---|---|---|---|---|---|
<A row sent to a third grader shows all three levels. A row whose three graders all differ is labelled "uncertain".>

## Measuring tools
| Tool | Rows that use it | Where it is | How it was checked | How to remove it |
|---|---|---|---|---|
<"None" if none. These were added to the project before your yes, in a folder of their own; they add and watch, and change nothing that was there.>

## Bandaid signs already in the project
<Each sign the graders listed, with its file and line. These are what the graders happened to read, not a search of the whole project. Each goes on the fix list under its theme when it lowers a row, and otherwise on the wish list. "None seen" if none.>

## Rows not assessed
<Each, with why. "None" if none.>

## Fixes
| # | What will be better for you | Why it comes here | Try this afterwards | Rows and level aimed at | Gain | Effort | Risk | How sure |
|---|---|---|---|---|---|---|---|---|
<Grouped by theme: a theme other themes rest on first, then the theme serving the owner's highest-ranked goal. Inside a theme, fixes in the order the four tests in step 7 give (a fundamental row below its level / needed by another fix / one cause behind several rows / other parts are built on it), then the owner's goals, then gain for the effort. A line labels "small gains below here".>
Left off the list: <fixes that would only raise the grade, or "none">.

## Check three rows yourself
| Row | Where to look | What you should see | Graders' levels | Your verdict | What was done |
|---|---|---|---|---|---|
| <the row with the lowest level> | <...> | <...> | <...> | <agrees / disagrees: what they saw / not checked> | <"Nothing needed", or the fresh grader's level> |
| <a row at the top level> | | | | | |
| <a row the two graders differed on> | | | | | |

## Limits
- The graders are AI. Fresh graders reduce the bias towards AI-written work and do not remove it.
- Weights are a judgement; research gives no rule for setting them.
- <Rows labelled "(part unconfirmed)", with the claim each leans on.>
- <Principles not graded because their only source was unconfirmed. "None" if none.>
- <Rows whose check is not from a source, labelled "(check not from a source)" as in the rubric. "None" if none.>
- <Rows on which the wording trial left a doubt, and what it was. "None" if none.>
- <Anything that went wrong in this run.>
```

## 7. Grade report: after fixes

Added to the same report after each attempt.

```markdown
## After fixes, <date>: batch <theme>, attempt <n>: <the fix>

**The fix: <solved / missed>.** Misses on this row so far: <number>.
**Pass mark: <percent>. This theme: <percent>, from <before>. <Not passed yet / Looks passed, full re-grade next / Passed after a full re-grade>.**
**Overall: <letter>, <percent>**, from <before>. <"No clear change" when the change is smaller than one row is worth.>
Rubric used: `<the rubric's file name>`.
**Fix check:** <"removes the cause", with the checker's one line of why; and each earlier answer for this fix, if it was sent back.>
**Wobble measured before fixing:** the first two graders gave the same level on <n> of <n> rows. Wobbly rows (they differed, or one placed the row between two levels): <the rows, or "none">.

| Row | Before | Wobbly? | New graders' levels | Counts as | What changed in the evidence | Verdict |
|---|---|---|---|---|---|---|
<A wobbly row is better or worse only when a third fresh grader agrees; show that grader's level.>
<Verdict: better / worse / within wobble (the level moved on the same evidence; keeps its earlier level) / level only (the level rose but nothing the owner can see or try changed; keeps its earlier level) / no clear change.>
<Rows not re-graded in this attempt are not listed; they keep the level they had.>

| Fix | What is better for you now | Try this | Predicted | Actual | Verdict | If it missed, why |
|---|---|---|---|---|---|---|
<Verdict: keep / change / drop.>

**New bandaid signs:** <"None", or each sign that no earlier grading listed, with its file and line, and what was done: the fix went back to the fix check, or the sign is in something this attempt did not change and is listed in Limits.>

**Rows that got worse:** <"None", or each row with the fix that caused it and how it was corrected or undone. The owner is never asked to accept a drop.>

**How blind the re-grade was:** <what the graders could and could not learn about the fixes.>

**Departures from the plan:** <"None", or each one and why.>

**If it missed, what happens next:** <why it missed, and whether the next attempt goes deeper or takes a different approach, and what it will change. After a third miss on the row: what the review found.>

**Stopped for the owner:** <"No", or which of the cases in step 7, and what was asked.>

**Owner's decisions:** <"None", or any stop, skip or change of pass mark, in the owner's words, with the date.>

**Change log** (kept in the run's folder until this re-grade was saved)
| What changed | Where | How to undo |
|---|---|---|
```

## 8. Fix plan

Saved as `Fix plan YYYY-MM-DD.md` before anything is changed. Each attempt adds its own section.

```markdown
# Fix plan, <date>

Pass mark: <percent> for every theme, set by the owner on <date> in step 3 ("<their words>"). <Any theme with its own pass mark.>
Limit on attempts for one row: <"none", or the owner's number and their words>.
Starting grade: <letter>, <percent>.
Batch order: <the themes in order, with why each sits where it does>.
Undo: <where the copies of the files to be changed are kept>.

## Batch <n>: <theme>. The owner's yes, <date>: "<their words>"

Fixes in the order the four tests in step 7 give:
| # | Fix | Why it comes here (which test: a fundamental row below its level / needed by another fix / one cause behind several rows / other parts are built on it / the goal it serves) |
|---|---|---|

### Attempt <n>: fix <#>

| Fix | Cause it removes | What will be better for the owner | Try this afterwards | Row and predicted level | Effort | Risk | How sure |
|---|---|---|---|---|---|---|---|

After a miss, before the next attempt:
- Why it missed: <from the new graders' evidence>.
- The next attempt is: <deeper: the underlying cause / a different approach: what is done differently>.
- Review after the third miss: <"Not yet due", or the helper's four answers>.

## Waiting

| Asked for mid-run | Where it went (the fix list under <theme>, or the wish list) |
|---|---|
```

## 9. Run record

Saved as `Run record.md` in the run's folder.

```markdown
# Run record, <date>: <project>

- Started by: <the owner's words>
- Skills used: <grilling and research: installed, or backup>
- Understanding: <rounds>, <corrections>
- Themes: <names and weights>
- Research: <notes reused, notes written, claims left unconfirmed>
- Rubric: `<file name>`, <rows>; <rows whose check was not from a source>; wording trial: <rows reworded>
- Measuring tools: <"None", or each tool, how it was checked, and whether it stayed in the project or was removed>
- Grading: <helpers>; two graders gave the same level on <n> of <m> rows; <each row where they differed, and how it was settled>
- Spot-check: <the owner's verdict on each of the three rows, or "not checked">
- Pass mark: <percent, and any change the owner made to it>
- Grade: <before>, then <after each attempt, by batch>
- Batches: <each batch: its fixes in order, the attempts each took, each miss and what the next attempt changed, each review, passed or not, and any stop or skip in the owner's words>
- Fixes: <made>, <predicted against actual in one line>
- What went wrong or was awkward: <...>
- Test scenarios from tests.md that this run exercised: <...>
```

## 10. Link check brief

One per research note, for a helper that did not write the note. Give the helper this and nothing else.

```markdown
You are checking a research note that someone else wrote. The note is:
<full path>/Research - <theme>.md

Goal: confirm that every linked claim in the note is supported by the page it links to.

For each claim that has a link:
1. Open the page with the web page reader.
2. Look for the quote, or for the section the note names, and check that it says what the note claims.
3. If it holds, change nothing. One exception: if the claim is on the page but under a different section or heading than the note names, correct the section name in the note and add "(section corrected by the link check, <date>)" after it, so the next reader looks in the right place.
4. If the quote or claim is not on the page, add "UNCONFIRMED: not found on the page" next to the claim.
5. If the page cannot be read (blocked, behind a sign-in, or a file with no readable text), add "UNCONFIRMED: could not be read (<why>)" next to the claim. Keep this apart from "not found": it means unchecked, not wrong.

Then add one line for each labelled claim under the note's "## Unconfirmed" heading, and set the header line "Links checked by a second helper on:" to today's date.

Tools: the web page reader only. Do not download files or save anything. If the reader keeps its own copy of a PDF, you may print that copy's text to the terminal to read it, and save nothing.

Limits: edit only this one file. Delete nothing, reword nothing except a wrong section name as step 3 allows, and add no new claims or sources. Open each link at most twice. Do not judge whether the note's conclusions are right; check only that each page says what the note says it does.

Your reply to me: how many claims you checked, how many held, and each claim you labelled with its reason.
```

## 11. Where each file goes

- **This skill's notes about the project** (the understanding, research notes, rubric, grade reports, fix plans): a shared knowledge collection when the owner's own rules call for one; otherwise the vault's own grading folder when it has one (such as `8 - Grading`), else a folder named `All Seeing Eye` inside the project's vault. Find the vault yourself, without asking: search the project's folder for a notes vault (a folder holding `.obsidian` or a vault index note). With no vault, put the `All Seeing Eye` folder in the project's folder. A plain folder of the project's own notes (such as `notes` or `docs`) is not a vault and not a grading folder: do not save into it. These notes are always in a folder of their own, so the owner can tell this skill's notes from theirs and remove them in one go. If the vault has an index or change log, add these notes to it the way the vault's own rules say.
- **The run's own files** (graders' results, undo copies, change records, the run record): a folder named `all seeing eye runs`, with one folder per run named `YYYY-MM-DD <project>`. Look for that folder beside the project's folder (in the folder that holds the owner's projects). If it is not there, ask the owner in step 2 where run records should be kept, and use their answer. Graders' results are never saved inside the project, so one grader cannot come across another's.

## 12. Grading results

Saved in the run's folder after each grading, one file per grading (`First grading.md`, `Re-grade, batch <n> attempt <n>.md`). The levels block at the top is what `totals.js` reads: one line per row, the row's number, then each grader's level. Everything else in the file is ignored by the script.

```markdown
# <First grading / Re-grade after batch <theme>, attempt <n>>, <date>: <project>

Rubric used: `<the rubric's file name>`.

1.1 3 3
1.2 3 4
1.3 2 4 3
1.4 na

## Rows where graders differed
| Row | Levels | Counts as | How it was settled |
|---|---|---|---|
| 1.2 | 3 and 4 | 3.5 | one level apart: averaged |
| 1.3 | 2, 4, then 3 | 3 | two apart: third grader, middle level |

## Bandaid signs seen
<Each sign a grader listed, with its file and line and the row it was seen under. "None seen" if none. Signs are never counted in a level.>

## What each grader returned
<For each grader: the row, then the evidence, the reasoning, the level and the bandaid signs, as the grader gave them.>
```

After a re-grade, a row settled as "within wobble", "level only" or "no clear change" is written in the levels block of the new file at its earlier level, because that is the level it keeps. A row that an attempt did not re-grade has its line copied from the file before, so every file holds every row and the script can work out the theme from it.

## 13. Fact-finding brief

For the helper that the `grilling` skill sends to look up a fact in step 2. One fact per helper. Give the helper this and nothing else.

```markdown
Find one fact about a project. Change nothing on disk.

The question: <one question with a definite answer, such as "Which file sets the player's walking speed, and what is the value?">
Where to look: <the project's folder, and any connected tool that holds part of it and how to open it>.
Tools: read and search the project's files, and open the connected tool to look. Do not use the web: the fact is in the project.
Do not open: <any folder that is not part of the project>.

How much to do: stop when you have the answer, or after about ten file reads or searches. If a file or tool you need cannot be opened, say which, and answer "not found".

Your reply to me:
- the answer, in one or two sentences;
- where you found it: the file and line, or what you ran and saw;
- or, if you did not find it: "not found", and where you looked. Do not guess.
```

## 14. Examples for the judgement steps

Two of each, from two different kinds of project, so the shape is clear and not the subject.

**A statement in step 2** (specific enough to be wrong, in plain words, with where it came from)

- "A zombie's push knocks the player down for two seconds, and the player cannot be pushed again until they stand up. (from the code)"
- "A new chat reads four notes before anything else, and those four are named in one file at the top of the folder. (from the notes)"
- Not a statement: "The project has combat." It names nothing that could turn out to be wrong.

**A theme in step 3** (what it covers, the question for research, what is out of its scope)

- Movement. Covers: how the player walks, falls and gets pushed. Question: what makes a physics-driven character feel steady and fair to control? Out of scope: enemies, levels, the camera (other themes).
- Finding things. Covers: the index notes and how a chat is pointed at the right note. Question: what makes a large set of notes quick to find one's way around? Out of scope: what the notes say, backups (other themes).
- Not a theme: "The planned shop." It is not in the project yet, so there is nothing to grade.

**A fundamental principle in step 4** (the sources say the others rest on it)

- "A character stays upright without being held." Fundamental: the source says pushes, steps and falls can only be judged on a body that can stand. Rests on: none.
- "Every note can be reached from the index." Fundamental: the source says search, tags and links all assume the reader can first get to a note. Rests on: none.
- Not fundamental: "A push is worded so the player can tell who pushed." It is worth having, and nothing else rests on it.
- "No source says": "The game should be fun." It may feel like the most important thing, but no source read says the other principles rest on it, so it is not marked.

**A rubric row in step 5** (one quality, with four levels you could observe)

| Row | Principle and check | What good looks like | Judged against | Level 1 | Level 2 | Level 3 | Level 4 |
|---|---|---|---|---|---|---|---|
| 2.3 | **A push moves the body by its weight.** Push a light and a heavy character with the same force. | The light one travels clearly further; neither passes through a wall | G1 | A push does nothing, or sends the body through walls | Bodies move, but light and heavy travel the same distance | Light travels further; a body sometimes clips a wall | Light travels further in every test and no body clips |
| 3.1 | **A note can be found from the index in one step.** Pick five notes at random and look for each from the index. | Every note is named in the index with a line saying when to open it | G2 | There is no index | An index exists but misses notes, or lists them with no hint of when to open them | Every note is listed; a few lines do not say when to open the note | Every note is listed with a line that says when to open it, and all five were found in one step |

Not a row: "Has an index with at least twenty entries." It counts something easy to count and says nothing about whether notes can be found.

**A fix-list entry in step 6** (what is better for the owner first, then the rows, the gain, and something to try)

| # | What will be better for you | Why it comes here | Try this afterwards | Rows and level aimed at | Gain | Effort | Risk | How sure |
|---|---|---|---|---|---|---|---|---|
| 1 | A heavy character can no longer be shoved as far as a light one | First: fix 2 cannot be checked until pushes use weight | Push the armoured guard and the scout off the same ledge | 2.3 to level 4 | about 3 | Small | Low | High |
| 2 | You can find any note from the index without searching | One cause behind rows 3.1 and 3.4: the index is written by hand and falls behind | Pick any note and find it from the index in one step | 3.1 to level 4 | about 2 | Medium | Low: only the index changes | Medium |

Left off a fix list: "Add twenty more lines to the index." It would raise a count and help nobody find anything.

**A cause and its fix in step 7** (why the row fell short, then a change that removes it)

- Cause: "A push adds the same speed to every body, because the push code never reads the body's weight." Fix: the push divides its force by the body's weight. Removes the cause: a body of any weight now moves by its weight.
- Cause: "Notes are missing from the index because the index is written by hand and nothing says when to update it." Fix: the vault's rule for adding a note now ends with adding its index line, and the missing lines are added. Removes the cause: the index stays whole as notes are added.
- Hides the cause: "The guard and the scout are given different push distances by name." Those two now behave, and every other body is as wrong as before.
- Hides the cause: "Pushes are capped at two metres." Nothing passes through a wall any more, and a push still ignores weight. The project was given a limit where it lacked an ability.

## 15. Change record

Saved in the run's folder as `Changes, batch <n> attempt <n>.md`, and filled in as each fix is made. Graders never see it. After the re-grade it is the source for the project's own change log and for the report's change log.

```markdown
# Changes, batch <theme>, attempt <n>, <date>

Undo copies: <the folder in the run's folder that holds every file as it was before this attempt>.

| Fix | What changed | Where (file, or place in the connected tool) | How to undo |
|---|---|---|---|
| <the fix's name in the fix plan> | <what is different now, in plain words> | <file and section> | <copy which file back, or which setting to which value> |

Changes made that no fix named: <"None", or each one and why. A change the owner did not approve is undone and offered to them instead.>
Copied into the project's change log and notes on: <date, after the re-grade of the other rows was saved>.
```

## 16. Fix check brief

One per attempt (step 7), for a fresh helper that neither made the fix nor grades. Give the helper this and nothing else.

```markdown
You are checking one change made to a project. Someone else made it. Change nothing on disk: the graders have to find the project as you did. Do not use the web: the answer rests on the project.

What a grader found wrong, in their words: <the grader's evidence for the row, as the grader gave it>.
The cause written down for the fix: <why the project was that way>.
The change: <each file and place that changed, and what is different; or where the copies from before and after are kept>.
Where the project is: <folder, and any connected tool and how to open it>.
Tools: read and search the project's files, and run the project or the connected tool to try things.
Do not open: <the run's folder apart from the before-copies named above; the rubric; any file whose name starts with "Grade" or "Fix plan">. You are not told what level is hoped for, and should not look for it.

Goal: say whether the change removes the cause, or only hides what the grader found.

Look for these signs of a bandaid:
- words added to a note or a comment that describe the thing as fixed, with nothing else changed;
- a special case for the one example the grader tried, when other examples would still go wrong;
- a check, a test or a warning that was switched off, loosened or deleted;
- an error that is now caught and ignored;
- a limit, cap or block added so that the fault cannot show, while the project still cannot do the thing that was wanted;
- a measuring tool, a test or a check that was itself changed, so that it reads better with the project no different.

Then try the thing the grader tried, and one other example of the same kind that they did not try.

How much to do: stop when you can answer, or after about ten file reads, searches or tries. If a file or tool you need cannot be opened, say which, and answer "cannot tell".

Your reply to me, in this order:
1. One of: "removes the cause", "hides it", "cannot tell".
2. What you looked at or tried, and what you saw, in at most three sentences.
3. For "hides it" or "cannot tell": what would have to be different for you to answer "removes the cause".
```

## 17. Review brief

After three misses on one row, and again after every third (step 7). For a fresh helper that made none of the fixes. Give the helper this and nothing else.

```markdown
A row of a rubric has been aimed at by <n> fixes and has not reached its level. You made none of them. Change nothing on disk.

The row: <its number, its check and its level descriptions, copied from the rubric>.
The level aimed at: <level>. Where it stands: <level>.
The owner's goals, in their words, ranked: <from the understanding summary>.
Each attempt, in order: <for each: the cause written down, the change made, the fix checker's answer, and the graders' evidence afterwards>.
Where the project is: <folder, and any connected tool and how to open it>.
Tools: read and search the project's files, and run the project or the connected tool to try things. Do not use the web: the answers rest on the project and on what is written above.
Do not open: <the run's folder; any file whose name starts with "Grade" or "Fix plan">. What you need from them is copied above, and the rest would tell you what someone else hopes for.

Answer four things, each with what you looked at:
1. Is the written cause wrong, or is there an underlying cause behind it? If so, say what you think the cause is.
2. Does any attempt show a sign of a bandaid: words added only to read as fixed, a special case for the one example tried, a check or warning switched off or loosened, an error caught and ignored, a limit added so the fault cannot show?
3. Can this row reach the level aimed at without changing one of the owner's goals? If not, say which goal stands in the way.
4. Does the row's check, and any measuring tool it names, still show the quality the row is about? Say so if the project could be better in the way the owner wanted and the check would not show it. Run each tool twice on a copy of the unchanged project and say whether the two readings agree; if they do not, say so plainly, because a reading that moves by itself cannot show whether a fix worked.

How much to do: stop when you can answer all four, or after about twenty file reads, searches or tries. If a file or tool you need cannot be opened, say which, answer what you can, and write "cannot tell" for the rest. Do not guess.

Your reply to me: the four answers in that order, each in at most three sentences, then one line on what the next attempt should do differently.
```

## 18. Tool builder brief

One per measuring tool (step 5), for a fresh helper. Give the helper this and nothing else.

```markdown
You are building a measuring tool for a project. Other people will use it; you will not.

The quality to make visible: <the principle and what good looks like, from the research note>.
Why it cannot be seen by looking: <the note's "Seen directly?" line>.
How the sources say it is observed: <the note's "How it is observed" line with its link, or "no source found">.
Where the project is: <folder, and any connected tool and how to open it>.
Where the tool goes: <the full path of the `All Seeing Eye tools` folder, or the container of that name in the connected tool>.

Goal: build the simplest thing that turns this quality into a reading a person can take the same way every time: a number, a count, a yes or no, or a recording that can be looked at.

Rules:
- Put everything you make in the place named above and nowhere else. Add only: do not change, move or delete anything already in the project. If the tool cannot work without changing something that is there, stop and say so.
- The tool watches and reports. The project must behave the same when the tool is not being run.
- It must give the same reading twice on the unchanged project. Run it twice and report both readings.
- You are not told what level the project should get, and should not look for it. The tool has to work as well on a poor project as on a good one.

Tools: read and search the project's files, write in the place named above, and run the project or the connected tool. Use the web only to read the source linked above.
Do not open: <the run's folder; the rubric; any file whose name starts with "Grade" or "Fix plan">. They would tell you what level the project is hoped to get, and a tool built towards that reads well and shows nothing.

How much to do: stop when the tool has run twice with the same reading, or after about thirty reads, edits or runs. If it is not working by then, say what is in the way. If a file or tool you need cannot be opened, say which, and stop.

Your reply to me, in this order:
1. What you built, and where each piece is.
2. How to run it and what reading to take, in words a person who does not program could follow.
3. The readings from your two runs.
4. What the tool cannot see, and where its reading could mislead.
5. How to remove it.
```

## 19. Wording-trial brief

Two per theme (step 5), before the rubric is saved. For fresh helpers. Give each this and nothing else.

```markdown
You are trying out the wording of a rubric before it is saved. Nothing is being graded yet. Change nothing on disk. Do not use the web.

The rows to try: <each row of one theme: its check, what good looks like, its four level descriptions, and any measuring tool it names with how to run it>.
Where the project is: <folder, and any connected tool and how to open it>.
Tools: read and search the project's files, and run the project, the connected tool or a named measuring tool.
Do not open: <the run's folder; any file whose name starts with "Grade" or "Fix plan"; the project's change log>.

For each row, start the check and go only far enough to know that it can be done. Do not give a level, and do not say how well the project does: the rubric is not saved yet, and a result seen now could change it.

How much to do: about five reads, searches or tries for each row. If a file or tool you need cannot be opened, say which, and answer "could not be carried out" for that row.

Your reply to me, for each row, in this order:
1. What exactly you would do to carry out the check, step by step.
2. Whether it can be carried out. If not, what is missing or unclear.
3. Any two levels you could not tell apart, and why.
4. Any word in the row that could be read two ways.
```

## 20. Cause-finding brief

One per fault whose cause is not plain from the evidence (step 7, item 2), for a fresh helper. Give the helper this and nothing else.

```markdown
Part of a project does not work as it should, and nobody yet knows why. Find the cause. Change nothing on disk except in the scratch folder named below.

What was seen: <the grader's evidence for the row, or the fault as it appeared>.
Readings so far: <the readings of the step-5 measuring tool for this row, if there is one, or "none">.
Where the project is: <folder, and any connected tool and how to open it>.
Where you may write: <a scratch folder outside the project, for copies and experiments; never the project itself>.
Tools: read and search the project's files, run the project or the connected tool on copies in the scratch folder, and read on the web the official documentation, source code or original papers that own the behaviour. Do not base a claim on blog posts, forums or AI-written pages.
Do not open: <the run's folder; the rubric; any file whose name starts with "Grade" or "Fix plan">. They would tell you what result someone hopes for, and a cause found to fit it is not a cause.

Goal: say why it happens.
1. Reproduce it on a copy.
2. Read the code, and the documentation that owns the behaviour.
3. If that does not explain it, look in primary sources.
An experiment to find the cause is fine, including a small tool, built in the scratch folder, that records and counts the fault when it cannot be seen by looking. Do not offer a change as the answer unless you can say why it would work.

How much to do: stop when you can state a cause and show that it explains what was seen (on a copy, take the cause away and the fault goes, put it back and the fault returns), or after about thirty reads, searches or runs. If a file or tool you need cannot be opened, say which. If you cannot find the cause, say so and say what you ruled out; do not guess.

Your reply to me, in this order:
1. The cause, in one or two plain sentences.
2. How you know: what you ran and what you saw, and the sources, each with its link and a short quote.
3. What else could be behind it, and how you ruled that out.
4. Whether the cause has an underlying cause behind it, and what that would be.
5. Anything you could not confirm.
```
