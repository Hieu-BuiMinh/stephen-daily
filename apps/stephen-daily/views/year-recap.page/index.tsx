import PageViewContainer from '@/components/containers/page-view-container'
import { getPostHref, getPublishedPosts, yearRecapPosts } from '@/views/topics.page/data'
import Image from 'next/image'
import Link from 'next/link'
import styles from './year-recap.module.css'

const timeline = getPublishedPosts([{ posts: yearRecapPosts }])

export function YearRecapPageView() {
	return (
		<PageViewContainer>
			<div className={styles.poster}>
				<div className={styles.timeline}>
					<header className={styles.header}>
						<h1 className={`font-heathergreen uppercase ${styles.title}`}>Year in Review</h1>
						<p className="max-w-[36ch] text-sm leading-relaxed text-muted-foreground">
							The moments I want to remember, one year at a time.
						</p>
					</header>
					<ol>
						{timeline.map((entry) => {
							const { type: year, post } = entry
							const href = getPostHref(entry)
							return (
								<li key={href}>
									<Link href={href} aria-label={post.title} className={`group ${styles.entry}`}>
										<time dateTime={year} className={`font-heathergreen ${styles.year}`}>
											{year.slice(0, 2)}
											<wbr />
											{year.slice(2)}
										</time>
										{post.cover && (
											<div className={styles.photo}>
												<Image
													src={post.cover}
													alt=""
													fill
													sizes="(min-width: 768px) 36vw, 72vw"
													className="object-cover"
												/>
											</div>
										)}
										<div className={styles.caption}>
											<h2 className="font-heathergreen text-[clamp(1.6rem,4vw,3.5rem)] leading-none text-brand-text uppercase group-hover:underline group-focus-visible:underline">
												{post.title}
											</h2>
											<p className="mt-2 text-sm leading-relaxed text-muted-foreground">
												{post.description}
											</p>
										</div>
									</Link>
								</li>
							)
						})}
					</ol>
				</div>
			</div>
		</PageViewContainer>
	)
}
