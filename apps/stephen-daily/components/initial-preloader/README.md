# Stephen Daily initial preloader

## Current behavior

[RootLayout](../../app/layout.tsx) renders [AppProvider](../providers/index.tsx), which places
[InitialPreloader](./index.tsx) around the app. Next.js includes the cover in the initial HTML so it can appear before React hydrates.
The page renders and loads behind it. Client-side navigation keeps the same root provider, so the preloader runs on a full page load or refresh.

The curtains start opening once both conditions are met.

1. The browser has reached `document.readyState === 'complete'`. The component subscribes to `window.load` and also checks the current state in case the page finished loading before hydration.
2. `MIN_PRELOADER_DURATION_MS` has elapsed. The timer starts when the component mounts in the browser and currently runs for 2,000 ms alongside page loading.

The [curtain component](./preloader-curtains.tsx) stacks two full-screen layers. Each pair uses complementary clip paths from a shared tear profile. The clip paths define the larger folds and expose an ivory rim, while an SVG displacement filter adds fine fibers to the cut. Each panel crops the same kraft paper texture so the grain lines up across the seam. The front layer opens up and down, followed by the rear layer opening left and right. Both use `--curtain-duration`. Add future artwork inside the corresponding surface so it moves with the panel.
The [CSS module](./initial-preloader.module.css) skips the animation for reduced motion and lets the page show when JavaScript is disabled.
Lazy-loaded images and later client requests can continue after the cover is gone. [MDN window load event](https://developer.mozilla.org/en-US/docs/Web/API/Window/load_event)

## Local preview

Run `pnpm dev:stephen-daily` from the workspace root and refresh `http://localhost:3000`.
Set `KEEP_PRELOADER_VISIBLE_IN_DEV` to `true` in [index.tsx](./index.tsx) to keep the cover visible while editing.
Set it to `false` to test the page reveal. Production builds always use the normal load and timing conditions.

## Art direction

The visual direction for a future intro is cinematic fine-art collage. The reference clip starts with a minimal logo reveal.
Around 3 seconds, a match cut keeps the reaching fingertips in nearly the same positions while the artwork and sky change.
Later scenes use framed paintings, still lifes, aged paper, and camera movement to create depth.
[Reference clip](../../public/assets/videos/Download.mp4)

For a similar shot, keep the foreground cutouts and painted background on separate layers. Align the focal point across variants before cutting between them.
The [vintage image folder](../../public/assets/images/vintage/) contains numbered WebP assets, and the workspace README links to
[The Met and Heritage Library](../../../../README.md#image-sources-for-collage) for more artwork.

### Search keywords

- **Art direction** — `cinematic art collage`, `fine-art motion collage`, `cinematic fine-art montage`
- **Opening and transitions** — `minimalist logo reveal`, `logo reveal preloader`, `artwork match cut`
- **Curtain effects** — `split image reveal`, `curtain split`, `CSS clip-path curtain reveal`
- **Layered motion** — `2.5D parallax`, `CSS layered image parallax`
- **Image assets** — `fine art collage cutouts`, `vintage collage elements transparent PNG`, `Creation of Adam hands transparent PNG`, `painted sky cloud study`

## Websites to study

- **Shopify Editions Winter '26** pairs a short drawn-line intro with moving Renaissance-style paintings. Study the transition from the title into the painted scene and how depth carries through the following chapters. [Live site](https://editions-winter-2026.shopify.com/editions/winter2026) · [Developer breakdown](https://threadreaderapp.com/thread/2001335712982147307)
- **The Silence Museum** uses a soft preloader and a camera reveal into a cubist gallery. Study the handoff from the loading screen to the exhibition. [Live site](https://btow.vercel.app/) · [Undream Studio case study](https://www.undreamstudio.com/projects/the-silence-museum/)
- **The Art of Noticing** opens with a custom loader and leads into a free-floating photo gallery. Hankatt's case study shows the loader as a separate clip. [Live site](https://thomasmamfredas.com/) · [Hankatt case study](https://hankatt.com/en/projects/the-art-of-noticing)
- **Eden** uses scroll to advance a cinematic shot, with an isolated foreground over the background. Study the camera move and how the layers preserve depth. [Live site](https://eden-six-wine.vercel.app/) · [Bloomwise Studio case study](https://bloomwise.studio/en/apps/eden)
