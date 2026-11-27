'use client'

import { cn } from '@repo/stephen-utils'
import { useId } from 'react'
import { Progress } from '../../../base/progress'
import styles from './progress-bar.module.css'

export type DailyProgressBarProps = {
	value: number | null
	max?: number
	label?: string
	pendingLabel?: string
	completeLabel?: string
	showHeader?: boolean
	className?: string
}

// Visual reference: https://www.interior.dev/docs/progress-bar
export function DailyProgressBar({
	value,
	max = 100,
	label = 'Progress',
	pendingLabel = 'Working',
	completeLabel = 'Complete',
	showHeader = true,
	className,
}: DailyProgressBarProps) {
	const labelId = useId()
	const limit = Number.isFinite(max) && max > 0 ? max : 100
	const current = value === null ? null : Math.min(limit, Math.max(0, value))
	const percent = Math.round(((current ?? 0) / limit) * 100)

	return (
		<div className={cn(styles.root, className)} data-pending={current === null}>
			{showHeader && (
				<div className={styles.header}>
					<span id={labelId} className={styles.label}>
						{label}
					</span>
					<span aria-hidden="true" className={styles.status}>
						<span className={styles.pending}>{pendingLabel}</span>
						<span className={styles.percent}>{percent}%</span>
					</span>
				</div>
			)}
			<div className={styles.track}>
				<Progress
					className={styles.bar}
					indicatorClassName={styles.indicator}
					value={current}
					max={limit}
					aria-labelledby={showHeader ? labelId : undefined}
					aria-label={showHeader ? undefined : label}
					getValueLabel={() => `${percent}%`}
				/>
			</div>
			<span aria-live="polite" className="sr-only">
				{current === limit ? completeLabel : current === null ? pendingLabel : ''}
			</span>
		</div>
	)
}
