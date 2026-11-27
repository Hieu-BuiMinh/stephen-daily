import type { CSSProperties } from 'react'
import { DailyNoiseOverlay } from '@repo/stephen-ui/daily-components'
import styles from './initial-preloader.module.css'

type TearPoint = [position: number, offset: number]

const horizontalTear: TearPoint[] = [
	[0, 0],
	[4, 1],
	[7, 2],
	[8.4, -11],
	[10, 5],
	[13, 2],
	[15.6, 2],
	[17, 25],
	[18.3, 31],
	[20.4, 17],
	[22.5, -4],
	[24, -6],
	[26, 5],
	[30, 0],
	[35, 2],
	[37.8, 13],
	[42.4, 17],
	[44.4, 24],
	[45.3, 14],
	[48.5, -6],
	[50.4, -20],
	[51.6, -53],
	[52.4, -55],
	[55.6, -23],
	[58.2, 1],
	[62, 2],
	[65, -4],
	[68.2, 17],
	[70.1, 14],
	[72.3, 22],
	[74.1, 56],
	[74.8, 63],
	[77.5, 18],
	[80.7, 6],
	[84, 9],
	[87, 14],
	[90.6, -4],
	[93, -6],
	[96, 2],
	[100, 0],
]

const verticalTear: TearPoint[] = [
	[0, -1],
	[5, 3],
	[9, -8],
	[12, -27],
	[16, 4],
	[19, 8],
	[24, -3],
	[29, 1],
	[33, 18],
	[35, 30],
	[39, 2],
	[42, 1],
	[46, -9],
	[50, -37],
	[51.6, -46],
	[55, -12],
	[60, 1],
	[64, 5],
	[69, -4],
	[73, 18],
	[76, 41],
	[79, 19],
	[83, 4],
	[88, 5],
	[92, -15],
	[95, -4],
	[100, 0],
]

const adamCornerTear: TearPoint[] = [
	[0, 0],
	[4, 5],
	[7, 7],
	[8, 6],
	[11, 11],
	[12, 17],
	[16, 23],
	[20, 28],
	[24, 29],
	[25, 28],
	[29, 29],
	[33, 35],
	[36, 37],
	[39, 43],
	[44, 48],
	[47, 47],
	[52, 54],
	[57, 58],
	[62, 63],
	[66, 64],
	[72, 71],
	[78, 76],
	[78, 81],
	[82, 86],
	[86, 89],
	[88, 88],
	[93, 94],
	[97, 95],
	[100, 100],
]

const fallenAngelTear: TearPoint[] = [
	[100, 0],
	[98, 3],
	[95, 7],
	[92, 13],
	[89, 20],
	[85, 24],
	[81, 30],
	[78, 33],
	[75, 39],
	[73, 45],
	[69, 50],
	[66, 55],
	[63, 60],
	[61.8, 65],
	[60.1, 72],
	[58, 74],
	[53, 73],
	[49, 74],
	[46, 74],
	[43.1, 77],
	[42.4, 82],
	[39.6, 85],
	[36.9, 89],
	[33.1, 91],
	[31.5, 94],
	[0, 94],
]

function cornerTearPath(profile: TearPoint[], side: 'top' | 'bottom', inset: number) {
	const outerEdge = profile.map(([x, y]) => `${x}% ${y}%`)
	const innerEdge = profile.flatMap(([x, y], index) => {
		const next = profile[index + 1]
		if (!next) return [`${x}% calc(${y}% + ${inset}px)`]

		const [nextX, nextY] = next
		const steps = Math.ceil(Math.hypot(nextX - x, nextY - y) / 1.1)
		return Array.from({ length: steps }, (_, step) => {
			const position = step / steps
			const pointX = x + (nextX - x) * position
			const pointY = y + (nextY - y) * position
			const thickness = inset * (1 + 0.3 * Math.sin(pointX * 0.53) + 0.22 * Math.cos(pointX * 1.19))
			const fiber = 1.1 * Math.sin(index * 11.9 + step * 2.73) + 0.6 * Math.cos(index * 3.1 + step * 1.83)
			return `${pointX.toFixed(2)}% calc(${pointY.toFixed(2)}% + ${(thickness + fiber).toFixed(2)}px)`
		})
	})
	const corners = (points: string[]) =>
		side === 'top' ? `0 0, 100% 0, ${points.join(', ')}` : `${points.join(', ')}, 0 100%`

	return {
		'--corner-tear': `polygon(${corners(outerEdge)})`,
		'--corner-artwork': `polygon(${corners(innerEdge)})`,
	}
}

const adamCorner = cornerTearPath(adamCornerTear, 'bottom', 4.5)

function tearPath(profile: TearPoint[], side: 'top' | 'bottom' | 'left' | 'right', inset: number, fiberVariation = 0) {
	const vertical = side === 'left' || side === 'right'
	const points = profile.flatMap(([position, offset], index) => {
		const next = profile[index + 1]
		const point = (along: number, across: number) => {
			const fiberOffset = fiberVariation * (0.65 * Math.sin(along * 0.41) + 0.35 * Math.cos(along * 0.87))
			const positionAlongEdge = `${along.toFixed(2)}%`
			const center = vertical ? positionAlongEdge : '50%'
			const boundary = `calc(${center} + ${across.toFixed(2)} * var(--tear-unit) + ${(inset + fiberOffset).toFixed(2)}px)`
			return vertical ? `${boundary} ${positionAlongEdge}` : `${positionAlongEdge} ${boundary}`
		}
		if (!next) return [point(position, offset)]

		// Use fixed irregular fibers so the server and browser draw the same tear.
		return [
			point(position, offset),
			point(position + (next[0] - position) * 0.29, offset * 0.71 + next[1] * 0.29 + Math.sin(index * 17) * 4),
			point(position + (next[0] - position) * 0.62, offset * 0.38 + next[1] * 0.62 + Math.cos(index * 23) * 5),
		]
	})

	switch (side) {
		case 'top':
			return `polygon(0 0, 100% 0, ${points.reverse().join(', ')})`
		case 'bottom':
			return `polygon(${points.join(', ')}, 100% 100%, 0 100%)`
		case 'left':
			return `polygon(0 0, ${points.join(', ')}, 0 100%)`
		case 'right':
			return `polygon(100% 0, 100% 100%, ${points.reverse().join(', ')})`
	}
}

const panels = {
	top: {
		'--paper-shape': tearPath(horizontalTear, 'top', 1),
		'--paper-surface': tearPath(horizontalTear, 'top', -21, 10),
	},
	bottom: {
		'--paper-shape': tearPath(horizontalTear, 'bottom', -1),
		'--paper-surface': tearPath(horizontalTear, 'bottom', 19, -10),
	},
	left: {
		'--paper-shape': tearPath(verticalTear, 'left', 1),
		'--paper-surface': tearPath(verticalTear, 'left', -21, 10),
	},
	right: {
		...cornerTearPath(fallenAngelTear, 'top', -4.5),
		'--paper-shape': tearPath(verticalTear, 'right', -1),
		'--paper-surface': tearPath(verticalTear, 'right', 19, -10),
	},
} satisfies Record<string, Record<string, string>>

export default function PreloaderCurtains() {
	return (
		<div aria-hidden="true">
			<svg className="absolute size-0" focusable="false">
				<defs>
					<filter id="preloader-title-ink" x="-5%" y="-10%" width="110%" height="120%">
						<feTurbulence
							type="fractalNoise"
							baseFrequency="0.65"
							numOctaves="3"
							seed="12"
							result="grain"
						/>
						<feColorMatrix
							in="grain"
							type="matrix"
							values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1.5 0 0 0 -0.25"
							result="inkGrain"
						/>
						<feComposite in="SourceGraphic" in2="inkGrain" operator="in" result="ink" />
						<feDisplacementMap in="ink" in2="grain" scale="0.6" xChannelSelector="R" yChannelSelector="G" />
					</filter>
					<filter id="preloader-paper-fibers" colorInterpolationFilters="sRGB">
						<feTurbulence
							type="fractalNoise"
							baseFrequency="0.17"
							numOctaves="3"
							seed="17"
							result="grain"
						/>
						<feDisplacementMap
							in="SourceGraphic"
							in2="grain"
							scale="9"
							xChannelSelector="R"
							yChannelSelector="G"
						/>
					</filter>
					<filter id="preloader-grape-sticker" colorInterpolationFilters="sRGB">
						<feMorphology in="SourceAlpha" operator="dilate" radius="3" result="expanded" />
						<feFlood floodColor="#fffdf5" />
						<feComposite in2="expanded" operator="in" result="outline" />
						<feComposite in="SourceGraphic" in2="outline" operator="over" />
					</filter>
					<filter id="preloader-landmark-sticker" colorInterpolationFilters="sRGB">
						<feMorphology in="SourceAlpha" operator="dilate" radius="5" result="expanded" />
						<feFlood floodColor="#fffdf5" />
						<feComposite in2="expanded" operator="in" result="outline" />
						<feTurbulence type="fractalNoise" baseFrequency="0.12" numOctaves="2" seed="7" result="grain" />
						<feDisplacementMap
							in="outline"
							in2="grain"
							scale="5"
							xChannelSelector="R"
							yChannelSelector="G"
							result="roughOutline"
						/>
						<feComposite in="SourceGraphic" in2="roughOutline" operator="over" />
					</filter>
				</defs>
			</svg>
			<div className={`${styles.leftRight} absolute inset-0`}>
				<div className={styles.panel} style={panels.left as CSSProperties}>
					<div className={styles.adamCorner} style={adamCorner as CSSProperties}>
						<div className={styles.paper} />
					</div>
					<div className={styles.paper}>
						<DailyNoiseOverlay
							className={`${styles.surface} ${styles.vintageBase} absolute w-full [&>span]:bg-size-[240px_auto] [&>span]:bg-repeat`}
							noise={{ overlay: 100, opacity: 0.2, blendMode: 'normal' }}
						/>
					</div>
				</div>
				<div className={styles.panel} style={panels.right as CSSProperties}>
					<div className={styles.upperCornerArtwork}>
						<div className={styles.upperCorner} />
					</div>
					<div className={styles.characterGlow} />
					<div className={styles.paper}>
						<DailyNoiseOverlay
							className={`${styles.surface} ${styles.vintageBase} absolute w-full [&>span]:bg-size-[240px_auto] [&>span]:bg-repeat`}
							noise={{ overlay: 100, opacity: 0.2, blendMode: 'normal' }}
						>
							<div className={`${styles.upperCorner} ${styles.upperCornerEdge}`} />
						</DailyNoiseOverlay>
					</div>
				</div>
			</div>
			<div className={`${styles.topBottom} absolute inset-0`}>
				<div className={styles.panel} style={panels.top as CSSProperties}>
					<div className={styles.paper}>
						<DailyNoiseOverlay
							className={`${styles.surface} absolute w-full [&>span]:bg-size-[240px_auto] [&>span]:bg-repeat`}
							noise={{ overlay: 100, opacity: 0.5, blendMode: 'normal' }}
						/>
					</div>
					<div className="absolute inset-x-4 top-[24dvh] z-10 mx-auto w-fit max-w-full -translate-y-1/2 text-[#262626]">
						<p className="font-playfair font-semibold mb-1 text-[clamp(1rem,2.3vmin,1.75rem)] leading-tight">
							A personal journal
						</p>
						<p className="font-yeseva text-center text-[clamp(2.65rem,12vmin,8.75rem)] leading-[0.88] font-medium tracking-[-0.065em] whitespace-nowrap italic">
							Stephen{' '}
							<span className="text-brand/25 relative inline-block">
								Daily
								<span
									aria-hidden="true"
									className="text-brand pointer-events-none absolute inset-0 mix-blend-multiply"
									style={{ filter: 'url("#preloader-title-ink")' }}
								>
									Daily
								</span>
							</span>
						</p>
						<p className="font-playfair font-semibold mt-2 text-right text-[clamp(0.9375rem,2.2vmin,1.625rem)] leading-snug">
							Notes on{' '}
							<em className="font-(family-name:--font-grape-nuts) font-extralight text-[1.45em] leading-none text-[#a05639] not-italic">
								design
							</em>
							, code, and everyday life.
						</p>
					</div>
				</div>
				<div className={`${styles.panel} ${styles.lowerPanel}`} style={panels.bottom as CSSProperties}>
					<div className={styles.paper}>
						<DailyNoiseOverlay
							className={`${styles.surface} ${styles.landmarkBase} absolute w-full [&>span]:bg-size-[240px_auto] [&>span]:bg-repeat`}
							noise={{ overlay: 100, opacity: 0.5, blendMode: 'normal' }}
						/>
					</div>
				</div>
			</div>
		</div>
	)
}
