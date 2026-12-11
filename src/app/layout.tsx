import type { Metadata, Viewport } from 'next'
import { Hind_Siliguri, Inter, Space_Grotesk } from 'next/font/google'
import './globals.css'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { I18nProvider } from '@/components/I18nProvider'
import { MotionRoot } from '@/components/MotionRoot'
import { themeInitScript } from '@/lib/themeScript'
import en from '@/locales/en.json'
import { site } from '@/lib/site'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })
const grotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-grotesk', display: 'swap' })
const bangla = Hind_Siliguri({ subsets: ["bengali", "latin"], weight: ["400", "500", "600", "700"], variable: '--font-bangla', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: en.siteTitle, template: `%s | ${site.name}` },
  description: en.meta.home.description,
  openGraph: { title: site.name, description: en.meta.home.description, url: site.url, siteName: site.name, type: 'website' },
}

export const viewport: Viewport = {
  themeColor: [
    { color: '#f4f7f8' },
  ],
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${grotesk.variable} ${bangla.variable} antialiased`}>
      <head><script dangerouslySetInnerHTML={{ __html: themeInitScript }} /></head>
      <body className="flex min-h-screen flex-col">
        <I18nProvider>
          <Header />
          <main id="main" className="flex-1"><MotionRoot>{children}</MotionRoot></main>
          <Footer />
        </I18nProvider>
      </body>
    </html>
  )
}
