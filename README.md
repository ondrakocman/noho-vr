# 360° VR Experiences

A minimal static web app for viewing equirectangular 360° videos in **Meta Quest 3** (or any WebXR-capable browser). Hosted on GitHub Pages.

## File structure

```
/
├── index.html        ← video gallery (landing page)
├── player.html       ← A-Frame VR player
├── videos.js         ← video library — edit this to add new videos
└── videos/           ← put your .mp4 files here (optional subfolder)
```

---

## Adding videos

Open **`videos.js`** and add an entry to the `VIDEOS` array:

```js
{
  id: "my-scene-01",          // unique, no spaces
  title: "My Scene 01",
  description: "Short description shown on the card",
  file: "videos/my-scene-01.mp4",   // path relative to index.html
  color: "#7c3aed",           // accent color for the gallery card
  rotation: -90               // Y-axis offset (degrees) — adjust if the
                              // video starts facing the wrong direction
}
```

Supported values for `file`:
- Relative path: `"videos/my-video.mp4"`
- Absolute URL: `"https://cdn.example.com/my-video.mp4"` (CORS must allow it)

---

## GitHub Pages deployment

### 1. Create a repository

```bash
git init
git add .
git commit -m "Initial commit"
gh repo create my-vr-app --public --source=. --push
```

### 2. Enable GitHub Pages

Go to **Settings → Pages → Source** and select `main` branch, root folder (`/`).

Your app will be live at:
```
https://<your-username>.github.io/<repo-name>/
```

> WebXR requires **HTTPS**, which GitHub Pages provides automatically.

### ⚠️ Video file size limits

GitHub has a **100 MB per-file limit** (hard limit). Large 4K VR videos may exceed this.

Options for large files:
- **Git LFS** – `git lfs track "*.mp4"` before adding video files
- **External CDN** – host videos on Cloudflare R2, Backblaze B2, AWS S3, etc. and use the full URL in `videos.js`
- **Compress first** – use HandBrake or `ffmpeg` to reduce bitrate while keeping quality acceptable for VR

---

## Watching on Meta Quest 3

1. Open the Quest browser and navigate to your GitHub Pages URL.
2. Select a video from the gallery.
3. Tap **Play** — the video loads and starts playing in 360°.
4. Tap **Enter VR** (bottom-right button) to go full immersive.
5. Press the **Menu / Home** button on your controller to exit VR.

---

## Tech stack

- [A-Frame 1.5.0](https://aframe.io) — WebXR / Three.js abstraction
- No build step, no dependencies beyond the CDN script
- Pure HTML / CSS / vanilla JS
