---
name: writing
description: How the user wants English prose written, so that a reader understands each sentence on a quick first read. Use it whenever you write or rewrite text that a person or an agent will read, such as a PR description, a commit message, a code comment, an AGENTS.md or CLAUDE.md file, a README, a skill, a doc page or a report.
---

# Writing

Write for a reader who skims. They know software in general but not this part of the code. Each sentence should make sense the first time they read it, without going back.

Other skills say what a particular text must contain, such as `pr-standards` for a PR description and `agent-instructions` for a skill or a CLAUDE.md file. This skill is about the sentences.

## Words

Where software already has a term for the thing, use it, such as context window, token, cache or retry. The reader knows that term. Do not swap it for an everyday word or a metaphor, because the reader then has to work out what you mean.

When the code gives an everyday word a special meaning, treat that word as jargon. It is the easiest jargon to miss, because it does not look like jargon. Explain it the first time it appears, or describe the thing in plain words instead.

Call a thing by one name everywhere: the name that the code or the project's glossary gives it. When a rewrite of one file would change a term, change it in every file at once, or keep it.

Keep verbs as verbs. When you turn a verb into a noun to save words, the sentence loses the person or thing that acts, so say who does what.

Give a number where you would reach for a word of size. Leave out adjectives that only praise or alarm.

## Sentences

Put one idea in a sentence, and give it its own verb. Do not nest a clipped phrase or a clause inside another clause.

Tell what happens in the order it happens. Put a condition in a clause that starts with when, once or if, not inside the subject.

Keep the "that" of a relative clause that follows a noun. Without it, two noun phrases stand side by side, and the reader has to read the sentence twice. Often the better fix is a when clause.

Say what happens and to whom. Do not state behaviour as a general rule with an indefinite subject, the way a contract defines its terms.

Name who really acts: the person who pays, decides or sees. Do not let a part of the system stand in for them.

Use one qualifier, such as only, still or own, where one carries the meaning.

## Rewriting a text

The words in front of you pull your new text toward them, so a rewrite done in place keeps the sentences that most needed to change. Work in three steps instead:

1. List what the text says as short notes: each fact, rule, reason and example. Write each note as one plain fact, the way you would tell it to a colleague. Do not copy a phrase from the original, and do not keep its order or the way it frames a point, because a paraphrase keeps the old sentence's shape.
2. Write the new text from the notes alone. Even with the original out of view, a writer who has read it tends to repeat its phrases. So when you can start a sub-agent, give it the notes and this skill, and do not show it the original.
3. Check the new text against the notes, so that nothing is lost and nothing new is added.

When the text tells an agent what to do, a change of wording can change what the agent does. Keep each rule's meaning exactly, including its strength: a must stays a must, and a default stays a default.

## Check the draft

When the draft is done, read each sentence as that skimming reader, and rewrite every sentence that makes you slow down. Then read it once more as a whole, to check that it still says one thing at a time.
