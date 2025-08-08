import type {Metadata} from 'next'
import {
  Geist,
  Geist_Mono,
  League_Gothic,
  League_Spartan,
  Nunito_Sans,
  Roboto_Condensed,
  Oswald,
  Space_Grotesk,
  Nobile,
  Inter,
  Poppins,
  Roboto,
  Roboto_Slab,
  Rubik,
  Space_Mono,
  Lora,
} from 'next/font/google'
import './globals.css'
import {cn} from '@/lib/utils'

const space_mono = Space_Mono({
  subsets: ['latin'],
  weight: ['400', '700'],
  display: 'swap',
  variable: '--font-space-mono',
})

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

const leagueGothic = League_Gothic({
  variable: '--font-league-gothic',
  subsets: ['latin'],
})

const leagueSpartan = League_Spartan({
  variable: '--font-league-spartan',
  subsets: ['latin'],
})

const oswald = Oswald({
  variable: '--font-oswald',
  subsets: ['latin'],
})

const nunitoSans = Nunito_Sans({
  variable: '--font-nunito-sans',
  subsets: ['latin'],
})

const robotoCondensed = Roboto_Condensed({
  variable: '--font-roboto-condensed',
  subsets: ['latin'],
})

const spaceGrotesk = Space_Grotesk({
  variable: '--font-space-grotesk',
  subsets: ['latin'],
})

const nobile = Nobile({
  variable: '--font-nobile',
  subsets: ['latin'],
  weight: ['400', '500', '700'],
})

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
})

const poppins = Poppins({
  variable: '--font-poppins',
  subsets: ['latin'],
  weight: ['400', '500', '700'],
})

const roboto = Roboto({
  variable: '--font-roboto',
  subsets: ['latin'],
  weight: ['400', '500', '700'],
})

const robotoSlab = Roboto_Slab({
  variable: '--font-roboto-slab',
  subsets: ['latin'],
  weight: ['400', '500', '700'],
})

const rubik = Rubik({
  variable: '--font-rubik',
  subsets: ['latin'],
  weight: ['400', '500', '700'],
})

const lora = Lora({
  variable: '--font-lora',
  subsets: ['latin'],
  weight: ['400', '500', '700'],
})

export const metadata: Metadata = {
  title: {
    template: '%s | Hue Medical',
    default: 'Hue Medical - Mental Health & Addiction Management',
  },
  description:
    'Mental Health and Addiction Management. There will be help along the way.',
  openGraph: {
    title: 'Hue Medical',
    description:
      'Mental Health and Addiction Management. There will be help along the way.',
    url: 'https://hue-medical-landing-page.vercel.app/', // Replace with your actual domain
    siteName: 'Hue Medical',
    images: [
      {
        url: '/opengraph-image.png', // Automatically sourced from app/opengraph-image.png
        width: 800,
        height: 800,
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hue Medical',
    description:
      'Mental Health and Addiction Management. There will be help along the way.',
    images: ['/opengraph-image.png'], // Automatically sourced from app/opengraph-image.png
  },
  generator: 'v0.dev',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang='en' suppressHydrationWarning>
      {/* bg-gradient-to-br from-sage-900 via-black to-sage-800  */}
      <body
        className={cn(
          'min-h-screen text-sage-100 font-primary relative',
          `${oswald.variable} ${leagueSpartan.variable} ${nunitoSans.variable} ${robotoCondensed.variable} ${nobile.variable} ${inter.variable} ${space_mono.variable} ${poppins.variable} ${roboto.variable} ${robotoSlab.variable} ${rubik.variable}  ${lora.variable} antialiased`
        )}
      >
        {children}
      </body>
    </html>
  )
}
