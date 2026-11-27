'use client'

import * as React from 'react'
import { cn } from 'cn'
import { Progress as ProgressPrimitive } from 'radix-ui'

function Progress({
	className,
	indicatorClassName,
	value,
	max = 100,
	...props
}: React.ComponentProps<typeof ProgressPrimitive.Root> & { indicatorClassName?: string }) {
	return (
		<ProgressPrimitive.Root
			data-slot="progress"
			className={cn('relative h-2 w-full overflow-hidden rounded-full bg-primary/20', className)}
			value={value}
			max={max}
			{...props}
		>
			<ProgressPrimitive.Indicator
				data-slot="progress-indicator"
				className={cn('h-full w-full flex-1 bg-primary transition-all', indicatorClassName)}
				style={{ transform: `translateX(${((value ?? 0) / max - 1) * 100}%)` }}
			/>
		</ProgressPrimitive.Root>
	)
}

export { Progress }
