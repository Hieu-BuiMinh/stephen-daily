import PageViewContainer from '@/components/containers/page-view-container'
import AboutHeader from '@/views/about.page/components/header'
import { MDXContent } from '@repo/stephen-ui/daily-components'
import { about } from 'stephen-contents'

function StephenDailyAboutPageView() {
	return (
		<PageViewContainer>
			<main>
				<AboutHeader />
				<section className="px-4 py-8 sm:px-8 sm:py-12 pt-2!">
					<h2 className="mt-2 font-serif text-4xl leading-none tracking-tight sm:text-5xl">{about.title}</h2>
					<div
						data-mdx-body
						className="prose prose-stone mt-5 grid max-w-none grid-cols-1 items-start gap-x-6 gap-y-5 font-sans wrap-anywhere prose-headings:font-serif prose-h2:mt-0 prose-h2:[column-span:all] prose-p:text-justify lg:grid-cols-12 dark:prose-invert [&>section>p:first-child]:mt-0 [&>section>p:last-child]:mb-0 [&>section>figure+p]:mt-0 lg:[&>section]:columns-2 lg:[&>section]:gap-5"
					>
						<MDXContent code={about.body} />
					</div>
				</section>
			</main>
		</PageViewContainer>
	)
}

export default StephenDailyAboutPageView
