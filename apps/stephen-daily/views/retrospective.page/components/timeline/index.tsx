import { DailyNoiseOverlay } from '@repo/stephen-ui/daily-components'
import type { RetroPost } from 'stephen-contents/types'
import { TimelineIntro } from './timeline-intro'
import { TimelineItem } from './timeline-item'

export function RetrospectiveTimeline({ posts }: { posts: RetroPost[] }) {
	const postsByYear = new Map<string, RetroPost[]>()

	for (const post of posts) {
		const year = post.milestone.slice(0, 4)
		const group = postsByYear.get(year)
		if (group) group.push(post)
		else postsByYear.set(year, [post])
	}

	return (
		<div className="grid min-w-0 grid-cols-1 px-4 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
			<TimelineIntro years={Array.from(postsByYear.keys())} />
			<div className="relative flex min-w-0 flex-col gap-10 py-6 lg:py-12 lg:pl-4">
				<DailyNoiseOverlay
					aria-hidden="true"
					className="pointer-events-none absolute inset-y-0 -right-4 left-0 isolate hidden w-auto max-w-none bg-brand/10 lg:block [&>span]:bg-size-[85%_auto] [&>span]:bg-repeat dark:[&>span]:invert"
					noise={{ overlay: 100, opacity: 0.4, blendMode: 'normal' }}
				/>
				<div
					aria-hidden="true"
					className="pointer-events-none absolute inset-y-0 -left-1 hidden w-3 -translate-x-1/2 bg-black/10 lg:block dark:bg-white/20"
					style={{
						maskImage:
							'repeating-linear-gradient(black 0 2.5px, transparent 2.5px 25px), repeating-linear-gradient(black 0 2.5px, transparent 2.5px 5px)',
						maskSize: '100% 100%, 8px 100%',
						maskPosition: 'center',
						maskRepeat: 'no-repeat',
					}}
				/>
				{Array.from(postsByYear, ([year, group]) => (
					<section key={year} id={`year-${year}`} className="relative scroll-mt-24">
						<div className="contents lg:absolute lg:inset-y-0 lg:right-full lg:mr-8 lg:block">
							<h2 className="sticky top-(--navbar-height) z-10 mb-4 bg-background/95 font-playfair text-2xl leading-tight font-bold tracking-tight text-foreground tabular-nums lg:mb-0 lg:bg-transparent">
								<a
									href={`#year-${year}`}
									className="inline-flex items-center gap-3 hover:text-foreground"
								>
									{year}
									<span
										aria-hidden="true"
										className="h-0.5 w-6 mt-2 shrink-0 rounded-full bg-black/10 dark:bg-white/20"
									/>
								</a>
							</h2>
						</div>
						<div className="space-y-10">
							{group.map((post) => (
								<TimelineItem key={post.id} post={post} />
							))}
						</div>
					</section>
				))}
			</div>
		</div>
	)
}
