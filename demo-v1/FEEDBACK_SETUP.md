# Notis Demo V1 — Working feedback collection (Google Forms)

The demo now includes a **Share feedback** button on its final screen. It is intentionally hidden until a real Google Forms respondent URL is configured; no fake submission/success message is shown.

## Step 1 — Create the form

1. Open https://forms.google.com and create a blank form. Title: **Notis Health — Demo V1 Feedback**.
2. Description: **Thanks for exploring Notis. This optional 2-minute survey helps us improve our experience. Please do not include personal health details or anything you would not want stored in a survey. Responses are reviewed by the Notis team.**
3. Add these questions (all optional unless indicated):
   - **How useful did you find this demo?** (Linear scale 1–5, 1 = Not useful, 5 = Very useful; required)
   - **Which part felt most valuable?** (Multiple choice: Understand yourself / Choose a small action / Connect with people / Weekly reflection / None yet; required)
   - **Would you consider trying the suggested action in real life?** (Multiple choice: Yes / Maybe / No / I didn't select an action; required)
   - **What felt confusing, unnecessary, or missing?** (Paragraph; optional)
   - **What would make you want to return to Notis?** (Paragraph; optional)
   - **Would you be interested in testing a future Notis pilot?** (Multiple choice: Yes / Maybe / No; optional)
4. In Form Settings, do **not** collect email addresses by default; turn off restrictions requiring a Google sign-in if you want the public to respond. If the form has a one-response limit, that setting may require sign-in. Do not require an email or detailed health history for this survey.
5. Open **Responses → Link to Sheets** to create a response spreadsheet. Set spreadsheet permissions to the minimum founders need.
6. Publish the form if prompted, and copy its **respondent link** via Send/Publish/Copy responder link. Test it in an incognito window.

## Step 2 — Connect the demo

In `demo-v1/feedback-config.js`, replace the empty string with your actual public respondent URL:

```javascript
window.NOTIS_FEEDBACK_FORM_URL = 'https://docs.google.com/forms/d/e/YOUR_FORM_ID/viewform';
```

`https://forms.gle/...` short links are also supported. Do not paste a `/edit` link.

## Step 3 — Verify locally

From the Git repository root, run:

```powershell
python -m http.server 8000
```

Visit `http://localhost:8000/demo-v1/`, navigate to **Reflect & move forward**, and click **Share feedback**. Submit a test response and confirm that it appears in your Google Form's Responses tab and linked Sheet.

## Step 4 — Commit

```powershell
git status
git add demo-v1/
git commit -m "feat: connect demo feedback to Google Forms"
git push
```

## Operational notes

- Feedback responses are stored by Google Forms/Sheets, not in the Notis demo JavaScript.
- Do not tell visitors their answers were submitted until the form itself confirms submission.
- Form responses may contain sensitive information voluntarily provided in free text; review privacy wording, access and retention before sharing widely.
- This configuration is a live collection channel **only after** the Google Form has been created, published, configured and tested.
