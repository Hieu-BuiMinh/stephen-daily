import { NewsGrid } from '@repo/stephen-ui/daily-components'
import Image from 'next/image'
import layout from '../hero-carousel/hero-carousel.module.css'
import styles from './hero-section-v1.module.css'

export default function HeroSectionV1() {
	return (
		<NewsGrid>
			<NewsGrid.Section className={`col-start-1 col-end-13 ${layout.frame} ${styles.hero}`}>
				<svg aria-hidden="true" focusable="false" className="absolute size-0">
					<filter id="hero-sticker-outline" colorInterpolationFilters="sRGB">
						<feMorphology in="SourceAlpha" operator="dilate" radius="5.5" result="expanded" />
						<feMorphology in="SourceAlpha" operator="dilate" radius="4" result="gap" />
						<feFlood floodColor="#fffdf5" />
						<feComposite in2="expanded" operator="in" result="solidOutline" />
						<feComposite in="solidOutline" in2="gap" operator="out" result="outline" />
						<feComposite in="SourceGraphic" in2="outline" operator="over" />
					</filter>
				</svg>
				<div className={styles.leftArtwork}>
					<Image
						src="/assets/images/avt/edited/me_20.png"
						alt="Portrait of Stephen"
						width={1066}
						height={1476}
						sizes="(min-width: 1024px) 50vw, 1px"
						className={styles.leftPortrait}
					/>
				</div>
				<div className={styles.polaroid}>
					<div className={styles.titleReveal}>
						<h1 className={`font-yeseva ${styles.title}`}>
							Stephen{' '}
							<span className="text-brand/25 relative inline-block">
								Daily
								<span
									aria-hidden="true"
									className="text-brand pointer-events-none absolute inset-0 mix-blend-multiply"
									style={{ filter: 'url("#preloader-title-ink")' }}
								>
									Daily
								</span>
							</span>
						</h1>
					</div>
					<div className={styles.viewfinder}>
						<Image
							src="/assets/images/avt/edited/me_18.png"
							alt="Stephen's shadow on the beach"
							width={1089}
							height={1445}
							unoptimized
							loading="eager"
							className={styles.portrait}
						/>
					</div>
				</div>
			</NewsGrid.Section>
		</NewsGrid>
	)
}
