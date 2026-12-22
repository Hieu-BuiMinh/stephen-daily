import { BlogPostCardV3 } from '@repo/stephen-ui/daily-components'
import { formatPostDate, getPostHref, type TopicPost } from '@/views/topics.page/data'
import styles from './post-list.module.css'

export function PostList({ posts, flushBottom }: { posts: TopicPost[]; flushBottom?: boolean }) {
	if (posts.length === 0) {
		return <p className="px-4 py-10 text-sm text-muted-foreground">No published posts yet.</p>
	}

	return (
		<ul className={styles.grid} data-flush-bottom={flushBottom || undefined}>
			{posts.map((entry) => {
				const { post } = entry
				const href = getPostHref(entry)
				return (
					<li key={href} className="min-w-0 p-3">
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
