import { NewsGrid } from '@repo/stephen-ui/daily-components'
import Image from 'next/image'
import layout from '../hero-carousel/hero-carousel.module.css'
import styles from './hero-section-v1.module.css'

export default function HeroSectionV1() {
	return (
		<NewsGrid>
			<NewsGrid.Section className={`col-start-1 col-end-13 ${layout.frame} ${styles.hero}`}>
				<svg aria-hidden="true" focusable="false" className="absolute size-0">
					<filter id="hero-portrait-outline" colorInterpolationFilters="sRGB">
						<feMorphology in="SourceAlpha" operator="dilate" radius="5" result="expanded" />
						<feFlood floodColor="#fffdf5" />
						<feComposite in2="expanded" operator="in" result="outline" />
						<feTurbulence
							type="fractalNoise"
							baseFrequency="0.14"
							numOctaves="2"
							seed="17"
							result="noise"
						/>
						<feDisplacementMap
							in="outline"
							in2="noise"
							scale="8"
							xChannelSelector="R"
							yChannelSelector="G"
							result="roughOutline"
						/>
						<feComposite in="SourceGraphic" in2="roughOutline" operator="over" />
					</filter>
				</svg>
				<figure className={styles.leftArtwork} data-hero-preload>
					<Image
						src="/assets/images/hero/02/bg-cloudy-hillside-garden-landscape.png"
						alt=""
						fill
						sizes="100vw"
						className={styles.leftImage}
					/>
					<div className={styles.skyTexture} aria-hidden="true">
						<Image
							src="/assets/images/textures/sky-with-lot-noise.png"
							alt=""
							fill
							sizes="100vw"
							className="object-cover"
						/>
					</div>
					<Image
						src="/assets/images/avt/edited/me_21.png"
						alt="Portrait of Stephen"
						width={941}
						height={1672}
						sizes="100vw"
						className={`${styles.leftImage} ${styles.leftPortrait}`}
					/>
				</figure>
				<div className={styles.titleColumn}>
					<h1 className={`font-heathergreen text-foreground/65 ${styles.artworkLocation}`}>
						Stephen Daily
						<span
							aria-hidden="true"
							className="text-foreground/90 absolute inset-0 mix-blend-multiply dark:mix-blend-normal"
							style={{ filter: 'url("#preloader-title-ink")' }}
						>
							Stephen Daily
						</span>
					</h1>
				</div>
			</NewsGrid.Section>
		</NewsGrid>
	)
}
