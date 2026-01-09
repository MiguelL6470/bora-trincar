import type { Metadata } from 'next'
import { Inter, Poppins } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import SchemaOrg from '@/components/SchemaOrg'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-poppins',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://bora-trincar.vercel.app'),
  title: {
    default: 'Bora Trincar - Transforme Seu Corpo em Casa | Programa Completo de Emagrecimento',
    template: '%s | Bora Trincar',
  },
  description: 'Programa completo de emagrecimento e transformação corporal. Treinos em casa, nutrição personalizada e resultados garantidos. Comece sua jornada hoje!',
  keywords: ['emagrecimento', 'treino em casa', 'nutrição', 'transformação corporal', 'fitness', 'perda de peso', 'exercícios'],
  authors: [{ name: 'Bora Trincar' }],
  creator: 'Bora Trincar',
  publisher: 'Bora Trincar',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: '/',
    siteName: 'Bora Trincar',
    title: 'Bora Trincar - Transforme Seu Corpo em Casa',
    description: 'Programa completo de emagrecimento e transformação corporal. Treinos em casa, nutrição personalizada e resultados garantidos.',
    images: [
      {
        url: '/definaonomeemudeaqui.png', // Temporário - criar og-image.jpg (1200x630px)
        width: 1200,
        height: 630,
        alt: 'Bora Trincar - Transforme Seu Corpo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bora Trincar - Transforme Seu Corpo em Casa',
    description: 'Programa completo de emagrecimento e transformação corporal.',
    images: ['/definaonomeemudeaqui.png'], // Temporário - criar og-image.jpg (1200x630px)
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${poppins.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        <SchemaOrg />
      </head>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}

