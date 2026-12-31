import { SectionHeaderSecondary } from '@repo/stephen-ui/daily-components'
import Link from 'next/link'
import { getPublishedPosts, topicCollections } from '@/views/topics.page/data'
import { PostList } from '@/views/topics.page/components/post-list'

function LatestArticlesSection() {
	const posts = getPublishedPosts(topicCollections.filter(({ slug }) => slug === 'dev'))
		.filter(({ type }) => type === 'post' || type === 'short')
		.slice(0, 4)

	return (
		<section aria-labelledby="latest-articles-title">
			<SectionHeaderSecondary
				titleId="latest-articles-title"
				title="Latest articles"
				subtitle="Recent stories and notes on design, technology, and everyday discoveries."
				actions={
					<Link href="/topics" className="text-xs text-brand-text">
						Explore articles →
					</Link>
				}
			/>
			<PostList flushBottom posts={posts} />
		</section>
	)
}

export default LatestArticlesSection
