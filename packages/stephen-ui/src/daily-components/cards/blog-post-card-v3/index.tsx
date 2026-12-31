import Image from 'next/image'
import Link from 'next/link'
import { cn } from '@repo/stephen-utils'
import { dayjs } from '@repo/stephen-utils/date-time'
import { DailyBaseImage } from '../../image'
import type { BlogPostCardV2Props } from '../blog-post-card-v2'

export type BlogPostCardV3Props = Omit<BlogPostCardV2Props, 'imageSrc'> & {
	imageSrc?: BlogPostCardV2Props['imageSrc']
}

export function BlogPostCardV3({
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
}: BlogPostCardV3Props) {
	const parsedDate = date ? dayjs.utc(date).locale('en') : undefined
	const publishedAt = parsedDate?.isValid() ? parsedDate : undefined

	return (
		<article
			{...props}
			data-slot="blog-post-card-v3"
			className={cn('@container relative flex h-full min-w-0 flex-col font-sans text-foreground', className)}
		>
			<header className="flex items-center gap-2">
				{publishedAt && (
					<time
						dateTime={date}
						className="flex w-[clamp(2.75rem,19%,4rem)] shrink-0 flex-col justify-center self-stretch border-r border-border px-1.5 py-1"
					>
						<span className="sr-only">{dateLabel ?? publishedAt.format('LL')}</span>
						<span
							aria-hidden="true"
							className="grid divide-y divide-border text-center text-[clamp(0.75rem,6cqw,1rem)] leading-none font-bold tabular-nums [&>span]:py-0.5"
						>
							<span>{publishedAt.format('YYYY')}</span>
							<span>{publishedAt.format('MM')}</span>
							<span className="text-brand-text">{publishedAt.format('DD')}</span>
							<span className="uppercase">{publishedAt.format('ddd')}</span>
						</span>
					</time>
				)}
				<h3
					className={cn(
						'min-w-0 flex-1 py-2 pr-2 font-heathergreen text-[clamp(1.5rem,8.5cqw,2rem)] leading-tight font-normal wrap-anywhere @xs:pr-3',
						!publishedAt && 'pl-2 @xs:pl-3'
					)}
				>
					<Link
						href={href}
						className="outline-none after:absolute after:inset-0 after:z-10 hover:underline focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-ring"
					>
						{title}
					</Link>
				</h3>
			</header>
			<div className="flex min-w-0 flex-1 flex-col px-2 pt-2 pb-3 @xs:px-3">
				{description && (
					<p className="line-clamp-3 text-xs leading-relaxed wrap-anywhere text-muted-foreground">
						{description}
					</p>
				)}
				<div className="mt-auto flex flex-col">
					{imageSrc && (
						<div className="relative mt-2 aspect-video w-full max-w-56 overflow-hidden bg-muted">
							<DailyBaseImage
								src={imageSrc}
								alt=""
								fill
								hideGrain
								unoptimized={imageUnoptimized}
								className="object-cover"
								sizes="auto, 224px"
							/>
						</div>
					)}
					<footer className="pt-2 text-[0.6875rem] text-muted-foreground">
						<div className="flex flex-wrap items-center gap-x-2 gap-y-1">
							<span className="inline-flex min-w-0 items-center gap-2 wrap-anywhere">
								<Image
									src={author.avatar}
									alt=""
									width={20}
									height={20}
									className="size-5 shrink-0 object-cover"
								/>
								{author.name}
							</span>
							<span>{readingTime} min read</span>
						</div>
					</footer>
				</div>
			</div>
		</article>
	)
}
