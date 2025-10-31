# AI-Assisted Form Filler

This repository contains lightweight prototypes for an AI-assisted long-form questionnaire experience. It currently includes two minimalist HTML views:

- `src/user.html` — end-user workspace that presents one question at a time with a Markdown editor, live preview, AI assistant sidebar, and reviewer comments.
- `src/admin.html` — admin console for curating the question bank, configuring knowledge sources, and managing the review workflow.

## Getting started

Open the HTML files directly in a browser. No build step is required; assets rely on vanilla JavaScript and a single CDN dependency (`marked`) for Markdown rendering in the user workspace.

```
open src/admin.html
open src/user.html
```

## Extending the concept

- Populate the remaining questions (up to 60) by extending the arrays in `src/user.js` and `src/admin.js`.
- Replace placeholder AI responses with API calls to your LLM provider and knowledge retrieval layer.
- Persist responses and configuration by connecting the UI to your backend or storage of choice.
