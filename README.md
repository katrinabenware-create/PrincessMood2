# Princess's Mood — GitHub Pages (Princess Below Slider)

This build positions the princess icon **below the slider** while keeping all features: 7‑position slider, horizontal alignment with the chart, and live updates.

## Realtime behavior
If your repository has access to the **GitHub Next — Realtime GitHub** prototype, the page connects via `window.RTGH.openChannel('princess-mood')`. Otherwise, it falls back to the **BroadcastChannel API** so multiple tabs stay in sync. You can later replace the fallback with a hosted relay for cross‑device sync.

## Deploy
Push to a GitHub repository and enable **Settings → Pages → Deploy from branch** (root).
