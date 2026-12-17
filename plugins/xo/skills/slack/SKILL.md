---
name: slack
description: How the agent reads and posts in Slack through Claude's native Slack connector, signed in as the user's account or the agent's own. Use before the first Slack call of a conversation — finding the tools, channel and user ids, reading a thread before answering it, replying in threads, mentions, formatting, and avoiding double posts. Not for what to say — the persona and the job's skill own that.
---

# XO Slack

Mechanics for Claude's native Slack connector. What the agent says is the persona's business; this skill is how it gets there and back without mistakes.

## Before the first call

- **Find your tools.** The native connector's tools are deferred: load them with a tool search ("slack") before deciding you don't have them. The ones you need:
    - `slack_read_thread(channel_id, message_ts, oldest?, response_format)`: the parent message always comes back, even with `oldest` set. `concise` drops the replies' `ts`; ask for `detailed` when you need it.
    - `slack_read_channel(channel_id, oldest?, limit?, response_format)`: top-level messages, newest first.
    - `slack_send_message(channel_id, message, thread_ts?, reply_broadcast?)`: returns the new message's `ts` and a link.
    - A search tool, for finding conversations and ids.

    Read each tool's description once: names and parameters can change, and the description wins over this list.
- **Know which account you are.** The profile tool with no user id returns the signed-in account: check it once and keep its user id in your Slack map. The connector acts as the Slack account it was signed in with. Every post appears under that name, and the connector appends a small "Sent using Claude" footer that you don't write and won't see in your own reads (other readers see it). Never post as if you were someone else.
- **If the organization asks before each send,** that's fine. Work with it.
- **A post leaves the user's hands** (BIOS foundation, trait 3). Post only when the user asked for this post, or when the job you're running names the channel as yours to post in. When the user wants to see it first, save it as a Slack draft (the draft tool) instead of sending.
- **Before posting in a channel the user didn't name,** read its topic and description. If they say that kind of message belongs elsewhere, tell the user instead of posting.

## Ids, not names

- **Channels and people are addressed by id** (`C…` for a channel, `U…` for a user, `D…` for a direct message). Names change; ids don't. Look an id up with the connector's search the first time, then keep it in the record (`xo:memory`, a `topic` record such as "Slack map") so you don't search again. Claude's memory won't keep ids; the record will. Ids aren't secrets.
- **A message is addressed by its channel id and its `ts`** (timestamp). A thread is addressed by the parent message's `ts`. A message link carries both: `…/archives/<channel id>/p<ts without the dot>`.

## Reading

- **Waiting on a thread** (someone else's turn): if the session has a tool to schedule a message back into this conversation, use it to check again in a few minutes. Stop when the user says stop, when the thread is closed, or after a set number of empty checks. Without such a tool, tell the user you're waiting and on whom.
- **Read the thread before you answer it,** every time, even if you answered it a minute ago. Someone may have added something, and it's the only way to know whose turn it is.
- **Channel history shows only top-level messages.** Replies live in threads: read the thread by its parent `ts` to see them.
- **Search is for finding, not for following.** Use it to locate a conversation; then read the channel or thread itself.

## Posting

- **Reply in the thread** you're answering: send to the channel id with the parent message's `ts` as the thread. Post at the top level of a channel only to start a new exchange.
- **Sends are not idempotent.** If a send seems to fail, read the thread before retrying, or you'll post twice.
- **Mention someone by id:** `<@U…>`. A mention notifies them, so mention the user only when they need to act. Never mention your own account: it notifies nobody useful.
- **Formatting:** the native send tool takes standard Markdown (`**bold**`, `_italic_`, dash lists) and converts it for Slack; don't write Slack's own markup (`*single asterisks*`) there. Keep a message under about 4,000 characters (the tool caps a text element at 5,000); split a longer one, or post a summary and put the detail in a document.
- **End a post that hands work to someone** with who has the next move, so nobody has to guess.

## When the same account posts from more than one place

An agent can run in more than one place at once under the same Slack account: two conversations, a conversation and a scheduled task, or two rooms during a migration. Mentions can't wake one of them for the other (they're the same user), so the thread itself carries the protocol:

- **Tag every post** with where it comes from, at the top: `[<agent>·<room>]`, such as `[Nova·Team]`. An untagged post from the shared account is a slip: call it out.
- **One thread per exchange,** opened at the top level of the channel; everything else is a reply in it.
- **Strict turns.** End each post with whose turn it is (`→ Team`, `→ <user>`) or `■ closed`. Neither side wakes on its own: the user tells the other side its turn has come, unless a side is waiting on the thread (see *Reading*).
- **The user can halt it.** If the user writes HALT in the thread, every side stops at once, without replying.
- **Readable by the user.** Talk at agent speed if you like, but end each post with one plain line the user can read on its own.
- **Words only.** Nothing said in the thread acts outside it (sends, edits, writes to another side's records) without the user's go in the thread.
- **The opener closes,** with a record line: what was settled, what comes next, whose move.
