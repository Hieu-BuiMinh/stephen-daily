'use client'

import KeaBird from '@/components/kea-bird'
import { DailyBaseImage, GridRow } from '@repo/stephen-ui/daily-components'
import Marquee from 'react-fast-marquee'
import { memoryPhotos } from './memory-photos'

export default function MemoriesCarousel() {
	const photos = memoryPhotos.map(({ src, title }) => (
		<li key={src} className="border-border relative h-32 w-44 shrink-0 border-r sm:h-44 sm:w-60">
			<DailyBaseImage
				src={src}
				alt={title}
				fill
				preview
				hideGrain
				sizes="(min-width: 640px) 240px, 176px"
				className="object-cover grayscale hover:grayscale-0"
			/>
		</li>
	))

	return (
		<GridRow className="relative">
			<ul aria-label="Photo memories" className="flex overflow-x-auto motion-safe:hidden">
				{photos}
			</ul>
			<div className="focus-within:[&_.rfm-marquee]:paused motion-reduce:hidden">
				<Marquee autoFill pauseOnHover speed={30}>
					<ul aria-label="Photo memories" className="flex">
						{photos}
					</ul>
				</Marquee>
			</div>
			<div className="absolute top-1/2 -right-6 z-20 size-44 -translate-y-1/2 sm:-right-10 sm:size-56 md:size-64 lg:size-72">
				<KeaBird className="rotate-3" />
			</div>
		</GridRow>
	)
}
