import Link from 'next/link'
import { GridSeparator } from '@repo/stephen-ui/daily-components'
import { TopicPageHeader } from '@/views/topics.page/components/topic-page-header'
import { PostList } from '@/views/topics.page/components/post-list'
import { getPublishedPosts } from '@/views/topics.page/data'
import type { TypePageViewProps } from '@/views/topics.page/pages/type.page'

const franklinSubTexts = [
	{ title: 'Temperance', text: 'Eat and drink in moderation so you can stay clearheaded.' },
	{ title: 'Silence', text: 'Speak when your words can help someone, and avoid idle talk.' },
	{ title: 'Order', text: 'Give your belongings a place and your tasks a time.' },
	{ title: 'Resolution', text: 'Decide what you ought to do and follow through on it.' },
	{ title: 'Frugality', text: 'Spend where it benefits you or others, and avoid waste.' },
	{ title: 'Industry', text: 'Use your time for worthwhile work and cut out needless tasks.' },
	{ title: 'Sincerity', text: 'Avoid deception, think fairly, and speak honestly.' },
	{ title: 'Justice', text: 'Do no harm and give others what you owe them.' },
	{ title: 'Moderation', text: 'Avoid extremes and keep your response to an injury in proportion.' },
	{ title: 'Cleanliness', text: 'Keep your body, clothes, and home clean.' },
	{ title: 'Tranquillity', text: 'Stay calm over small setbacks and events you cannot avoid.' },
	{ title: 'Chastity', text: 'Exercise restraint in sexual matters and avoid harm to yourself or others.' },
	{ title: 'Humility', text: 'Follow the example of Jesus and Socrates.' },
].map(({ title, text }, index) => ({
	value: (
		<p className="font-sans text-muted-foreground">
			<strong className="mb-1 block text-left text-base text-foreground">
				{index + 1}. {title}
			</strong>
			{text}
		</p>
	),
}))

export function LifeHabitsPageView({ topic, group }: TypePageViewProps) {
	return (
		<>
			<div className="sm:pb-4">
				<TopicPageHeader
					title={group.title}
					description={topic.description}
					image={{ src: '/assets/images/hero/characters/benjamin-franklin.png', alt: 'Benjamin Franklin' }}
					subTexts={franklinSubTexts}
					actions={
						<Link href={`/topics/${topic.slug}`} className="text-sm text-brand-text">
							{topic.title} →
						</Link>
					}
				/>
			</div>
			<GridSeparator className="h-12 m-0" />
			<PostList posts={getPublishedPosts([topic], group.slug)} />
		</>
	)
}
