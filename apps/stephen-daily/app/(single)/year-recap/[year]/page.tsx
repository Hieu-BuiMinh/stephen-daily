import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import PageViewContainer from '@/components/containers/page-view-container'
import { getPublishedPosts, yearRecapPosts } from '@/views/topics.page/data'
import { PostDetail } from '@/views/topics.page/pages/post-detail.page'

type Props = { params: Promise<{ year: string }> }

const posts = getPublishedPosts([{ posts: yearRecapPosts }])

export function generateStaticParams() {
	return posts.map(({ type }) => ({ year: type }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const { year } = await params
	const entry = posts.find(({ type }) => type === year)
	if (!entry) notFound()

	return { title: `${entry.post.title} | Stephen Daily`, description: entry.post.description }
}

export default async function YearRecapDetailPage({ params }: Props) {
	const { year } = await params
	const entry = posts.find(({ type }) => type === year)
	if (!entry) notFound()

	return (
		<PageViewContainer>
			<PostDetail entry={entry} />
		</PageViewContainer>
	)
}
