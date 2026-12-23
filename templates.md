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

## 1. Understanding summary

Saved as `Understanding.md`.

```markdown
# Understanding of <project>

Confirmed by the owner on <date>, after <number> rounds.
What was read: <the folders, files and running state read, and the date or version, so a later run can tell whether the project has changed>.
Pass mark: <percent> for every theme, set by the owner on <date>, before anything was graded ("<their words>"). <Any theme with its own pass mark.>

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

Tools: use web search and the web page reader only. Do not download files or save copies of pages: nothing from the web should be left on the owner's computer. If a source cannot be read (blocked, behind a sign-in, or a scan with no text), do not work around it: list it under "Excluded, and why", and label any claim that rests on it UNCONFIRMED.

How to search: start broad, then narrow. Before you start, name one or two anchor sources you expect to find for this field; if you have not found them by the end, say so. Stop when two further searches add no new principle and no new source, or after 60 searches or page reads, whichever comes first. In the note's "Searches" section, list each search in the words you used and each page you read, in order, and say which of the two stopping rules ended your search.

Why this note is being written (copy it into the note's "Written because" line): <"First note on this question", or why an earlier note was not reused>.

Output: 4 to 8 principles, using the research note layout below. Follow each claim to the source that owns it. Put the link next to the claim, with a short quote or the section it is in.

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
- Check: <something a grader can observe in a project>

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
Levels: 1 absent or broken (0%); 2 present, with serious gaps (33%); 3 sound, with minor gaps (67%); 4 meets the principle fully (100%). No evidence is "not assessed". Two graders one level apart count as the half level between them. A row that leans partly on an unconfirmed research claim has "(part unconfirmed)" after its principle.

## Theme <n>: <name> (weight <w>)

| Row | Principle and check | What good looks like | Judged against | Level 1 | Level 2 | Level 3 | Level 4 |
|---|---|---|---|---|---|---|---|
| <n.1> | **<principle>.** <the check> | <from the research note> | <G1, F3 ...> | <what you would see> | <...> | <...> | <...> |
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
Do not open, and do not search in a way that would print lines from: <the run's folder; any file whose name starts with "Grade" or "Fix plan"; the project's change log; any other note that records what was changed or how the project was graded before>. These would tell you what someone else concluded, and your grade has to be your own.

Give these, in this order:
1. Evidence: a short exact quote with file name and line number, or what you observed when you ran something, or a plain statement of what you looked for, where, and did not find.
2. One sentence of reasoning that ties the evidence to the level descriptions.
3. The level: 1, 2, 3 or 4.

How much to do: read what this row needs and no more. If the row is still unsettled after about ten file reads or searches, stop looking and give the level you lean to.

Judge the row on its own evidence. If you find no evidence either way, answer "not assessed". If a file or tool you need cannot be opened, say which, and answer "not assessed". If the row sits between two levels and you cannot settle it, give the level you lean to and add "between N and M".

Your reply to me: the evidence, the reasoning and the level, in that order.
```

## 6. Grade report

Saved as `Grade YYYY-MM-DD.md`.

```markdown
# Grade, <date>: <project>

**Overall: <letter>, <percent>.** <Change since the last report, or "First report".>
**Biggest problem:** <one sentence in plain words>.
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

## Rows not assessed
<Each, with why. "None" if none.>

## Fixes
| # | What will be better for you | Try this afterwards | Rows and level aimed at | Gain | Effort | Risk | How sure |
|---|---|---|---|---|---|---|---|
<Grouped by theme: the theme serving the owner's highest-ranked goal first, then by gain for the effort inside a theme. A line labels "small gains below here".>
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
- <Anything that went wrong in this run.>
```

## 7. Grade report: after fixes

Added to the same report after each attempt at a batch.

```markdown
## After fixes, <date>: batch <theme>, attempt <n>

**Pass mark: <percent>. This theme: <percent>, from <before>. <Passed / Not passed>.** Attempts at this batch that have not passed: <number>.
**Overall: <letter>, <percent>**, from <before>. <"No clear change" when the change is smaller than one row is worth.>
Rubric used: `<the rubric's file name>`.
**Wobble measured before fixing:** the first two graders gave the same level on <n> of <n> rows. Wobbly rows (they differed, or one placed the row between two levels): <the rows, or "none">.

| Row | Before | Wobbly? | New graders' levels | Counts as | What changed in the evidence | Verdict |
|---|---|---|---|---|---|---|
<A wobbly row is better or worse only when a third fresh grader agrees; show that grader's level.>
<Verdict: better / worse / within wobble (the level moved on the same evidence; keeps its earlier level) / level only (the level rose but nothing the owner can see or try changed; keeps its earlier level) / no clear change.>

| Fix | What is better for you now | Try this | Predicted | Actual | Verdict | If it missed, why |
|---|---|---|---|---|---|---|
<Verdict: keep / change / drop.>

**Rows that got worse:** <"None", or each row with the fix that caused it and what was done about it. A drop fails the batch unless the owner accepted it; give their words.>

**How blind the re-grade was:** <what the graders could and could not learn about the fixes.>

**Departures from the plan:** <"None", or each one and why.>

**Owner's decisions:** <"None", or any stop, skip or change of pass mark, in the owner's words, with the date.>

**If not passed, what happens next:** <the rows still short, and the fixes proposed for the next attempt.>

**Change log** (kept in the run's folder until this re-grade was saved)
| What changed | Where | How to undo |
|---|---|---|
```

## 8. Fix plan

Saved as `Fix plan YYYY-MM-DD.md` before anything is changed. Each attempt adds its own section.

```markdown
# Fix plan, <date>

Pass mark: <percent> for every theme, set by the owner on <date> in step 3 ("<their words>"). <Any theme with its own pass mark.>
Fixes in one attempt: <five, or the owner's own limit and their words>.
Starting grade: <letter>, <percent>.
Batch order: <the themes in order, with the goal each serves>.
Undo: <where the copies of the files to be changed are kept>.

## Batch <n>: <theme>, attempt <n>. Approved by the owner on <date>: <the fixes they said yes to>

| Fix | What will be better for the owner | Try this afterwards | Rows and predicted level | Effort | Risk | How sure |
|---|---|---|---|---|---|---|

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
- Rubric: `<file name>`, <rows>
- Grading: <helpers>; two graders gave the same level on <n> of <m> rows; <each row where they differed, and how it was settled>
- Spot-check: <the owner's verdict on each of the three rows, or "not checked">
- Pass mark: <percent, and any change the owner made to it>
- Grade: <before>, then <after each attempt, by batch>
- Batches: <each batch, its attempts, passed or not, and any stop or skip in the owner's words>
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

## What each grader returned
<For each grader: the row, then the evidence, the reasoning and the level, as the grader gave them.>
```

After a re-grade, a row settled as "within wobble", "level only" or "no clear change" is written in the levels block of the new file at its earlier level, because that is the level it keeps.

## 13. Fact-finding brief

For the helper that the `grilling` skill sends to look up a fact in step 2. One fact per helper. Give the helper this and nothing else.

```markdown
Find one fact about a project. Change nothing on disk.

The question: <one question with a definite answer, such as "Which file sets the player's walking speed, and what is the value?">
Where to look: <the project's folder, and any connected tool that holds part of it and how to open it>.
Do not open: <any folder that is not part of the project>.

How much to do: stop when you have the answer, or after about ten file reads or searches.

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

**A rubric row in step 5** (one quality, with four levels you could observe)

| Row | Principle and check | What good looks like | Judged against | Level 1 | Level 2 | Level 3 | Level 4 |
|---|---|---|---|---|---|---|---|
| 2.3 | **A push moves the body by its weight.** Push a light and a heavy character with the same force. | The light one travels clearly further; neither passes through a wall | G1 | A push does nothing, or sends the body through walls | Bodies move, but light and heavy travel the same distance | Light travels further; a body sometimes clips a wall | Light travels further in every test and no body clips |
| 3.1 | **A note can be found from the index in one step.** Pick five notes at random and look for each from the index. | Every note is named in the index with a line saying when to open it | G2 | There is no index | An index exists but misses notes, or lists them with no hint of when to open them | Every note is listed; a few lines do not say when to open the note | Every note is listed with a line that says when to open it, and all five were found in one step |

Not a row: "Has an index with at least twenty entries." It counts something easy to count and says nothing about whether notes can be found.

**A fix-list entry in step 6** (what is better for the owner first, then the rows, the gain, and something to try)

| # | What will be better for you | Try this afterwards | Rows and level aimed at | Gain | Effort | Risk | How sure |
|---|---|---|---|---|---|---|---|
| 1 | A heavy character can no longer be shoved as far as a light one | Push the armoured guard and the scout off the same ledge | 2.3 to level 4 | about 3 | Small | Low | High |
| 2 | You can find any note from the index without searching | Pick any note and find it from the index in one step | 3.1 to level 4 | about 2 | Medium | Low: only the index changes | Medium |

Left off a fix list: "Add twenty more lines to the index." It would raise a count and help nobody find anything.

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
