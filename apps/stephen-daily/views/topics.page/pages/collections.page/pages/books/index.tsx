import Link from 'next/link'
import { TopicPageHeader } from '@/views/topics.page/components/topic-page-header'
import type { TopicCollection } from '@/views/topics.page/data'
import { CollectionPostGroups } from '@/views/topics.page/pages/collections.page'

const jimRohnSubTexts = [
	{
		title: 'Make time to read',
		text: 'Set aside time each day for a book. A regular reading habit gives new ideas room to take hold.',
	},
	{
		title: 'Read something challenging',
		text: 'Choose books that make you question what you already know and consider ideas you might otherwise miss.',
	},
	{
		title: 'Put ideas to work',
		text: 'Pick one idea from what you read and try it in your own life. Pay attention to what changes.',
	},
].map(({ title, text }) => ({
	value: (
		<p className="font-sans text-muted-foreground">
			<strong className="mb-1 block text-left text-base text-foreground">{title}</strong>
			{text}
		</p>
	),
}))

export function BooksCollectionPageView({ topic }: { topic: TopicCollection }) {
	return (
		<>
			<TopicPageHeader
				title={topic.title}
				description="“Miss a meal if you have to, but don’t miss a book.” — Jim Rohn"
				image={{ src: '/assets/images/hero/characters/jim-rohn.png', alt: 'Jim Rohn' }}
				subTexts={jimRohnSubTexts}
				actions={
					<Link href="/topics" className="text-sm text-brand-text">
						All topics →
					</Link>
				}
			/>
			<CollectionPostGroups topic={topic} />
		</>
	)
}
