import Head from "next/head";
import { HomePage, LocalBusinessSchema, GoogleAnalytics, CookieBanner, StickyCTA } from "../components/SiteComponents";

export default function Home() {
  return (
    <>
      <Head>
        <title>Connected Security Specialists Ltd | CCTV, Access Control, AV & Networking</title>
        <meta
          name="description"
          content="Audio visual, networking and security installation & maintenance for residential and commercial clients. CCTV, access control, WiFi, structured cabling and AV."
        />
      </Head>
      <GoogleAnalytics />
      <LocalBusinessSchema />
      <HomePage />
      <CookieBanner />
      <StickyCTA />
    </>
  );
}
