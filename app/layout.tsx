import type { Metadata } from 'next'
import { ThemeProvider } from '@/components/theme-provider'
import '@fontsource-variable/manrope/index.css'
import '@fontsource-variable/space-grotesk/index.css'
import './globals.css'

export const metadata: Metadata = {
  title: 'Sunitha Sahaya Serin | Full Stack & Mobile Developer',
  description:
    'From a tattoo booking app to travel websites. Selected work, experiments and experience by Sunitha Sahaya Serin, based in Tamil Nadu.',
  authors: [{ name: 'Sunitha Sahaya Serin' }],
  icons: { icon: '/icon.svg?v=sp' },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
