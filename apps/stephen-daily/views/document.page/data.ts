import { docPost } from 'stephen-contents'
import type { TopicPost } from '@/views/topics.page/data'

const iChingChapters = [
	'khai-niem-va-y-nghia',
	'am-duong',
	'ngu-hanh',
	'tu-tuong',
	'bat-quai',
	'8-cung-64-que-dich',
	'dung-than',
	'nguyen-than-ky-than-cuu-than',
	'64-que-dich',
]

export const documents = [
	{
		slug: 'tu-hoc-kinh-dich-tap-1',
		title: 'Tự Học Kinh Dịch',
		sections: [
			{ title: 'Tự Học Kinh Dịch Tập 1', directory: 'i-ching/tu-hoc-kinh-dich-tap-1' },
			{ title: 'Đại cương', directory: 'i-ching/dai-cuong' },
		],
	},
	{
		slug: 'huyen-khong-phi-tinh',
		title: 'Huyền Không Phi Tinh',
		sections: [{ title: 'Huyền Không Phi Tinh', directory: 'feng-shui/huyen-khong-phi-tinh' }],
	},
	{
		slug: 'the-financial-matrix',
		title: 'Financial Matrix',
		sections: [
			{ title: 'Lời nói đầu', directory: 'the-financial-matrix/00_foreword' },
			{ title: 'Introduction', directory: 'the-financial-matrix/01_introduction' },
			{ title: 'Banking and Money', directory: 'the-financial-matrix/02_banking_and_money' },
			{ title: 'Global Picture', directory: 'the-financial-matrix/03_global_picture' },
			{ title: 'Application and Future', directory: 'the-financial-matrix/04_application_and_future' },
			{ title: 'Strategic Blueprints', directory: 'the-financial-matrix/05_strategic_blueprints' },
		],
	},
].map(({ slug, title, sections }) => {
	const chapters = sections.map(({ title, directory }) => {
		const posts = docPost.filter((post) => post.published && post.slug.startsWith(`articles/doc/${directory}/`))

		if (directory === 'i-ching/tu-hoc-kinh-dich-tap-1') {
			posts.sort(
				(a, b) =>
					iChingChapters.indexOf(a.slug.slice(a.slug.lastIndexOf('/') + 1)) -
					iChingChapters.indexOf(b.slug.slice(b.slug.lastIndexOf('/') + 1))
			)
		} else {
			// The numbered companion chapter (04.1) follows chapter 04.
			posts.sort((a, b) => a.slug.replaceAll('_', '-').localeCompare(b.slug.replaceAll('_', '-'), 'en'))
		}

		return {
			title,
			posts: posts.map((post): TopicPost => ({ collection: 'document', type: slug, post })),
		}
	})

	return { slug, title, chapters, posts: chapters.flatMap(({ posts }) => posts) }
})
