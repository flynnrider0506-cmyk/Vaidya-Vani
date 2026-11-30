# Vaidya Vani - Round 2 working prototype

Vaidya Vani means "the doctor's voice".

Voice-first post-discharge assistant for elderly patients 60+ living alone
in India. Built for the Scaler x Wispr Flow hackathon, Round 2.
The patient asks by voice (or by tapping) in their own language, and the
app answers only from their own doctor's instructions, with a proof card.

## What is real and what is seeded demo data

Real in this prototype: the 3-view UI, the answer rules, the red-flag check,
the reminder and Taken/Skipped log, the demo clock, the language switch,
the discharge summary view, and the speech synthesis playback.

Seeded demo data (in `data.js`, clearly labelled in the app as demo data):
two fictional patients, their doctor's instructions, one discharge summary,
and yesterday's log. No real patient data, no real recordings.

Stand-in, labelled honestly in the UI: the proof card "play" button uses
the browser's built-in speech synthesis to read the doctor's quote aloud.
The real product plays the doctor's recorded audio. No audio files and no
API keys are used here.

## No secret keys

There are no API keys anywhere in this project. Nothing calls OpenAI,
Google, or any AI service. Everything runs on the seeded data in `data.js`.
The big mic button shows "Key not set" because live speech recognition
would need a voice key; the tap prompts below it run the full demo.

## Run it

Option 1, Docker (one command, the way the judges will start it):

```sh
docker compose up
```

Then open http://localhost:8080

Option 2, no Docker, just open the file:

Open `index.html` in a browser, or serve the folder:

```sh
python3 -m http.server 8080
```

Then open http://localhost:8080

## The friend test

Before submitting, ask a friend to do this:

1. Download this code from GitHub (clone the public repo, or download the ZIP).
2. Run `docker compose up` in the folder.
3. Open http://localhost:8080 and check the main screen loads.
4. Tap a question, tap the 09:00 and 10:00 clock buttons, and mark a dose Taken.

If it works for them, it will work for the judges.

## Push it to GitHub (public repo)

```sh
git init
git add .
git commit -m "Vaidya Vani Round 2 prototype"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/vaidya-vani.git
git push -u origin main
```

Then make the repo public in GitHub Settings, so the judges can open it.
Submit the repo link, the YouTube demo video link, and the pitch deck PDF.
Do not push any API key: this project has none, and it must stay that way.

## Try the 4 demo behaviours

1. 11pm cream question: choose "Outpatient visit", tap "It is 11pm. Do I
   apply the cream now or in the morning?" The app answers from the
   doctor's words and shows the proof card with the exact quote.
2. 1-hour-apart reminder: open "Schedule and Log", move the demo clock to
   09:00, mark the first tablet Taken, move to 10:00, mark the second
   tablet Taken. The log shows Taken for both, with yesterday's entries.
3. Red-flag alert: tap "My face is swelling a lot and there is pus, and I
   have fever." The app shows an urgent Call Doctor alert and no normal
   answer.
4. Uncertainty refusal: tap "Can I use this cream for another problem too?"
   The app answers "This is not in what the doctor said. Please ask your
   doctor." Tap "I have another doubt" to see the clarifying question.

Also try the inpatient path: choose "Hospital stay", view the discharge
summary, and tap the tablet timing question. The answer comes only from
the discharge summary, with the proof card and the summary shown.

## Files

- `index.html` - the 3 views (Ask, Answer and Proof, Schedule and Log)
- `styles.css` - 20px+ text, high contrast, large tap targets
- `app.js` - view switching, answer engine, reminders, log, demo clock
- `data.js` - seeded demo data: two cases, discharge summary, reminders
- `Dockerfile`, `nginx.conf`, `docker-compose.yml` - serve on port 8080
- `README.md` - this file
