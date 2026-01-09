import Hero from '@/components/Hero'
import Pricing from '@/components/Pricing'
import Testimonials from '@/components/Testimonials'
import WhatYouGet from '@/components/WhatYouGet'
import Bonuses from '@/components/Bonuses'
import FAQ from '@/components/FAQ'
import EmailCapture from '@/components/EmailCapture'
import Tracking from '@/components/Tracking'

export default function Home() {
  return (
    <>
      <Tracking />
      <Hero />
      <Pricing />
      <Testimonials />
      <WhatYouGet />
      <Bonuses />
      <EmailCapture 
        title="Garanta seu acesso exclusivo"
        subtitle="Cadastre seu email e seja notificado sobre novas turmas e promoções"
      />
      <FAQ />
    </>
  )
}

