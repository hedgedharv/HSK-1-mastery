# Harvey’s 中文 — extended build

## Features
- **Immersion+**: add a YouTube video URL and your own timed SRT/WebVTT captions. Captions follow playback; tap words for dictionary lookup, pronunciation and vocabulary saving.
- **Hanzi Lab**: explore common characters, radicals and components. Component notes are mnemonic aids, not definitive etymologies.
- **Tone Trainer**: listen and repeat Mandarin syllables. Browser speech recognition can recognise syllables but is not a reliable lexical-tone scorer.
- **Optional AI tutor**: connect a server-side Cloudflare Worker proxy. The API key remains on the server, never in the browser.
- **PWA shell**: manifest and service worker cache the app shell for repeat/offline access. YouTube and live AI still require internet.

## GitHub Pages and iPhone
Enable Pages in repository Settings → Pages, deploying from branch `main` and the repository root. The app path is:
https://hedgedharv.github.io/HSK-1-mastery/harveys-zhongwen/

On iPhone Safari, open the HTTPS URL → Share → Add to Home Screen.

## Add video lessons
Paste a YouTube URL and your own/licensed timed SRT or WebVTT subtitles in Immersion+. Example:
```vtt
WEBVTT

00:00:01.000 --> 00:00:03.000
你好，欢迎来到中国。

00:00:03.000 --> 00:00:05.000
今天我们来学习中文。
```
Playback is embedded from YouTube; this project does not download or redistribute videos.

## Connect a live AI tutor (optional)
1. Deploy `worker/harveys-zhongwen-worker.js` as a Cloudflare Worker.
2. Set Worker variables `CHAT_API_URL` and `CHAT_MODEL`.
3. Add `CHAT_API_KEY` as a Worker secret. Never commit API keys or put them in browser code.
4. Replace the Worker’s wildcard CORS origin with your exact GitHub Pages origin, and configure rate limits/authentication before public sharing.
5. In Tutor → AI Tutor Connection, set `https://YOUR-WORKER.workers.dev/chat`.

The Worker expects an OpenAI-compatible Chat Completions API. Confirm compatibility with your provider. The live tutor is not active until you deploy and configure this endpoint.

## Data and privacy
Vocabulary, lesson metadata and progress are stored in browser local storage on this device and do not automatically sync between devices. External video and AI services require internet.
