# Hands Off

A study lock for your phone. Open it, set the phone down and start a session. If you pick the phone up, a voice tells you off, and if you don't put it back down a siren goes off (or in Library mode, the voice just keeps going).

Live at **https://sonnyramirezcs.github.io/hands-off/**. Open it in Safari on the iPhone and use Share → Add to Home Screen.

- Timer, Pomodoro or open-ended sessions, with a PIN to end one early
- Voice personalities: Coach, Roast, Harsh, Rude, Calm, Aussie, Pet, Mix, or your own lines
- Default or Australian accent for every personality
- Change songs from Control Center without it counting as a pickup
- Summary after each session, plus history, a daily goal and a streak
- Works offline once the voices are saved
- Sends every session to Focus Pet on the laptop through a private ntfy topic

## Files

- `index.html` is the whole app
- `v/` has the recorded voice lines (Kokoro, open source) and `v/au/` the Australian ones (MeloTTS, open source). A clip is named `<personality>-<kind>-<n>.mp3`, matching the lines in `index.html`. Pet clips are `pet-<animal>-<kind>-<n>.mp3`
- `sw.js` keeps it working without a connection
- `manifest.json` and `icons/` are for the home screen app

If you re-record a clip under the same name, bump `VOICES` in `sw.js` so phones fetch the new one.
