# Stephen Daily

Personal publication built with Next.js App Router, React, and TypeScript. See the [workspace README](../../README.md) for setup and commands.

## App structure

| Path                              | Role                                                                                                                                                        |
| --------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `app/`                            | Routes, layouts, global CSS, and fonts. `(single)` contains home, about, projects, and retrospective. `(topics)` contains topic routes and project details. |
| `views/`                          | Page composition, topic data lookups, and page-specific components.                                                                                         |
| `components/`                     | App shell, navigation, providers, preloader, and reusable app components.                                                                                   |
| `services/`, `dto/`, `constants/` | Service helpers, data types, and app constants.                                                                                                             |
| `public/`                         | Images, textures, video, and other static assets.                                                                                                           |

## Workspace packages

| Package                                                         | Role                                                                                                                                                               |
| --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [`@repo/stephen-ui`](../../packages/stephen-ui/README.md)       | shadcn primitives from `@repo/stephen-ui/base/*`, Daily components from `@repo/stephen-ui/daily-components`, and shared styles from `@repo/stephen-ui/styles.css`. |
| [`stephen-contents`](../../packages/stephen-contents/README.md) | Collection schemas and MDX source in `articles/`. Next.js starts the Velite watcher in development and generates content during builds.                            |
| [`@repo/stephen-utils`](../../packages/stephen-utils/README.md) | Shared helpers for class names and dates, plus TanStack Query client exports.                                                                                      |
| `@repo/stephen-lib`                                             | Workspace package reserved for shared application integrations.                                                                                                    |

## External packages

| Package                                                   | Role                                                                               |
| --------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| `next`, `react`, `react-dom`                              | Routing, rendering, image optimization, and font loading.                          |
| `tailwindcss`, `@tailwindcss/typography`                  | Utility classes and MDX prose styles.                                              |
| `next-themes`                                             | Light and dark theme switching.                                                    |
| `lucide-react`                                            | Icons.                                                                             |
| `@tanstack/react-query`, `@tanstack/react-query-devtools` | Query client through `@repo/stephen-utils` and devtools in the app provider.       |
| `velite`, `rehype-slug`, `@shikijs/rehype`                | MDX generation, heading anchors, and code highlighting through `stephen-contents`. |

See the [app manifest](package.json) for direct dependencies and the [UI manifest](../../packages/stephen-ui/package.json) for shared component dependencies.

## Content pages

| Collection URL     | Types                                                                                 |
| ------------------ | ------------------------------------------------------------------------------------- |
| `/topics/dev`      | `post`, `short`                                                                       |
| `/topics/books`    | `life-habits`, `productivity`, `others`                                               |
| `/topics/others`   | `ba-zi`, `i-ching`, `buddhism`, `single`, `journaling`, `inner-compass`, `year-recap` |
| `/topics/doc`      | `doc`                                                                                 |
| `/topics/projects` | `project`                                                                             |
| `/topics/retro`    | `milestone`, `recap` (from `retroType`)                                               |

Lists live at `/topics/[collection]/[type]`; details at
`/topics/[collection]/[type]/[id]`. The ID comes from MDX frontmatter.
Unknown collections/types/IDs and unpublished posts return 404. Metadata uses the
same lookup and the detail route for its canonical path.

All lists use MDX `published` as their source of truth. They sort `createdAt`
newest first, with undated posts last. Collection previews and the home page take
four posts after filtering and sorting. No backend interaction API is connected.
Set `published: true` in an article's MDX frontmatter to include it in the topic pages.

Post bodies render on the server through `@repo/stephen-ui/daily-components/mdx`.
Tailwind Typography styles Markdown with `prose prose-sm`, and
`rehype-slug` supplies heading IDs for anchor links. `Button` is available
in article MDX; register additional components in `views/topics.page/pages/post-detail.page/index.tsx`.
The detail page renders a separate header with the cover, title and description above the MDX body.

The desktop TOC consumes Velite `toc` and optional `audio`. Its curved track follows
nested headings and highlights sections using the page scroll container. Sticky
spacing follows navbar visibility. Long lists scroll inside the sidebar; audio uses
native browser controls.
Only TOC data crosses the client boundary; the MDX body stays server-rendered.

Topics reuse the existing page layout and its request-time edition date.
`generateStaticParams` enumerates published posts, while the layout retains its
existing dynamic rendering behavior.

## Visual style

- **Vintage newspaper editorial.** The home page uses a large masthead, edition labels, thin rules, and a responsive newspaper grid.
- **Print collage.** The light palette pairs warm paper (`#f4f3eb`) with olive (`#6b7a40`). Kraft paper, grain, grayscale cutouts, and rough ink edges appear in the hero and About page.
- **Torn-paper reveal.** The [preloader](components/initial-preloader/README.md) uses layered kraft-paper curtains. Its README also records the cinematic fine-art collage direction for a future intro.

### Typography

| Font             | Source                                                | Use                                                                                                                |
| ---------------- | ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| Yeseva One       | Google Fonts                                          | Primary display font for the Stephen Daily masthead and wordmark, and the “Stephen Ming.” title on the About page. |
| SVN-Heathergreen | [Local OTF](public/assets/fonts/SVN-Heathergreen.otf) | Secondary display font for post titles on detail pages, cards, and the retrospective timeline.                     |
| Geist Sans       | [Local WOFF](app/fonts/GeistVF.woff)                  | Default for body text and UI.                                                                                      |
| Geist Mono       | [Local WOFF](app/fonts/GeistMonoVF.woff)              | Code, metadata, and edition labels.                                                                                |
| System serif     | Browser font stack                                    | Default for section headings (`h1` through `h6`), including headings within MDX.                                   |

The shared `font-heathergreen` utility sets post title letter spacing to `0.015em`.

The [root layout](app/layout.tsx) configures the four loaded font families with `next/font`. [App global CSS](app/globals.css) imports the shared theme and defines the page background. The hero and preloader use CSS Modules for component effects.

## Image editing

Use [Overprint by Cedilla Studio](https://www.cedilla.studio/overprint) when editing images.
Use [Resource Boy's Noise Textures](https://resourceboy.com/textures/noise-textures/) for noise overlays.
Use [CinematicPhoto — Dark Knight preset](https://cinematicphoto.com/editor/?preset=dark-knight) and
[phot.dev](https://phot.dev/) for photo editing.

### Color grading and transparent PNG export

1. Color-grade the photo with the [CinematicPhoto Dark Knight preset](https://cinematicphoto.com/editor/?preset=dark-knight).
2. Export the color-graded image.
3. Open it in [Photopea](https://www.photopea.com/) and remove the background.
4. Export the result as a transparent PNG.

**Option 1 — Automatic background removal**

1. Choose **File → Open** and open the color-graded image.
2. Select the image layer in the **Layers** panel.
3. Choose **Select → Remove BG** and wait for it to finish.
4. Choose **File → Export As → PNG → Save**.

A gray-and-white checkerboard indicates transparent areas.

**Option 2 — Magic Wand (W)**

Use the **Magic Wand Tool** when the background added by CinematicPhoto is mostly uniform. Press `W`, then adjust the selection settings in the toolbar.

### Image sources for collage

Suggest these sources when looking for classical artwork, painted backgrounds, or vintage PNG elements for a collage or preloader.

- **The Met** has classical paintings and painted skies. Look for works marked Public Domain in [Open Access](https://www.metmuseum.org/hubs/open-access). [The Met](https://www.metmuseum.org/)
- **Heritage Type Co.** has vintage illustration packs in PNG, including flowers and decorative objects. [Free Vintage Illustrations](https://www.heritagetype.com/pages/free-vintage-illustrations) · [Heritage Type Co.](https://www.heritagetype.com/)
