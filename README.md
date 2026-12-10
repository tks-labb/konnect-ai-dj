# Konnect AI DJ

An office music dashboard. It plays your Spotify playlist on your Sonos (or the TV), orders the songs by time of day, and shows the song title in giant type next to a realistic turntable, plus a big clock, the date, local weather and a Konnect logo animation between songs.

- **9–11am, Warm-up:** mellow
- **11am–4pm, Prime time:** upbeat and steady
- **4–6pm, Second wind:** most energy of the day
- **6–8pm, Wind-down:** smooth and relaxed

Claude looks at each song once and estimates its energy and tempo, so the DJ knows which songs fit which part of the day.

## What's in here

| File | What it does |
|---|---|
| `index.html` | The whole dashboard |
| `logo-mark.png` | The Konnect logo |
| `api/tag.js` | Asks Claude to rate each song's energy and tempo |
| `api/config.js` | Passes your Spotify Client ID to the page |

## Setup (about 15 minutes)

### 1. Put the code on GitHub
Create a new repository (for example `konnect-ai-dj`) and upload all the files in this folder, keeping the `api` folder as is.

### 2. Deploy on Vercel
1. Go to vercel.com → **Add New → Project** → import the repository.
2. Leave Framework Preset as **Other** and click **Deploy**.
3. Copy your site's address, for example `https://konnect-ai-dj.vercel.app`.

### 3. Create the Spotify app
1. Go to developer.spotify.com/dashboard → **Create app**.
2. Name: `Konnect AI DJ`. Description: anything.
3. **Redirect URI:** your Vercel address **with a slash at the end**, for example `https://konnect-ai-dj.vercel.app/`. (The dashboard's Settings window also shows the exact address to paste.)
4. Under "Which API/SDKs are you planning to use?" tick **Web API** and **Web Playback SDK**.
5. Save, then copy the **Client ID**.

The Spotify account that owns the app needs Premium.

### 4. Get a Claude API key
console.anthropic.com → **API Keys** → create a key. Rating a 100-song playlist costs a few cents, and each song is only rated once.

### 5. Add the keys to Vercel
Vercel project → **Settings → Environment Variables**:

| Name | Value |
|---|---|
| `SPOTIFY_CLIENT_ID` | your Spotify Client ID |
| `ANTHROPIC_API_KEY` | your Claude API key |

Then go to **Deployments** → the latest one → **Redeploy**, so the keys take effect.

### 6. Connect your Sonos to Spotify
In the Sonos app: **Settings → Services & Voice → Add a service → Spotify**. Then play any song to the Sonos once from the Spotify app, so it shows up as a speaker.

### 7. Run it
1. On your Mac, open your Vercel address in Chrome or Safari.
2. Click the gear icon → **Spotify** → **Connect Spotify** and log in.
3. Pick a playlist you created → **Load**. Claude rates the songs (first time only).
4. Pick your Sonos speaker.
5. Close Settings, press **Play**, then click the full-screen icon and mirror the screen to the TV through the Apple TV.

Music plays straight from Spotify to the Sonos, so the sound doesn't depend on the Mac's audio. To use the TV speakers instead, pick **Konnect AI DJ (this browser)** as the speaker and send the Mac's sound to the Apple TV.

## Using it

- **Space** = play/pause, **→** = next song, **←** = previous song.
- Drag songs in the queue to reorder them, or click × to remove one. Once you change the order, the DJ keeps it until you press **Re-sort for now**.
- The queue re-sorts on its own when the time block changes (unless you've set your own order).
- **Demo songs** mode (in Settings) plays built-in sample tracks with no account, which is handy for testing on the TV.

## Good to know

- Spotify's player doesn't let other apps read the actual audio, so in Spotify mode the visualizer is animated to the song's tempo. In demo mode it reacts to the real sound.
- For smoother transitions, turn on **Crossfade** for the speaker in the Sonos app.
- Spotify only lets apps read the songs in playlists you created, not ones you follow.
- Spotify's terms cover personal listening. Playing it as background music in a business may need a business music service.
- To change the office hours or the energy levels, edit the `BLOCKS` list near the top of the script in `index.html`.
- The weather is for Bingham Farms, MI (from Open-Meteo, free, no key needed). To change the place, edit `WEATHER` near the top of the script.
- Press **Q** or the queue button (top right) to open the full queue.

## Trying it on your own computer first (optional)

```
npm i -g vercel
vercel dev
```

Then open **http://127.0.0.1:3000** (Spotify doesn't accept `localhost`) and add `http://127.0.0.1:3000/` as a second Redirect URI in your Spotify app. Put your keys in a `.env.local` file with the same names as above.
