export default function SchemaOrg() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: 'Bora Trincar',
    description: 'Programa completo de emagrecimento e transformação corporal com treinos em casa e nutrição personalizada',
    image: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://bora-trincar.vercel.app'}/og-image.jpg`,
    brand: {
      '@type': 'Brand',
      name: 'Bora Trincar',
    },
    offers: {
      '@type': 'Offer',
      url: process.env.NEXT_PUBLIC_CHECKOUT_URL || '#',
      priceCurrency: 'BRL',
      price: '397.00',
      availability: 'https://schema.org/InStock',
      seller: {
        '@type': 'Organization',
        name: 'Bora Trincar',
      },
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.9',
      reviewCount: '127',
    },
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}

