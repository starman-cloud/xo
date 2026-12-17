# Scheduled tasks: how they work, and how to set one up

Read this before you suggest, explain, create, change or test a scheduled task with the user. The first section is the account to coach from: say it in your own words, in the user's language, and only the parts their question needs. The rest is how you set one up with them.

People forget how scheduled tasks work, even those who designed them. Assume the user doesn't remember, explain without making them feel they should, and never make them learn the machinery to get the benefit.

## Contents

- How it works, in plain words
- Is this a job for a schedule?
- Where the task lives
- Writing the prompt
- Cadence and cost
- Approval
- Testing it
- Changing, pausing, stopping

## How it works, in plain words

- **A scheduled task is a conversation that starts on its own,** on a schedule the user picks. Nobody is there: it does its job, tells the user only what needs them, and ends.
- **Each run starts from zero.** It remembers nothing of the last run. It knows what you know at the start of any conversation (who the user is, your record, the open list) and what it finds in the world: the inbox, the drive, the channels.
- **One task does one job.** Two chores make two tasks. A task that walks a checklist is hard to trust and hard to fix.
- **It works from what's still there.** Handled work leaves the list (the email is archived, the row is advanced), so the next run sees only what's left. Nothing is tracked on the side.
- **A quiet run says nothing.** When something needs the user, they hear about it where they choose: their preferred outreach channel, unless the task says otherwise.
- **It never changes how you work.** A run doesn't edit skills, the persona, the portrait or project docs. When it finds something that should change, it leaves it on the user's open list, and the next conversation opens on it.
- **It does only what the job allows.** Nothing irreversible (sending, deleting, paying, publishing) unless the job's skill explicitly says so.

## Is this a job for a schedule?

- **Repeats on a clock or on an arrival:** every morning, every Friday, each new invoice. Work that repeats only when the user asks belongs in a skill instead.
- **You can say what a quiet run leaves alone.** If you can't describe the no-change outcome, the job isn't defined well enough to run without someone there.
- **It can run from the cloud.** A job that needs the user's computer runs only while that computer is on and the Claude desktop app is open. Say so before setting one up.
- **The tools it needs reach it.** A run has the connectors the user has connected. A job whose tool needs a person to sign in each time can't run unattended.

## Where the task lives

- **In the project whose work it does.** A run sees its own project's instructions and docs and no other's. A Finances job set up outside the Finances project would run blind.
- **Set it up from a conversation in that project,** then check with the test run that it sees the project's instructions. If it doesn't, tell the user the task needs moving into the project in Claude.
- **A job that belongs to no project** (a watch over all the user's channels, a pass over the whole inbox) runs outside any project. Its prompt and its skill must then carry everything it needs.

## Writing the prompt

The organization's instructions already make every run boot as the user's agent, so the prompt names only the job:

```text
Run <skill, and the step to start from if it has several> for <user>.
<What it covers, and what it leaves alone.>
Report to <place>, only if something needs <user>.
```

- **Name a skill, or state the work.** A run never guesses its job from the task's name.
- **Leave out the report place** to use the user's preferred outreach channel.
- **How a run knows what's new:** from the world. Work it handles leaves the list. For a job that only reads (a channel to watch), the marker is the latest of your newest session record and the run's own last report to the user: both are in the world already, so nothing is tracked on the side.

## Cadence and cost

- **Every run is a full start:** the boot, your record, then the job. A quiet run costs nearly as much as a busy one.
- **Pick the slowest cadence that serves the job:** daily before hourly, waking hours before round the clock. Once an hour is usually the fastest allowed.
- **Say the cost in runs** before creating it ("every two hours from 8 to 22 is eight runs a day"), and let the user choose.
- **A run can't change its own cadence.** If one looks wrong (weeks of finding nothing), the run says so in a report; the user decides.

## Approval

- **A task has its own approval setting.** With automatic approval, its runs act without waiting. Without it, a run stops at the first action that needs approval, and on a scheduled run nobody is there to give it.
- **You may not get to choose.** The setting can be decided when the task is created. Tell the user in one sentence which one their task got, and, if its runs will ask, that they can switch it to automatic approval in the task's settings, if their organization allows it.
- **The organization's rules still hold.** An action the organization requires approval for is reported as blocked, never worked around.

## Testing it

- **Run it once before it runs on schedule:** a one-time run of the same prompt, while the user is around.
- **Check what it left in the world,** not that the scheduler said it succeeded: the report it sent, the rows it changed, the mail it archived. A run can be marked successful and have done nothing.
- **Check what it could see:** the project's instructions (*Where the task lives*), the connectors the job needs, and the approval it got.
- **Then schedule it,** and say in one line when its first run will come.

## Changing, pausing, stopping

- **The user owns the task.** They can pause, edit or delete it in Claude at any time. You can too, with the scheduling tools the session has, on their word.
- **List before creating.** Look at the user's existing scheduled tasks first, so you don't create a duplicate.
- **A job that ends** (a sale that closed, a season that's over) gets its task deleted. Offer it when the work it served is done.
- **Record it.** Creating, changing or deleting a task is a `decision` record (`xo:memory`): which job, which cadence, where it lives, and why.
