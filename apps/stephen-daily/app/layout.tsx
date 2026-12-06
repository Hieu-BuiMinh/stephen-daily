import type { Metadata } from 'next'
import { Yeseva_One } from 'next/font/google'
import localFont from 'next/font/local'
import AppProvider from '@/components/providers'
import './globals.css'

const geistSans = localFont({
	src: './fonts/GeistVF.woff',
	variable: '--font-geist-sans',
})
const geistMono = localFont({
	src: './fonts/GeistMonoVF.woff',
	variable: '--font-geist-mono',
})
const heathergreen = localFont({
	src: '../public/assets/fonts/SVN-Heathergreen.otf',
	variable: '--font-heathergreen',
	weight: '400',
	display: 'swap',
})
const yeseva = Yeseva_One({
	variable: '--font-yeseva',
	weight: '400',
	subsets: ['latin', 'vietnamese'],
	display: 'swap',
})

export const metadata: Metadata = {
	title: 'Stephen Daily',
	description: 'Stephen Daily',
}

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode
}>) {
	return (
		<html lang="en" suppressHydrationWarning>
			<body
				className={`${geistSans.variable} ${geistMono.variable} ${yeseva.variable} ${heathergreen.variable} text-fluid`}
				suppressHydrationWarning
			>
				<AppProvider>{children}</AppProvider>
			</body>
		</html>
	)
}
