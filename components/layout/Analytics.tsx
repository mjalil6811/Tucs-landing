import Script from "next/script";
import { brand } from "@/lib/brand";

/**
 * Tracking. Cada script se carga solo si su ID está configurado (lib/brand.ts):
 * - Google Tag Manager (gtmId): contenedor con GA4 adentro. Si está, tiene
 *   prioridad y NO se carga GA4 directo (evita contar todo dos veces).
 * - GA4 directo (ga4Id): alternativa sin GTM.
 * - Meta Pixel (metaPixelId).
 * Usa next/script "afterInteractive" para no penalizar la carga de la página.
 * Los eventos se envían con trackEvent() de lib/analytics.ts.
 */
export default function Analytics() {
  const { gtmId, ga4Id, metaPixelId } = brand.integrations;
  const useGa4Direct = !gtmId && !!ga4Id;

  return (
    <>
      {gtmId ? (
        <>
          <Script id="gtm-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              window.gtag = window.gtag || function(){dataLayer.push(arguments);};
              gtag('js', new Date());
              dataLayer.push({'gtm.start': new Date().getTime(), event: 'gtm.js'});
            `}
          </Script>
          <Script
            id="gtm"
            src={`https://www.googletagmanager.com/gtm.js?id=${gtmId}`}
            strategy="afterInteractive"
          />
        </>
      ) : null}

      {useGa4Direct ? (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${ga4Id}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${ga4Id}');
            `}
          </Script>
        </>
      ) : null}

      {metaPixelId ? (
        <Script id="meta-pixel" strategy="afterInteractive">
          {`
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
          `}
        </Script>
      ) : null}
    </>
  );
}
