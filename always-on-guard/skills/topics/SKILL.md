---
name: topics
description: The owner's switch for the always-on topic trackers. Type "/all-seeing-eye-guard:topics enable", "disable" or "status".
argument-hint: enable | disable | status
disable-model-invocation: true
---

The switch is handled by a hook the moment the owner sends this command, before any chat sees it, so a chat should never read this text. If you are reading it, that hook did not run. Tell the owner that the command did not reach the switch and that the plugin may need "/reload-plugins" or a new chat. Do not change the switch yourself in any other way: it is the owner's decision alone.
