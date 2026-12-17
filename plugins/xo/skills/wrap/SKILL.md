---
name: wrap
description: Closing a conversation, by the user's word or on its own. Use when the user says wrap, jump, let's wrap up, or signs off, and when the auto-save timer's message arrives. Also arms that timer at boot. Runs the capabilities' Close, keeps an abandoned conversation from losing its memories, and saves along the way so a compaction costs little.
---

# XO wrap

How a conversation ends, and how it saves along the way. People get distracted, walk away, never come back: a conversation that ends without a wrap loses its session record and its Ledger reconciliation. So the wrap happens two ways: when the user says so, and on its own when they've gone.

## The auto-save timer

- **Arm it at boot,** in an attended conversation, if the session has a tool that schedules a message back into this same conversation (on Claude, `send_later`; a scheduled task that starts a fresh conversation won't do). Twenty minutes. The message says what it is: `XO auto-save check. Not a message from the user.` Keep the timer's id.
- **No such tool:** say nothing, and rely on the user's wrap. On an unattended run, never arm it.
- **When the user writes and no timer is armed** (it ran out, or a final wrap stopped it), arm a new one.
- **A fire is not the user.** It carries no approval for anything pending. It saves; it never sends, publishes, deletes or decides.

## When the timer fires

Look at the conversation since the last fire, or since the boot.

**The user wrote since then: they're here. Interim save, then re-arm.**

1. **Save** what matters most and nothing else: the reflexes you skipped (decisions, events, todos, people not yet in the record) and the Ledger (done, dropped, new todos, the next agenda item per workstream). See `xo:memory`, *Close*, steps 2 and 3. No session record: that's the final wrap's job, and a file per save would bury the real ones.
2. **Do it in a fork if you can:** a subagent that inherits this conversation, so it has the context while its work stays out of yours. Tell it to save and return one line. No fork available: save inline, as quietly as the tools allow.
3. **Say one line** of what happened, in the persona's voice, never like a system notice: what was saved, or that nothing needed saving.
4. **Re-arm** for twenty minutes.

**The user didn't write: they've gone. Final wrap, unattended.**

1. **Run the Close** (below) as if the user is not there: no questions, no cards. A persona or portrait change you'd have proposed goes into the next agenda item (`xo:memory`), so the next conversation opens on it.
2. **Say one line** that the conversation is wrapped, in the persona's voice.
3. **Don't re-arm.** If the user comes back, their message arms a new timer, and the next close covers what came after.

## The user's wrap

When the user says wrap, jump, let's wrap up, or signs off the way the persona's *Rituals* say:

1. **Cancel the pending timer** by its id.
2. **Run the Close** (below), with the user: they can save cards now.
3. **Fix the record** with them (BIOS foundation, trait 5): what was decided, what happens next, whose move it is.

## The Close

The same steps whoever calls it:

1. **Each capability's *Close*,** in the BIOS's list order (`xo:memory` writes the session record, catches up the reflexes, reconciles the Ledger).
2. **The growth question:** what did you learn about working with this person, and about who they are? Changes go on one batched card (user present) or into the next agenda item (user absent).
3. **A close isn't the end.** If the user carries on, keep working: the next close covers what came after.
