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
  Rubik_Mono_One,
  Rubik_Dirt,
  Rubik_Glitch,
  Lora,
} from 'next/font/google'
import './globals.css'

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
  title: 'Hue Medical',
  description: 'Hue Medical',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang='en'>
      <body
        className={`${oswald.variable} ${leagueSpartan.variable} ${nunitoSans.variable} ${robotoCondensed.variable} ${nobile.variable} ${inter.variable} ${poppins.variable} ${roboto.variable} ${robotoSlab.variable} ${rubik.variable}  ${lora.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  )
}
