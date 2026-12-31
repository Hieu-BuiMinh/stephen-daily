import Link from 'next/link'
import { notFound } from 'next/navigation'
import { documents } from '@/views/document.page/data'
import { getPostHref } from '@/views/topics.page/data'
import { PostDetail } from '@/views/topics.page/pages/post-detail.page'

type Props = { params: Promise<{ slug: string; id: string }> }

export function generateStaticParams() {
	return documents.flatMap(({ slug, posts }) => posts.map(({ post }) => ({ slug, id: post.id })))
}

export async function generateMetadata({ params }: Props) {
	const { slug, id } = await params
	const entry = documents.find((document) => document.slug === slug)?.posts.find(({ post }) => post.id === id)
	if (!entry) notFound()

	return {
		title: `${entry.post.title} | Stephen Daily`,
		description: entry.post.description,
		alternates: { canonical: getPostHref(entry) },
	}
}

export default async function DocumentChapterPage({ params }: Props) {
	const { slug, id } = await params
	const document = documents.find((item) => item.slug === slug)
	if (!document) notFound()

	const entry = document.posts.find(({ post }) => post.id === id)
	if (!entry) notFound()

	return (
		<>
			<nav aria-label="Document chapters" className="border-b px-4 py-3 text-sm sm:px-8">
				<Link href="/document" className="text-brand-text hover:underline">
					All documents
				</Link>
				<details className="mt-2">
					<summary className="cursor-pointer font-medium">{document.title} chapters</summary>
					<ul className="mt-3 space-y-4">
						{document.chapters.map(({ title, posts }) => (
							<li key={title}>
								<p className="font-medium">{title}</p>
								<ol className="mt-1 space-y-1 border-l pl-4">
									{posts.map((chapter) => (
										<li key={chapter.post.id}>
											<Link
												href={getPostHref(chapter)}
												aria-current={chapter.post.id === id ? 'page' : undefined}
												className="text-brand-text hover:underline aria-[current=page]:font-semibold"
											>
												{chapter.post.title}
											</Link>
										</li>
									))}
								</ol>
							</li>
						))}
					</ul>
				</details>
			</nav>
			<PostDetail entry={entry} />
		</>
	)
}
