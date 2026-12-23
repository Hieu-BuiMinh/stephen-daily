import { DailyBaseImage, NewsGrid } from '@repo/stephen-ui/daily-components'
import Image from 'next/image'
import layout from '../hero-carousel/hero-carousel.module.css'
import { HERO_PHOTO_SIZES, heroPhotos } from './hero-photos'
import styles from './hero-section-v2.module.css'

export default function HeroSectionV2() {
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
				<div className={styles.polaroid} data-hero-preload>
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
				<div className={styles.photos}>
					{heroPhotos.map(({ src, title, description }) => (
						<figure key={src} className={styles.photo}>
							<div className={styles.thumbnail}>
								<DailyBaseImage
									src={src}
									alt={title}
									fill
									preview
									hideGrain
									sizes={HERO_PHOTO_SIZES}
									className="object-cover"
								/>
							</div>
							<figcaption className={styles.caption}>
								<p className="mb-1.5 font-semibold">{title}</p>
								<p>{description}</p>
							</figcaption>
						</figure>
					))}
					<p className={styles.caption}>
						I am the architect of my reality. I choose a universe that loves me, supports me, protects me,
						and aligns with every intention I set.
					</p>
				</div>
			</NewsGrid.Section>
		</NewsGrid>
	)
}
