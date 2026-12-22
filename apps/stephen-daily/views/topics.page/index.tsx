import Link from 'next/link'
import { GridSeparator } from '@repo/stephen-ui/daily-components'
import { TopicPageHeader } from '@/views/topics.page/components/topic-page-header'
import { getPublishedPosts, topicCollections } from './data'

export const topicsDescription = 'Engineering articles, reading notes, and personal stories.'

export function TopicsPageView() {
	return (
		<>
			<TopicPageHeader
				title="Topics"
				description={topicsDescription}
				image={{ alt: 'Jim Rohn', src: '/assets/images/hero/characters/jim-rohn.png' }}
				subTexts={[
					{
						value: (
							<p className="font-sans text-justify text-muted-foreground">
								<strong className="mb-1 block text-left text-base text-foreground">
									Work on yourself
								</strong>
								<q cite="https://www.jimrohn.com/">
									If you work hard on your job you can make a living, but if you work hard on yourself
									you can make a fortune.
								</q>
							</p>
						),
					},
					{
						value: (
							<p className="font-sans text-justify text-muted-foreground">
								<strong className="mb-1 block text-left text-base text-foreground">
									Change direction
								</strong>
								<q cite="https://www.jimrohn.com/about">
									You cannot change your destination overnight, but you can change your direction
									overnight.
								</q>
							</p>
						),
					},
					{
						value: (
							<p className="font-sans text-justify text-muted-foreground">
								<strong className="mb-1 block text-left text-base text-foreground">
									Design your own life
								</strong>
								<q cite="https://www.jimrohn.com/about/legacy">
									If you don’t design your own life plan, chances are you’ll fall into someone else’s
									plan.
								</q>
							</p>
						),
					},
				]}
			/>

			<GridSeparator className="h-12 m-0" />

			<ul className="mt-4 grid divide-y border-t border-border sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-3">
				{topicCollections.map((collection) => (
					<li
						key={collection.slug}
						className="border-border sm:border-b sm:max-lg:even:border-l lg:[&:not(:nth-child(3n+1))]:border-l"
					>
						<Link
							href={`/topics/${collection.slug}`}
							className="group block h-full p-6 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand"
						>
							<h2 className="font-serif text-2xl font-bold group-hover:text-brand-text">
								{collection.title}
							</h2>
							<p className="mt-3 text-sm text-muted-foreground">{collection.description}</p>
							<p className="mt-5 font-mono text-xs text-brand-text">
								{getPublishedPosts([collection]).length} published posts
							</p>
						</Link>
					</li>
				))}
			</ul>
		</>
	)
}
