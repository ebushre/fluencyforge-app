# FluencyForge (Android)

English fluency trainer for IELTS (target band 8+) and the IBA (Dhaka University) MBA admission test and viva.

## Download the app

**[Download the latest FluencyForge.apk](../../releases/latest/download/FluencyForge.apk)**

Open the downloaded file on your Android phone and tap **Install**. To update, download the newest build and install it over the old one; your progress stays.

## Turn on the AI coach

1. Get a free key at [aistudio.google.com](https://aistudio.google.com) → **Get API key**.
2. In the app: **Skills → Settings → Gemini API key** → paste → **Save key and turn on AI**.

The key is stored only on your phone. Never put it in this repository.

## How it is built

- `www/` – the app (HTML, CSS, JavaScript). `platform.js` connects it to Gemini, Android speech recognition, text-to-speech and on-phone storage.
- `android/` – the Capacitor Android project.
- Every push to `main` makes GitHub Actions build a new APK and publish it under **Releases**.
