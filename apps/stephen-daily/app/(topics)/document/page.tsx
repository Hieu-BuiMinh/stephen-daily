import Link from 'next/link'
import { GridSeparator } from '@repo/stephen-ui/daily-components'
import { documents } from '@/views/document.page/data'
import { TopicPageHeader } from '@/views/topics.page/components/topic-page-header'

export const metadata = { title: 'Documentation | Stephen Daily' }

export default function DocumentsPage() {
	return (
		<>
			<TopicPageHeader
				title="Documentation"
				description="Browse the document collections by chapter."
				image={null}
			/>
			<GridSeparator className="m-0 h-12" />
			<ul className="grid divide-y border-b sm:grid-cols-3 sm:divide-x sm:divide-y-0">
				{documents.map(({ slug, title, posts }) => (
					<li key={slug} className="min-w-0">
						<Link href={`/document/${slug}`} className="block h-full p-5 hover:bg-muted/50 sm:p-8">
							<h2 className="font-serif text-2xl">{title}</h2>
							<p className="mt-2 text-sm text-muted-foreground">{posts.length} chapters</p>
						</Link>
					</li>
				))}
			</ul>
		</>
	)
}
