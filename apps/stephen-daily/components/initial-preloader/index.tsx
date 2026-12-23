/* eslint-disable turbo/no-undeclared-env-vars */
'use client'

import { HERO_PHOTO_SIZES, heroPhotos } from '@/views/home.page/components/home-sections/heroes/02/hero-photos'
import { DailyProgressBar } from '@repo/stephen-ui/daily-components'
import { getImageProps } from 'next/image'
import {
	createContext,
	useContext,
	useEffect,
	useRef,
	useState,
	useSyncExternalStore,
	type PropsWithChildren,
} from 'react'
import styles from './initial-preloader.module.css'
import PreloaderCurtains from './preloader-curtains'

const MIN_PRELOADER_DURATION_MS = 700
const PROGRESS_STEP_MS = 8
const KEEP_PRELOADER_VISIBLE_IN_DEV = !true
const SHOW_ONLY_BACK_CURTAINS_IN_DEV = !true

const PRELOADER_IMAGES = [
	'/assets/images/bg/global.svg',
	'/assets/images/textures/noise/web/100.webp',
	'/assets/images/hero/sceneries/creation-of-adam/creation-of-adam-bg.png',
	'/assets/images/hero/sceneries/creation-of-adam/adam-layer.png',
	'/assets/images/hero/sceneries/creation-of-adam/god-layer.png',
	'/assets/images/vintage/creation-of-adam/renaissance-sky-overlay.webp',
	'/assets/images/vintage/creation-of-adam/apples.webp',
	'/assets/images/vintage/creation-of-adam/fallen-angel.webp',
	'/assets/images/vintage/creation-of-adam/god-glow.webp',
	'/assets/images/vintage/vibrant-vineyard-02/5.webp',
]

const UPCOMING_HERO_IMAGES = [
	'/assets/images/avt/polaroids/polaroid-14.png',
	'/assets/images/avt/edited/me_18.png',
	'/assets/images/textures/sky-with-lot-noise.png',
	'/assets/images/hero/03/hero-bg-v1.png',
	'/assets/images/hero/03/bitexco-tower.png',
	'/assets/images/hero/04/hero-bg-v2.png',
	'/assets/images/hero/04/hero-subbg-v2.png',
	'/assets/images/hero/04/vietnam-quoc-tu.png',
	'/assets/images/hero/05/hero-bg-v3.png',
	'/assets/images/hero/05/saigon%20notre-dame-basilica.png',
]

const PreloaderFinishedContext = createContext(true)

export function usePreloaderFinished() {
	return useContext(PreloaderFinishedContext)
}

function subscribeToPageLoad(onLoad: () => void) {
	window.addEventListener('load', onLoad, { once: true })
	return () => window.removeEventListener('load', onLoad)
}

function isPageLoaded() {
	return document.readyState === 'complete'
}

export default function InitialPreloader({ children }: PropsWithChildren) {
	const pageLoaded = useSyncExternalStore(subscribeToPageLoad, isPageLoaded, () => false)
	const [minimumTimeElapsed, setMinimumTimeElapsed] = useState(false)
	const [imageProgress, setImageProgress] = useState(0)
	const [finished, setFinished] = useState(false)
	const screenRef = useRef<HTMLDivElement>(null)
	const showOnlyBackCurtains = process.env.NODE_ENV === 'development' && SHOW_ONLY_BACK_CURTAINS_IN_DEV
	const keepVisible =
		showOnlyBackCurtains || (process.env.NODE_ENV === 'development' && KEEP_PRELOADER_VISIBLE_IN_DEV)
	const ready = !keepVisible && pageLoaded && minimumTimeElapsed && imageProgress === 99
	const progress = ready ? 100 : imageProgress

	useEffect(() => {
		const timer = window.setTimeout(() => setMinimumTimeElapsed(true), MIN_PRELOADER_DURATION_MS)
		return () => window.clearTimeout(timer)
	}, [])

	useEffect(() => {
		const isHome = window.location.pathname === '/'
		const images = PRELOADER_IMAGES.map((src) => {
			const image = new Image()
			image.src = src
			return image
		})

		if (isHome) {
			for (const image of document.querySelectorAll<HTMLImageElement>('[data-hero-preload] img')) {
				if (image.getClientRects().length === 0) continue
				// Let the browser load the responsive source used by the visible hero.
				image.loading = 'eager'
				images.push(image)
			}
		}

		let completed = 0
		let displayed = 0
		const onImageSettled = () => {
			completed += 1
		}

		for (const image of images) {
			// A failed image must not keep the curtain closed.
			void image.decode().then(onImageSettled, onImageSettled)
		}

		const timer = window.setInterval(() => {
			const target = Math.floor((completed / images.length) * 99)
			if (displayed >= target) return

			displayed += 1
			setImageProgress(displayed)
			if (displayed === 99) window.clearInterval(timer)
		}, PROGRESS_STEP_MS)

		return () => window.clearInterval(timer)
	}, [])

	useEffect(() => {
		if (!ready || window.location.pathname !== '/') return

		// Warm the remaining slides as the curtains open without holding the loading screen for them.
		for (const src of UPCOMING_HERO_IMAGES) {
			const image = new Image()
			image.fetchPriority = 'low'
			image.src = src
		}

		for (const { src, title } of heroPhotos) {
			const { props } = getImageProps({ src, alt: title, fill: true, sizes: HERO_PHOTO_SIZES })
			const image = new Image()
			image.fetchPriority = 'low'
			image.sizes = HERO_PHOTO_SIZES
			image.srcset = props.srcSet ?? ''
			image.src = props.src
		}
	}, [ready])

	useEffect(() => {
		const screen = screenRef.current
		if (!ready || !screen) return

		let active = true
		// The screen's visibility transition ends after both pairs of curtains open.
		void Promise.allSettled(screen.getAnimations().map((animation) => animation.finished)).then(() => {
			if (active) setFinished(true)
		})

		return () => {
			active = false
		}
	}, [ready])

	return (
		<>
			<div
				ref={screenRef}
				className={styles.screen}
				data-ready={ready}
				data-back-curtains-only={showOnlyBackCurtains}
				aria-hidden={ready}
			>
				<PreloaderCurtains />
				{!showOnlyBackCurtains && (
					<div className={styles.progress}>
						<DailyProgressBar
							value={progress}
							label="Loading page images"
							completeLabel="Page images loaded"
							showHeader={false}
						/>
					</div>
				)}
			</div>
			<div className={styles.content}>
				<PreloaderFinishedContext value={finished}>{children}</PreloaderFinishedContext>
			</div>
		</>
	)
}
