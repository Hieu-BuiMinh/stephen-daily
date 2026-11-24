import { GridSeparator } from '@repo/stephen-ui/daily-components'
import { retroPost } from 'stephen-contents'
import PageViewContainer from '@/components/containers/page-view-container'
import { RetrospectiveTimeline } from './components/timeline'

export function RetrospectivePageView() {
	const posts = retroPost
		.filter((post) => post.published && post.retroType === 'MILESTONE')
		.sort((a, b) => b.milestone.localeCompare(a.milestone))

	return (
		<main>
			<PageViewContainer>
				<GridSeparator className="h-12 m-0" />
				<RetrospectiveTimeline posts={posts} />
			</PageViewContainer>
		</main>
	)
}
