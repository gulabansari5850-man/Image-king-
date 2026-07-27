# Darkroom

A private AI image generation studio that opens directly into the workspace — no login, no social features, no distractions. Just you and your creations.

## Design Philosophy

**Open on the moment that defines it.** The very first frame the user sees *is* the studio: a tall vertical canvas holding a faint, self-redrawing wireframe skyline, and below it, a docked composer waiting for a single sentence. The app begins mid-thought.

**No account, no email field, no "continue with…".** The door is unlocked because the room is private.

## Visual Language

- **Ground**: Deep desaturated slate-ink base with holographic interference field and film grain overlay
- **Signal colors**: Electric cyan (#00f5ff) and signal magenta (#ff006e) as safelights
- **Accent**: Ember orange (#ff6b35) for the generate orb — the single most important action
- **Typography**: 
  - Clash Display for wordmark and headlines
  - Public Sans for body text
  - IBM Plex Mono for instrument readouts (timer, resolution, seed)

## Features

- **Canvas**: Edge-lit panel showing developing images or idle wireframe skyline
- **Composer**: Multi-line prompt field with cycling placeholder text
- **Style selector**: Realistic / Illustrative / Cinematic / Anime / Sketch
- **Resolution selector**: 1K / 2K / 4K
- **Generate orb**: Breathing halo animation, implodes on touch
- **History rail**: Horizontal filmstrip of saved negatives
- **Settings drawer**: Model info, API key status, clear session gesture

## States

- **Empty**: Idle skyline redraws on slow loop, placeholder cycles through evocative starters
- **Loading**: Developing sweep top-to-bottom, timer counts up, ghost caption floats above
- **Error**: Canvas edges flash magenta once, message preserved, prompt not cleared
- **Offline**: Amber banner slides down, orb dims to non-interactive outline

## Run Locally

**Prerequisites:** Node.js

1. Install dependencies:
   ```bash
   npm install
   ```

2. Set the `API_KEY` environment variable to your Gemini API key:
   ```bash
   export API_KEY=your_gemini_api_key_here
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

## Build

```bash
npm run build
```

## Tech Stack

- React 19 with TypeScript
- Vite for bundling
- Google Gemini API (imagen-4.0-generate-001)
- Tailwind CSS for styling
- Custom animations for organic feel

## Note on API Key

The Gemini API key is embedded in the build for personal/portfolio use. For public distribution, route the API key through a proxy server instead of embedding it client-side.
