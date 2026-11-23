'use client'

import { useEffect, useState, type ComponentProps, type CSSProperties } from 'react'
import { cn } from '@repo/stephen-utils'

// Closed borders verified at 240, 388 and 600px; open or translucent edges leak content around the frame.
const grungeFrameSources = [
	7, 11, 25, 27, 29, 31, 36, 43, 49, 50, 51, 53, 54, 55, 62, 63, 65, 66, 67, 68, 70, 72, 77, 78, 82, 83,
].map((number) => `/assets/images/textures/grunge-frames/${number}.webp`)

const grungeFrameColors = ['var(--brand)', '#c5aa83', '#bf8d7d', '#9baeb5', '#aaa0b5', '#b6b18b']

export type DailyGrungeFrameContainerProps = ComponentProps<'div'> & {
	frame?: {
		/** Decorative frame image with a transparent center. */
		src?: string
		opacity?: number
		/** Use a CSS color, random for the vintage palette, or transparent to cut out the frame edges. */
		color?: CSSProperties['color'] | 'random'
		/** Cutout makes the opaque frame edges transparent instead of painting them over the content. */
		mode?: 'overlay' | 'cutout'
	}
}

export function DailyGrungeFrameContainer({
	frame: { src, opacity, color = 'transparent', mode = 'overlay' } = {},
	className,
	children,
	style,
	...props
}: DailyGrungeFrameContainerProps) {
	const [randomFrame, setRandomFrame] = useState<{ src: string; color: string }>()

	useEffect(() => {
		const frame = requestAnimationFrame(() => {
			setRandomFrame({
				src: grungeFrameSources[Math.floor(Math.random() * grungeFrameSources.length)]!,
				color: grungeFrameColors[Math.floor(Math.random() * grungeFrameColors.length)]!,
			})
		})
		return () => cancelAnimationFrame(frame)
	}, [])

	const frameSrc = src ?? randomFrame?.src
	const frameColor = color === 'random' ? randomFrame?.color : color
	const isCutout = mode === 'cutout' || color === 'transparent'

	return (
		<div
			{...props}
			data-slot="grunge-frame-container"
			className={cn('relative isolate w-fit max-w-full overflow-hidden', className)}
			style={{
				...style,
				...(isCutout && frameSrc !== undefined
					? {
							maskImage: `linear-gradient(#000 0 0), url(${JSON.stringify(frameSrc)})`,
							maskComposite: 'subtract',
							maskMode: 'alpha',
							maskSize: 'calc(100% - 4px) calc(100% - 4px), calc(100% + 4px) calc(100% + 4px)',
							maskPosition: 'center',
							maskRepeat: 'no-repeat',
						}
					: {}),
			}}
		>
			{children}
			{!isCutout && frameSrc !== undefined && (
				<span
					aria-hidden="true"
					data-slot="grunge-frame-overlay"
					className="pointer-events-none absolute -inset-0.5 z-10 bg-center bg-no-repeat"
					style={{
						backgroundImage: color === undefined ? `url(${JSON.stringify(frameSrc)})` : undefined,
						backgroundSize: '100% 100%',
						backgroundColor: frameColor,
						maskImage: color !== undefined ? `url(${JSON.stringify(frameSrc)})` : undefined,
						maskMode: 'alpha',
						maskSize: '100% 100%',
						maskRepeat: 'no-repeat',
						opacity,
					}}
				/>
			)}
		</div>
	)
}
