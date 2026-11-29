# Notis Health — From Insight to Action (V1 Preview)

This is a **static, no-account, no-backend** interactive demo. It is intentionally separate from the existing `notis-app` root files, so it can be reviewed on the `demo-v1-redesign` branch without changing the current Vercel production deployment.

## Try it locally

Open `demo-v1/index.html` in a browser, or run `python -m http.server 8000` from the repository root and navigate to `http://localhost:8000/demo-v1/`.

## Scope

- Five screens: welcome, illustrative dimensions, contextual action selection, human connection preview, example weekly reflection.
- All examples and percentages are fabricated **for demonstration** and labeled accordingly.
- No clinical classification, AI API, SMS delivery, signup, waitlist submission, health integrations, or database calls.
- Visitor choices exist only in browser memory during the current page session.
- The 'Take the real Alignment Check' link opens the existing Notis website.
- Feedback questions can be copied but **are not submitted**.

## Before a public launch

1. Verify copy and branding with the founders; inspect mobile and desktop.
2. Decide on a real, consent-aware feedback collection method.
3. Verify that existing Alignment Check scoring and content align with approved methodology; the demo deliberately avoids claiming clinical validity.
4. If Vercel is deploying from repository root, use a preview/branch deployment or change the output directory **only after approval**. Do not overwrite `main` before review.
5. Never use real participant information or hardcode sensitive data into the public demo.

## Files

- `index.html` — the five-screen flow
- `styles.css` — responsive visual system
- `app.js` — client-side interactions and sample options

## Branding update (Nov 29, 2026)

- Uses the supplied Notis Health bell logo in the sidebar and as browser favicon (`assets/notis-bell.png`).
- Replaces the decorative Fraunces font with **Lora** for headings, cards, and tagline to avoid unusual letterforms (especially lowercase **f**).
- Keeps IBM Plex Sans and IBM Plex Mono for interface and supporting text.
- No application behavior or data flow was changed.

## Logo sizing refinement

- Increased the official Notis bell mark from 43 × 43 CSS pixels to 56 × 56.
- Kept the same image asset, wordmark, typography, and five-screen interaction flow.
- The root project's production files remain unchanged.

## Suggested next checkpoint

Wire the public demo's feedback invitation to a real opt-in feedback channel before public launch. The current copy button does **not** submit feedback. Avoid collecting assessment responses in an unapproved form.

## Feedback collection update

The final screen supports an actual external Google Forms feedback link. See `FEEDBACK_SETUP.md`. The link remains hidden until `feedback-config.js` contains a valid respondent URL. The copy-questions fallback remains available. This demo cannot submit feedback until the form is configured and tested.
