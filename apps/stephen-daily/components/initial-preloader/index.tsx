/* eslint-disable turbo/no-undeclared-env-vars */
'use client'

import { useEffect, useState, useSyncExternalStore, type PropsWithChildren } from 'react'
import styles from './initial-preloader.module.css'
import PreloaderCurtains from './preloader-curtains'

const MIN_PRELOADER_DURATION_MS = 1000
const KEEP_PRELOADER_VISIBLE_IN_DEV = !true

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
	const keepVisible = process.env.NODE_ENV === 'development' && KEEP_PRELOADER_VISIBLE_IN_DEV
	const ready = !keepVisible && pageLoaded && minimumTimeElapsed

	useEffect(() => {
		const timer = window.setTimeout(() => setMinimumTimeElapsed(true), MIN_PRELOADER_DURATION_MS)
		return () => window.clearTimeout(timer)
	}, [])

	return (
		<>
			<div className={styles.screen} data-ready={ready} aria-hidden={ready}>
				<p className="sr-only" role="status">
					Loading page
				</p>
				<PreloaderCurtains />
			</div>
			<div className={styles.content}>{children}</div>
		</>
	)
}
