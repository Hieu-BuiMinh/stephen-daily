import type { ComponentProps } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { cn } from '@repo/stephen-utils'
import { DailyBaseImage, type DailyBaseImageProps } from '../../image'
import { DailyGrungeFrameContainer } from '../../overlays/grunge-frame-container'

export type BlogPostCardV2Props = Omit<ComponentProps<'article'>, 'title' | 'children'> & {
	title: string
	description?: string
	author: {
		name: string
		avatar: DailyBaseImageProps['src']
	}
	readingTime: number
	date?: string
	dateLabel?: string
	href: string
	imageSrc: DailyBaseImageProps['src']
	imageUnoptimized?: boolean
}

export function BlogPostCardV2({
	title,
	description,
	author,
	readingTime,
	date,
	dateLabel,
	href,
	imageSrc,
	imageUnoptimized,
	className,
	...props
}: BlogPostCardV2Props) {
	return (
		<article
			{...props}
			data-slot="blog-post-card-v2"
			className={cn('graph-paper relative flex h-full min-w-0 flex-col font-sans text-foreground', className)}
		>
			<DailyGrungeFrameContainer className="aspect-4/3 w-full">
				<DailyBaseImage
					src={imageSrc}
					alt=""
					fill
					unoptimized={imageUnoptimized}
					preview={false}
					className="object-cover"
					sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
				/>
			</DailyGrungeFrameContainer>
			<div data-slot="blog-post-card-v2-content" className="flex flex-1 flex-col gap-2 px-1 wrap-anywhere">
				<h3 className="line-clamp-2 px-3 font-heathergreen text-2xl leading-tight font-normal">
					<Link
						href={href}
						className="outline-none after:absolute after:inset-0 after:content-[''] hover:underline focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-ring"
					>
						{title}
					</Link>
				</h3>
				{description && (
					<p className="line-clamp-3 px-3 text-base leading-relaxed text-muted-foreground">{description}</p>
				)}
				<footer className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-2 p-3 font-sans text-xs leading-normal text-muted-foreground">
					<span className="inline-flex items-center gap-2 text-foreground">
						<Image
							src={author.avatar}
							alt=""
							width={32}
							height={32}
							className="size-8 shrink-0 rounded-full object-cover"
						/>
						<span>{author.name}</span>
					</span>
					{date && <time dateTime={date}>{dateLabel}</time>}
					<span>{readingTime} min read</span>
				</footer>
			</div>
		</article>
	)
}
