import Script from 'next/script';

// GA4 property "www.anytime-soccer.com" (stream 2420415993).
// Enhanced measurement records client-side route changes as page views.
const GA_ID = 'G-JMDHWF8SR2';

export default function GoogleAnalytics() {
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      <Script id="ga4" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`}
      </Script>
    </>
  );
}
