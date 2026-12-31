import { GridSeparator } from '@repo/stephen-ui/daily-components'
import { NuqsAdapter } from 'nuqs/adapters/next/app'
import { ShortSparks } from '@/views/short-sparks.page'
import { TopicPageHeader } from '@/views/topics.page/components/topic-page-header'

export const metadata = {
	title: 'Short Sparks | Stephen Daily',
	description: 'Videos worth sharing.',
}

export default function ShortSparksPage() {
	return (
		<>
			<TopicPageHeader title="Short Sparks" description={metadata.description} image={null} />
			<GridSeparator className="m-0 h-12" />
			<NuqsAdapter>
				<ShortSparks />
			</NuqsAdapter>
		</>
	)
}
