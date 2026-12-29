import Script from "next/script";

const GA_ID = "G-ZF7EGZ23PP";

/**
 * Google Analytics (GA4). Only in the live Vercel build, so local work and preview links are not counted as visitors.
 * It loads last, when the browser is idle, so it never slows the page down. GA4 itself counts moves between pages (enhanced measurement).
 */
export function GoogleAnalytics() {
  if (process.env.VERCEL_ENV !== "production") return null;
  return (
    <>
      <Script id="ga-src" src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="lazyOnload" />
      <Script id="ga-init" strategy="lazyOnload">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_ID}');`}
      </Script>
    </>
  );
}
