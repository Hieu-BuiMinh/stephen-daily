'use client'

import type { PropsWithChildren } from 'react'
import InitialPreloader from '@/components/initial-preloader'
import ThemeProvider from '@/components/providers/theme-provider'
import ReactQueryProvider from '@/components/providers/react-query-provider'

function AppProvider({ children }: PropsWithChildren) {
	return (
		<InitialPreloader>
			<ReactQueryProvider>
				<ThemeProvider>{children}</ThemeProvider>
			</ReactQueryProvider>
		</InitialPreloader>
	)
}

export default AppProvider
