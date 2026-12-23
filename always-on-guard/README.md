# All Seeing Eye: the always-on guard

The All Seeing Eye skill never changes a project before its owner has seen the grade and said yes. A guard enforces that: it refuses a file edit inside a project that a run has registered and the owner has not yet approved.

By itself the skill can only switch the guard on when the skill is started, and Claude Code switches it off again when a chat is closed and reopened. This small plugin holds the same guard, so it is on in every chat from the first message.

It needs the skill installed in your personal skills folder (`~/.claude/skills/all-seeing-eye`) and Node.js. With no run registered it does nothing.

Install, from a terminal:

    claude plugin marketplace add "<your home folder>/.claude/skills/all-seeing-eye/always-on-guard"
    claude plugin install all-seeing-eye-guard@all-seeing-eye-guard

Remove:

    claude plugin uninstall all-seeing-eye-guard@all-seeing-eye-guard
