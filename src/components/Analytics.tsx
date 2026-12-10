import Script from "next/script";

/*
  Google Analytics 4 (property 568967554, stream roofingsystems.co).
  NEXT_PUBLIC_GA_ID overrides the measurement ID if it is ever set at build time.
*/
const GA_ID = "G-TD9ZNZSXJB";
export function Analytics() {
  const id = process.env.NEXT_PUBLIC_GA_ID || GA_ID;
  if (!id) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive" />
      <Script id="ga4" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${id}');`}
      </Script>
    </>
  );
}
