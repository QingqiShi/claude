# Sources

The sources of the `agent-instructions` skill, for whoever edits it.

- Thariq Shihipar, "The new rules of context engineering for Claude 5 generation models", claude.dev Blog, 24 July 2026. https://claude.dev/blog/the-new-rules-of-context-engineering-for-claude-5-generation-models/. Every claim in `SKILL.md` is this article's, except what is listed below.

How the skill differs from the article in form. The article gives six then-and-now pairs, a remark on clashing messages, and guidance for four parts of the context. The skill turns three of the pairs and the remark into questions that a writer asks of each instruction, each with what to do, and then says what belongs in each part. The memory pair sits under `CLAUDE.md`, the references pair under "Reference", and the examples pair under "Tool description", which the article does not list as a part. "Is it a repeat?" asks of any line what the article says of tool instructions that the system prompt repeated. The first quotation is the first two sentences of the passage that the article quotes; its third sentence, on planning documents, is left out. The order of the checks is the skill's. A question or an instruction in the skill must trace back to a claim that the article makes.

What is not the article's:

- The action in each check, and "go through it with the checks above", are the skill's wording of what the article's claims ask of a writer. The article does not tell a writer to read the other text that loads; it reports that messages clash. "A rule in a highly important area can stay" states for any rule the exception that the article gives for skills ("except in highly important areas").
- "When Claude ignores or over-applies a rule" applies the article's claims about rules, repeats, clashing messages and tool instructions to these two symptoms. The article does not discuss the symptoms themselves.
- That the body of an agent definition is its system prompt is from the Claude Code documentation on subagents.
- The third paragraph of the opening and the second paragraph of "Simplify a whole file" are the owner's decision: text that several models read holds only what is true for all of them, and text that one fixed model reads is handled with the prompt audit that comes with Claude Code. Its facts are from the Claude Code documentation of `/doctor`, of memory and of subagents, and from the audit guide in the bundled `claude-api` skill, `shared/prompt-audit.md`.

Left out on purpose: the article's closing link to Anthropic's Fable field guide, which is about how a person works with the model, not about text that steers it.

The sources decide what a sentence in the skill means. Where the skill and its source differ, the source is right and the skill has an error.
