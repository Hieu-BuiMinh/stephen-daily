import { MDXContent } from '@repo/stephen-ui/daily-components'
import { notFound } from 'next/navigation'
import { LunarTimeChart } from '.'
import { getTopicPost } from '@/views/topics.page/data'

const entry = getTopicPost({ collection: 'others', type: 'single', id: 'b6371c36-fb1e-4cc1-96bc-63e776ee54f8' })

export function getLunarTimeChartMetadata() {
	if (!entry) notFound()

	return { title: `${entry.post.title} | Stephen Daily`, description: entry.post.description }
}

export function LunarTimeChartView() {
	if (!entry) notFound()

	return (
		<>
			<LunarTimeChart initialTime={new Date().getTime()} />
			<div
				lang="vi"
				className="prose prose-sm prose-stone max-w-none border-t px-4 py-8 sm:px-8 dark:prose-invert"
			>
				<MDXContent code={entry.post.body} />
			</div>
		</>
	)
}
