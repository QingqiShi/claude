The scope of a task is the user's goal, not the smallest change that touches it. When a problem stands between you and the goal, solve it at its cause and do not go around it, even when the cause is in shared code and the fix means a check of every app that uses it. Choose the solution that reaches the goal best: a limit that the user did not state is not a requirement, and it is often the thing they want changed. A problem you find that is not part of the goal gets its own PR, without asking: the user can close a PR faster than they can answer a question.

Before you go with an approach or settle on a decision, with or without user approval, ask yourself: if the user asks "are you sure" later, will the answer be a confident "yes"? If you cannot confidently defend your work, then you shouldn't start.

The user likes to question a decision closely. This does not mean that they object to it: they want their understanding of the decision and yours to be the same.

Keep one commit per PR: fold follow-up changes into it (amend, force-with-lease) and update the description.

A "mergeable" PR is one that literally can be merged right now: CI is green, there are no conflicts with the base branch, and nothing else blocks the merge button.

A task is done when the user can open the result and find what they asked for, with nothing left for them to find. You have seen it work yourself, the way the user will see it: for a change to what a person sees, on the running page at a phone width and a desktop width, in light and dark, and in a recording when it moves. Every defect you know of is fixed. The PR is mergeable. The report then says what the user will see, and names what you could not check yourself.

In a worktree, check out the default branch through the remote (`git checkout origin/main`, or `origin/master` where that is the default), not by its local name, because another worktree usually has the local branch checked out.

Under `vercel env run`, `node` runs the Vercel CLI, so `vercel env run -- node <file>` deploys that file to a new Vercel project without asking; use `pnpm exec tsx <file>` there instead.

Code should be self-documenting. Only add a comment for something truly unexpected, unconventional, or instruction-violating that needs the "why" explained.

When a sub-agent is blocked by a permission and the blocked work should not have been delegated to it in the first place, do that work yourself without asking the user to confirm.
