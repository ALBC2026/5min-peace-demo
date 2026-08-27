# 5 นาทีสงบ — MVP Demo

A lightweight mobile-first meditation demo designed for testing with Thai users.

## What works now

- Mood selection
- Intensity slider (1–10)
- A/B/C sound test
  - A: voice only
  - B: voice + stream
  - C: voice + ocean
- Audio player
- Thai 5-minute meditation script
- Final feedback screen
- Link-out to Google Forms
- No backend / no database

## What you need to add before testing

### 1. Replace the 3 audio files

Put these exact filenames inside `/audio`:

- `voice-only.mp3`
- `voice-stream.mp3`
- `voice-ocean.mp3`

Use the SAME voice and meditation script for all three versions. Only the background sound should change.

### 2. Add your Google Form

Open `app.js` and replace:

`https://docs.google.com/forms/d/e/REPLACE_WITH_YOUR_FORM_ID/viewform`

with your real Google Form URL.

Recommended English questions:

1. How relaxed do you feel after the meditation? (1–5)
2. How much did you like the background sound? (1–5)
3. Which version did you prefer? A / B / C
4. Did the background sound help you relax?
5. Would you use this meditation again?
6. Would you use an app that creates a personalized meditation based on how you feel?
7. Would you pay for personalized meditations like this every day?
8. What would you consider a reasonable monthly price?
9. What would you change or improve about this meditation?
10. What other sounds would you like to listen to while meditating?

## Deploy on Vercel

Because this is a static site, there is no build step.

### Easiest path
1. Unzip the project.
2. Create a new GitHub repository.
3. Upload the project files.
4. In Vercel choose **Add New → Project**.
5. Import the GitHub repository.
6. Framework Preset: **Other**
7. Build Command: leave empty.
8. Output Directory: leave empty.
9. Deploy.

You can also use Vercel's CLI later if preferred.

## Important for the A/B/C test

Do not change the meditation text or voice between variants. Only change the soundscape. Otherwise you will not know whether the background sound caused the difference.

## Suggested first test

Test each version with multiple Thai users and record:
- relaxation score
- sound score
- preferred version
- reuse intention
- willingness to pay
- open-ended comments

This demo intentionally does not use Supabase or any database.
