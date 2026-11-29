# Writing a CyberPath lesson

Use the seven seed lessons under `content/lessons` as the current format. The structure is inspired by The Odin Project's pacing, but all CyberPath explanations and exercises must be original.

1. State why the topic matters and what the learner will be able to do.
2. Introduce ideas in dependency order. Define a new term before using it to explain another term.
3. Give a concrete example with every calculation, command, or decision shown step by step.
4. Include a useful diagram or demonstration where it improves understanding. Give an equivalent text explanation.
5. Add a short prediction or observation, guided practice with a checkable answer, and an independent assignment.
6. End with knowledge-check questions that cover the stated goals.
7. Put selected supporting links and optional bonus resources after the original explanation. State what part to read or watch and why. Check the exact link, accuracy, access, and captions where applicable; record the review date. Required external assignments need a separate original check for understanding.

Do not assume a learner has technical background. Do not copy lesson text, diagrams, premium material, or video transcripts from other sources. Use only trusted repository MDX; student-authored MDX must never be compiled by the app.

Store lesson resource links in `Resource` seed records, not in the MDX body. Use `SUPPORTING_READING`, `BONUS_READING`, or `BONUS_VIDEO` as the current `kind` values. Set `lastReviewedAt` only after checking the exact target. The lesson page hides unreviewed records and shows the reviewed date. Required external assignments need an assessment and server-recorded completion rule before adding a `REQUIRED` kind; a link click is not evidence.
