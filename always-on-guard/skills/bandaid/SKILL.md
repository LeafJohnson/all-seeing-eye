---
name: bandaid
description: The owner's switch for the always-on bandaid checks. Type "/all-seeing-eye-guard:bandaid enable", "disable" or "status"; add "review" after enable or disable to change only the independent review.
argument-hint: enable | disable | status   (add "review" to change only the independent review)
disable-model-invocation: true
---

The switch is handled by a hook the moment the owner sends this command, before any chat sees it, so a chat should never read this text. If you are reading it, that hook did not run. Tell the owner that the command did not reach the switch and that the plugin may need "/reload-plugins" or a new chat. Do not change the switch yourself in any other way: switching off a check is the owner's decision alone.
