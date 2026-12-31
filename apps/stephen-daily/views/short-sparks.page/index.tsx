'use client'

import { MdxVideo } from '@repo/stephen-ui/daily-components/mdx'
import { useQueryState } from 'nuqs'
import { shortSparksList } from './data'

const heights = [280, 320, 340, 380, 420, 450, 480, 520]

export function ShortSparks() {
	const [spark, setSpark] = useQueryState('spark')

	return (
		<ul className="columns-1 gap-3 p-4 sm:columns-3">
			{shortSparksList.map((video, index) => {
				let hash = 0
				for (const letter of video.id) {
					hash = letter.charCodeAt(0) + ((hash << 5) - hash)
				}
				const height = index === 0 ? 520 : heights[Math.abs(hash) % heights.length]!
				const poster =
					video.previewImage ??
					video.src
						.replace('/video/upload/', `/video/upload/so_${video.thumbnailTime ?? 1.5},w_640/`)
						.replace(/\.mp4$/, '.jpg')

				return (
					<li key={video.id} className="mb-3 break-inside-avoid">
						<MdxVideo
							src={video.src}
							previewImage={poster}
							description={video.description}
							width={480}
							height={height}
							className="my-0"
							open={video.id === spark}
							allowSharing
							onOpenChangeCallback={(open) => void setSpark(open ? video.id : null)}
						/>
					</li>
				)
			})}
		</ul>
	)
}
