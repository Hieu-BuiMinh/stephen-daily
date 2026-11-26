# Textured ink strokes with SVG filters

A translucent ink stroke across a portrait gives it the feel of a printed magazine collage. I use this effect over the eyes in the Stephen Daily About header. The stroke is a separate SVG layer, so its color follows the brand palette and the original photo stays untouched.

Draft notes for a future article. The current implementation lives in `apps/stephen-daily/views/about.page/components/header/avatar.tsx`.

## A stroke made from paths

The main stroke is a slightly tilted quadrilateral. Two narrower paths overlap its edges with lower opacity, giving it uneven coverage. All three use `currentColor`, so CSS can supply `var(--brand)` instead of baking a color into an image asset.

## Noise becomes ink coverage

`feTurbulence` generates a noise field. The two values in `baseFrequency="0.12 0.6"` set the horizontal and vertical frequencies. Three octaves add detail, while a fixed seed keeps the pattern consistent across renders.

`feColorMatrix` turns that noise into an opacity mask. Its first three rows produce black RGB channels; the last row calculates alpha as `0.8 × red + 0.2`. The red channel here belongs to the generated noise, not the portrait. This creates varying coverage with a minimum alpha of 0.2 rather than fully transparent holes.

`feComposite` with `operator="in"` keeps the colored stroke through that mask. `SourceGraphic` means the paths being filtered, not the photo underneath. The mask controls opacity; the paths keep their brand color.

## Rough edges and transparent color

`feDisplacementMap` uses the same noise to shift the textured stroke. Its red and green channels control horizontal and vertical displacement. A scale of eight adds small irregularities to the edges and grain.

CSS `mix-blend-mode: multiply` blends the finished stroke with the portrait below it. Combined with the varying alpha, this lets the eyes and skin texture remain visible. The grayscale treatment belongs on the photo alone so the ink retains its color.

## Keeping the stroke over the eyes

The image and overlay share one positioned wrapper. The SVG `viewBox` matches the PNG's actual dimensions, `1611 × 1698`, and the paths use that coordinate system. As the wrapper changes size, both layers resize together. Any enlargement should transform the wrapper so the image and ink move together.

These coordinates are specific to this portrait. A different photo or an `object-fit: cover` crop needs new alignment.

## TSX

This standalone example keeps the ink effect separate from the sticker outline used in the About header. Render it once per page, or give each instance a unique filter ID.

```tsx
import './ink-portrait.css'

export function InkPortrait() {
	return (
		<div className="ink-portrait">
			<img src="/assets/images/avt/edited/me_15.png" alt="Portrait of Stephen Ming" width={1611} height={1698} />
			<svg className="ink-portrait-overlay" viewBox="0 0 1611 1698" aria-hidden="true" focusable="false">
				<defs>
					<filter id="portrait-ink" x="-5%" y="-30%" width="110%" height="160%">
						<feTurbulence
							type="fractalNoise"
							baseFrequency="0.12 0.6"
							numOctaves="3"
							seed="12"
							result="grain"
						/>
						<feColorMatrix
							in="grain"
							type="matrix"
							values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0.8 0 0 0 0.2"
							result="inkGrain"
						/>
						<feComposite in="SourceGraphic" in2="inkGrain" operator="in" result="ink" />
						<feDisplacementMap in="ink" in2="grain" scale="8" xChannelSelector="R" yChannelSelector="G" />
					</filter>
				</defs>
				<g fill="currentColor" filter="url(#portrait-ink)">
					<path d="M 510 716 L 1184 681 L 1193 784 L 521 814 Z" />
					<path d="M 503 728 L 1178 691 L 1184 711 L 506 746 Z" opacity="0.45" />
					<path d="M 522 797 L 1188 767 L 1190 794 L 526 823 Z" opacity="0.5" />
				</g>
			</svg>
		</div>
	)
}
```

## CSS

The application defines `--brand` in its shared theme. Define it as `#6b7a40` when trying this example outside the app.

```css
.ink-portrait {
	position: relative;
	isolation: isolate;
}

.ink-portrait > img {
	display: block;
	width: 100%;
	height: auto;
	filter: grayscale(1) sepia(0.18) contrast(1.25);
}

.ink-portrait-overlay {
	position: absolute;
	inset: 0;
	width: 100%;
	height: 100%;
	overflow: visible;
	pointer-events: none;
	color: var(--brand);
	mix-blend-mode: multiply;
}
```

The wrapper's isolation keeps blending within this portrait example. The expanded filter region leaves space for displacement; a parent with `overflow: hidden` can still clip the result.

## Things to explore when writing the article

- Show the paths alone, then add the noise mask, displacement, and multiply blending one step at a time.
- Compare normal blending with multiply on light and dark backgrounds.
- Adjust the matrix's alpha offset for lighter or heavier ink coverage.
- Compare different frequencies, seeds, and displacement scales at mobile and desktop sizes.
- Capture the final effect in browsers before publishing, including its interaction with the sticker outline.

References: [SVG turbulence](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/feTurbulence), [color matrices](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/feColorMatrix), [displacement maps](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/feDisplacementMap), and [CSS blend modes](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/mix-blend-mode).
