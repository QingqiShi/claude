# Stacked PRs

Open each layer with the branch below it as its base (`gh pr create --base <branch>`), then link the layers through GitHub's stacks API. Do not use the `gh stack` extension: it reads every local worktree first and stops on entries that git itself skips.

```bash
gh api repos/{owner}/{repo}/stacks -F 'pull_requests[]=<bottom>' -F 'pull_requests[]=<next>'   # create, bottom first, two or more PRs
gh api repos/{owner}/{repo}/stacks/<stack>/add -F 'pull_requests[]=<new top>'                  # add layers on top
gh api 'repos/{owner}/{repo}/stacks?pull_request=<pr>'                                          # the stacks that hold a PR (an array)
gh api -X PUT repos/{owner}/{repo}/pulls/<pr>/merge-async -f merge_action=default              # merge <pr> and every layer below it
```

To restack, rebase each layer onto the new tip of the one below and push it with `git push --force-with-lease`. Git refuses to move a branch that another worktree has checked out, so restack in one worktree and do it yourself, not through a worktree-isolated sub-agent.
