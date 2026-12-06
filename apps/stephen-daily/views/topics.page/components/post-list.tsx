import { BlogPostCardV3 } from '@repo/stephen-ui/daily-components'
import { formatPostDate, getPostHref, type TopicPost } from '@/views/topics.page/data'

export function PostList({ posts }: { posts: TopicPost[] }) {
	if (posts.length === 0) {
		return <p className="px-4 py-10 text-sm text-muted-foreground">No published posts yet.</p>
	}

	return (
		<ul className="grid grid-cols-1 gap-3 p-2 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5">
			{posts.map((entry) => {
				const { post } = entry
				const href = getPostHref(entry)
				return (
					<li key={href} className="min-w-0">
						<BlogPostCardV3
							href={href}
							imageSrc={post.cover}
							imageUnoptimized
							title={post.title}
							description={post.description}
							author={post.author}
							readingTime={post.metadata.readingTime}
							date={post.createdAt}
							dateLabel={post.createdAt ? formatPostDate(post.createdAt) : undefined}
						/>
					</li>
				)
			})}
		</ul>
	)
}
