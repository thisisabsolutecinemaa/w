# Bumblebee

## Profiles

- **Bumblebee Nectar v1.5** — Everyday conversation, concise helpful answers.
- **Bumblebee Honeycomb v2.1** — Deep analysis, planning and complex tasks.
- **Bumblebee Beehive v3.0** — Creativity, stories and ideas.
- **Bumblebee Propolis v1.0** — Research and factual synthesis.
- **Bumblebee Beeswax v1.0** — Programming and debugging.
- **Bumblebee Pollen v1.0** — Logic, mathematics and step-by-step solutions.
- **Bumblebee Queen v1.0** — UI/UX, visual design and frontend.
- **Bumblebee Honey v1.0** — Languages, rewriting and communication.

Each profile has its own system prompt and specialization. Profile IDs remain unchanged to preserve saved settings.

## Model catalog

The server requests a public catalog of free text models and limits routing to 100 entries. Actual availability depends on each model source and its access rules.

## Memory

Recent chat context is stored in localStorage in the current browser.

## Run

- Build: `npm install`
- Start: `npm start`
- Health: `/healthz`
- Models: `/api/models`
- Config: `/api/config`

Never put secrets in GitHub or client-side code.
