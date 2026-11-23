import { BlogPostCardV2 } from '@repo/stephen-ui/daily-components'
import { formatPostDate, getPostHref, type TopicPost } from '@/views/topics.page/data'

export function PostList({ posts }: { posts: TopicPost[] }) {
	if (posts.length === 0) {
		return <p className="px-4 py-10 text-sm text-muted-foreground">No published posts yet.</p>
	}

	return (
		<ul className="grid grid-cols-1 gap-4 p-2 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
			{posts.map((entry) => {
				const href = getPostHref(entry)

				return (
					<li key={href} className="min-w-0">
						<BlogPostCardV2
							href={href}
							imageSrc={entry.post.cover ?? '/assets/images/fallback/02.png'}
							imageUnoptimized
							title={entry.post.title}
							description={entry.post.description}
							author={entry.post.author}
							readingTime={entry.post.metadata.readingTime}
							date={entry.post.createdAt}
							dateLabel={entry.post.createdAt ? formatPostDate(entry.post.createdAt) : undefined}
						/>
					</li>
				)
			})}
		</ul>
	)
}
