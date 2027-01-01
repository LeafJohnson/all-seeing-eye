# All Seeing Eye: the always-on guard

The All Seeing Eye skill never changes a project before its owner has seen the grade and said yes. A guard enforces that: it refuses a file edit inside a project that a run has registered and the owner has not yet approved.

By itself the skill can only switch the guard on when the skill is started, and Claude Code switches it off again when a chat is closed and reopened. This small plugin holds the same guard, so it is on in every chat from the first message. It also carries three things every chat gets, each with its own switch: the bandaid checks, the topic trackers and the beeps.

It needs the skill installed in your personal skills folder (`~/.claude/skills/all-seeing-eye`) and Node.js. With no run registered the guard does nothing.

## The bandaid checks

The plugin does more than the guard, and none of it is limited to All Seeing Eye runs: installing it changes how every chat on the computer behaves.

**A rule at the start of every chat.** When any chat starts, resumes, is cleared or is shortened, one standing rule is added to it (it is in `standing-rule.js`). In short: when something does not work, find out why before changing anything. Reproduce the fault, read the code and the documentation that own the behaviour, and research what still cannot be explained against primary sources, with a fresh helper when it is more than a quick look. Write the cause down, then fix that, never the symptom. A change that only hides a fault is not a fix: words added to read as fixed, a special case for the one example that failed, a check or warning switched off, an error caught and ignored, or a limit added so the fault cannot show. Prefer giving the project the ability it lacks. If the source cannot be fixed in the task, say so plainly and say what is left, instead of hiding it.

**A check after every edit.** After an Edit, MultiEdit, Write or NotebookEdit, `bandaid-scan.js` writes down what the edit changed and looks at the lines it added. The two strong signs of a bandaid, an error caught and ignored and a check or test switched off, are told to the chat at once and shown to you. Weaker signs, such as the word "workaround", go only to the independent review, which judges them with everything else, because a script sees words and not intent. Notes (`.md`, `.txt`) are written down for the review but not scanned.

**An independent review at the end of a turn.** When a chat finishes a turn in which it edited anything, Claude Code itself starts a reviewer (an "agent hook", set out in `reviewer-hook.json`). The chat does not start it and cannot skip it. The reviewer has not seen the conversation: it reads what you asked, what each edit changed, and what the chat told you at the end, and judges whether each fix removes the cause of the fault or only hides it, including a special case made for one example or a fix aimed at the wrong cause. If it finds a bandaid, or cannot tell, the chat is stopped and told to fix the source or to say plainly that it could not. It looks once, and once more at the chat's follow-up, and no more. **This uses extra usage** each time a turn with edits ends, and adds a short wait at the end of such turns. Claude Code calls agent hooks experimental.

**The switch.** Type one of these in any chat:

- `/all-seeing-eye-guard:bandaid disable` turns off all three checks, and `/all-seeing-eye-guard:bandaid enable` turns them back on.
- `/all-seeing-eye-guard:bandaid disable review` turns off only the review, and `... enable review` turns it back on.
- `/all-seeing-eye-guard:bandaid status` says which are on.

The command is caught by `turn-start.js` the moment you send it, before any chat sees it, and answered on screen. A chat cannot send a message as you, so only your own typing flips it. Turning the review off also takes the reviewer out of `hooks/hooks.json`, so it costs nothing from your next new chat.

**What a chat cannot do.** `protect.js` refuses a chat's own attempts to write the switch files, run the switch with enable or disable, change the plugin's hooks, turn every hook off in a settings file, or remove the plugin, and tells it to ask you instead. It reads a command or a file path as written, so it stops an honest mistake or a casual switch-off; a chat set on getting round it could still hide what a command does. Only an administrator's managed settings can truly lock hooks, and a plugin cannot set those.

**What this does not do.** The reviewer is a model and can be wrong either way. It judges the edits of a turn, not the whole project. The guard that protects a project before an owner's yes is separate and unchanged.

## Topic trackers

So you can ask any chat "where are we at on the reach?", or just "where are we at?", and get a short answer that is current, the plugin has every chat keep a **topic tracker** for each topic of the project it works on. It is on from the start.

**Where they are.** A folder named `Topic Trackers`, inside the project's notes vault (any Obsidian vault the project has: in its records folder if it has one, otherwise at its top), or, if it has none, in the folder where the project already keeps its notes, or in the project's own folder if it has neither. Inside it, one folder per area (such as `Physics body`) holds one note per topic (such as `Reach and catch.md`), never deeper than that, and one index, `Where we're at.md`, has a line per topic: its stage, a one-line status and the date.

**What a tracker holds.** "Now", at the top, rewritten whenever work on the topic stops: the date and a stage (figuring out, building, working or parked), what works now (only what was checked), what is broken or at risk, what is next, what is waiting on you, and what it connects to. Then "What you've asked for": your requests on the topic in your words, and what they add up to. Then a "Log": one dated line each time work is done, never rewritten.

**How it stays current.** When a chat starts, `topics.js` gives it the rule and lists the trackers in its folder. If a project changed after its trackers were last updated (a turn that was cut short leaves that), it names the files, so the chat can catch up. After each edit it notes which files changed. At the end of a turn that changed files but no tracker, it stops the chat once and reminds it to update the tracker, or to say in one line that the change belongs to no topic. A chat's own scratch files and memory do not count. Changes made through shell commands are not seen at the end of the turn, but the next chat's start catches them.

**The switch.** `/all-seeing-eye-guard:topics disable` turns the trackers off, `enable` turns them back on, and `status` says which. It works like the bandaid switch: only your own typing flips it. The reminders stop at once; a chat that is already open keeps the rule it was given until your next new chat. The trackers already written stay where they are.

**What this does not do.** The reminder sees files, not meaning: a chat can still write a thin tracker. It cannot see work done only inside another program (for example, changes made straight into a game editor), except through files that change.

## Beeps

So you can look away while a chat works, `beep.js` plays one sound when a chat finishes its turn, and a different one when it needs you: a permission to give, a question, a plan to approve, or a long wait for your reply. On Windows these are `tada.wav` and `Windows Notify System Generic.wav` from the Windows Media folder; on a Mac, Glass and Ping; on Linux, the freedesktop "complete" and "message" sounds. The sound plays in its own process, so no chat waits for it.

Only chats you started beep. A chat that another chat started (the Claude app writes "from the session that started this one" in its first message) and a chat's helpers stay quiet, so a batch of background chats does not beep at you. A turn that a check sends back for a moment (a bandaid review or a tracker reminder) may beep a little early, and again when it really ends.

`/all-seeing-eye-guard:beep disable` turns the beeps off, `enable` turns them back on and `status` says which; it takes effect at once, and only your own typing flips it. To drop them for good, delete the three `beep.js` entries from `hooks/hooks.json`.

To keep the guard and drop the rest for good, delete the `PostToolUse`, `UserPromptSubmit`, `SessionStart` and `Stop` blocks, and the `protect.js` entry under `PreToolUse`, from `hooks/hooks.json`. To drop only the topic trackers, delete the three `topics.js` entries.

Remove:

    claude plugin uninstall all-seeing-eye-guard@all-seeing-eye-guard
