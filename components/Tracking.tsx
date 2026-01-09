'use client'

import Script from 'next/script'

/**
 * Componente de Tracking para Marketing
 * 
 * Integra Google Tag Manager e Meta Pixel (Facebook Pixel)
 * 
 * Variáveis de ambiente necessárias:
 * - NEXT_PUBLIC_GTM_ID: ID do Google Tag Manager (ex: GTM-XXXXXXX)
 * - NEXT_PUBLIC_META_PIXEL_ID: ID do Meta Pixel (ex: 123456789012345)
 */
export default function Tracking() {
  const gtmId = process.env.NEXT_PUBLIC_GTM_ID
  const metaPixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID

  // Função para rastrear conversão no Meta Pixel
  const trackMetaEvent = (eventName: string, params?: Record<string, any>) => {
    if (typeof window !== 'undefined' && (window as any).fbq) {
      ;(window as any).fbq('track', eventName, params)
    }
  }

  // Expor função globalmente para uso em outros componentes
  if (typeof window !== 'undefined') {
    ;(window as any).trackMetaEvent = trackMetaEvent
  }

  return (
    <>
      {/* Google Tag Manager */}
      {gtmId && (
        <>
          <Script
            id="gtm-script"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `
                (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
                new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
                j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
                'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
                })(window,document,'script','dataLayer','${gtmId}');
              `,
            }}
          />
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
              height="0"
              width="0"
              style={{ display: 'none', visibility: 'hidden' }}
            />
          </noscript>
        </>
      )}

      {/* Meta Pixel */}
      {metaPixelId && (
        <Script
          id="meta-pixel"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              !function(f,b,e,v,n,t,s)
              {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};
              if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
              n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];
              s.parentNode.insertBefore(t,s)}(window, document,'script',
              'https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', '${metaPixelId}');
              fbq('track', 'PageView');
            `,
          }}
        />
      )}

      {/* Placeholder para desenvolvimento */}
      {!gtmId && !metaPixelId && process.env.NODE_ENV === 'development' && (
        <Script
          id="tracking-placeholder"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              console.log('[Tracking] Modo desenvolvimento - Placeholder ativo');
              window.dataLayer = window.dataLayer || [];
              window.fbq = function() {
                console.log('[Meta Pixel]', arguments);
              };
            `,
          }}
        />
      )}
    </>
  )
}

