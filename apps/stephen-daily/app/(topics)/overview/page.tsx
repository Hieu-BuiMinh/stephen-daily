import Signature from '@/components/signature'
import { getTopicPost } from '@/views/topics.page/data'
import { PostDetail } from '@/views/topics.page/pages/post-detail.page'
import { notFound } from 'next/navigation'

const entry = getTopicPost({ collection: 'others', type: 'single', id: 'a71f3d38-48db-4d6f-873e-531ac25f3c54' })

export function generateMetadata() {
	if (!entry) notFound()

	return { title: `${entry.post.title} | Stephen Daily`, description: entry.post.description }
}

export default function OverviewPage() {
	if (!entry) notFound()

	return (
		<>
			<PostDetail entry={entry} />
			<div className="ml-auto max-w-56 px-4 pb-10 text-center">
				<p>All the best,</p>
				<Signature aria-hidden="true" stroke="currentColor" className="mx-auto h-28 w-full text-brand-text" />
				<p>Stephen 🪶</p>
			</div>
		</>
	)
}
