---
name: agent-instructions
description: How to write and revise the text that steers Claude. Use for CLAUDE.md, skills, agent definitions, system prompts and tool descriptions, or when Claude ignores or over-applies a rule.
user-invocable: true
---

# Agent Instructions

Context is the system prompt, skills, `CLAUDE.md` files, memory and whatever else Claude reads besides the user's prompt. It is used across many requests, so it cannot be as specific as a prompt.

Anthropic found that it had overconstrained Claude Code through its system prompt, `CLAUDE.md` files and skills. It removed over 80% of the system prompt for models like Claude Opus 5 and Claude Fable 5, with no measurable loss on its coding evaluations. Many constraints can be deleted, and the model then uses the surrounding context and its judgement.

Write a `CLAUDE.md` file or a skill for Claude 5 generation models in general, not for one of them: whichever model runs the session reads it, and so do its sub-agents.

Write the sentences by the `writing` skill. An agent copies the style of the instructions it reads into everything it writes, so an odd sentence here spreads.

## Check each instruction

When you write or revise such text for a user, ask these questions of each line.

1. **Is it a hard rule where Claude could judge?** Rewrite it so that it points at the surrounding context, or delete it. Strong guidance that guards against worst cases is wrong for some requests, and newer models handle these decisions well without explicit rules. On comments, Claude Code's system prompt once said:

   > In code: default to writing no comments. Never write multi-paragraph docstrings or multi-line comment blocks — one short line max.

   But a user may have their own preferences, and very complex code may need a longer comment. Now it says:

   > Write code that reads like the surrounding code: match its comment density, naming, and idiom.

   A rule in a highly important area can stay.

2. **Does it clash with other text?** Read what else loads with it, such as `CLAUDE.md` files and skills, so that your line does not pull against them. When Claude is told both "leave documentation as appropriate" and "DO NOT add comments" in one request, it can generally work out what the user wants, but it has to think more carefully first.

3. **Must it load every time?** If not, move it to where it loads when it is needed: a skill that is called selectively, a file that `CLAUDE.md` or a long skill refers to or, in a harness, a tool whose full definition loads only when the agent searches for it. This is progressive disclosure. It is a myth that Claude will not find a practice unless `CLAUDE.md` or `SKILL.md` holds it.

4. **Is it a repeat?** Delete it. Earlier models sometimes needed repeated instructions, or listened more to the end of the context window than to the start, so Claude Code explained its tools twice, in the system prompt and in their descriptions. Those repeats could be deleted.

## What belongs in each part

- **System prompt or agent definition.** The body of an agent definition is that agent's system prompt. It tells Claude what product it operates in and what it is doing. In a harness that the user builds, this is where to spend a lot of time.
- **`CLAUDE.md`.** Keep it lightweight. Describe briefly what the repository is for, and spend most of the tokens on gotchas inside the codebase, such as types that are kept in one file and nowhere else. Leave out the obvious things that Claude knows from the file system or the repository. It is no longer where memory goes: Claude now saves relevant memories by itself.
- **Skill.** A lightweight guide that lets Claude find information when it is needed. It is best when it encodes opinions, knowledge or best practices that are particular to the user, their team or their product.
- **Tool description.** Say here, and not in the system prompt, how to use the tool. Leave out examples of how to use it, because they narrow what the newest models will explore. Make the parameters expressive instead: a status that is an enumeration of pending, in_progress and completed hints at how to use it, and one instruction, to keep one item in_progress, helps define the behaviour that is wanted.
- **Reference.** A spec, a mockup or even a whole codebase that the user points Claude at. Code is generally the better form, because it gives Claude clear, high-fidelity instructions in a language it knows very well: an HTML mockup of a design generally gives better results than a description or a screenshot. A detailed test suite, a function to port, or a rubric that verifier agents check work against can serve as well.

## When Claude ignores or over-applies a rule

An over-applied rule is being followed where it is wrong: rewrite or delete it, as in check 1. When a rule is ignored, do not answer by writing it again. Look first for other text that clashes with it. If the rule is about how to use a tool, see that it sits in the tool description.

## Simplify a whole file

An existing system prompt, skill or `CLAUDE.md` file may need to be simplified, as Anthropic simplified its own: go through it with the checks above. `/doctor`, a command that the user types in Claude Code, helps to do this automatically, so tell the user about it.

For text that one fixed model reads, such as the system prompt of an agent that the user builds or a sub-agent definition that pins its model, `/doctor prompt-audit <path>` audits the text against that model and proposes edits. You can run the same audit by invoking the `claude-api` skill with `prompt-audit <path>`; it changes nothing until asked.
