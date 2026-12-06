import { MDXContent } from '@repo/stephen-ui/daily-components'
import type { RetroPost } from 'stephen-contents/types'

export function TimelineItem({ post }: { post: RetroPost }) {
	return (
		<article id={`post-${post.id}`} className="min-w-0 scroll-mt-24">
			<header className="space-y-3 border-b border-dashed border-muted-foreground/50 pb-3">
				<time dateTime={post.milestone} className="font-mono text-xs text-muted-foreground">
					{new Intl.DateTimeFormat('en', { dateStyle: 'long', timeZone: 'UTC' }).format(
						new Date(post.milestone)
					)}
				</time>
				<h3 className="font-heathergreen text-[2rem] leading-tight font-normal tracking-[0.025em] wrap-anywhere sm:text-[2.5rem]">
					<a href={`#post-${post.id}`} className="hover:underline">
						{post.title}
					</a>
				</h3>
				{post.description && (
					<p className="font-serif leading-relaxed text-muted-foreground italic">{post.description}</p>
				)}
			</header>
			<div
				data-mdx-body
				className="prose prose-stone mt-3 min-w-0 max-w-none font-sans wrap-anywhere prose-headings:font-serif dark:prose-invert [&_figure]:min-w-0 [&_figure]:max-w-full [&_iframe]:max-w-full [&_video]:max-w-full"
			>
				<MDXContent code={post.body} />
			</div>
		</article>
	)
}
