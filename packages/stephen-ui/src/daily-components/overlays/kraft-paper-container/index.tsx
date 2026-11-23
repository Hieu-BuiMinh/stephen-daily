'use client'

import { useEffect, useState, type ComponentProps } from 'react'
import Image from 'next/image'
import { cn } from '@repo/stephen-utils'

export type DailyKraftPaperContainerProps = ComponentProps<'div'> & {
	textureSrc?: string
	random?: boolean
	opacity?: number
	sizes?: string
}

export function DailyKraftPaperContainer({
	textureSrc,
	random = false,
	opacity = 1,
	sizes = '100vw',
	className,
	children,
	...props
}: DailyKraftPaperContainerProps) {
	const [randomSrc, setRandomSrc] = useState<string>()

	useEffect(() => {
		if (!random || textureSrc !== undefined || randomSrc !== undefined) return

		const frame = requestAnimationFrame(() => {
			const texture = String(Math.floor(Math.random() * 50) + 1).padStart(2, '0')
			setRandomSrc(`/assets/images/textures/kraft-paper/${texture}.webp`)
		})
		return () => cancelAnimationFrame(frame)
	}, [random, textureSrc, randomSrc])

	const src = textureSrc ?? (random ? randomSrc : '/assets/images/textures/kraft-paper/47.webp')

	return (
		<div
			{...props}
			data-slot="kraft-paper-container"
			className={cn('relative isolate bg-[#d5b48a] text-[#292016]', className)}
		>
			{src && (
				<Image
					src={src}
					alt=""
					fill
					sizes={sizes}
					style={{ opacity }}
					className="pointer-events-none -z-10 object-cover"
				/>
			)}
			{children}
		</div>
	)
}
