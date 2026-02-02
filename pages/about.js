import Head from "next/head";
import { LocalBusinessSchema, GoogleAnalytics, CookieBanner, StickyCTA, Header, Footer } from "@/components/SiteComponents";
import { AboutPage } from "../components/Pages";

export default function Page() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Head>
        <title>About | Connected Security Specialists Ltd</title>
        <meta name="description" content="Learn about Connected Security Specialists Ltd — trusted installers for CCTV, networking, access control and AV." />
      </Head>
      <GoogleAnalytics />
      <LocalBusinessSchema />
      <Header />
      <AboutPage />
      <Footer />
      <CookieBanner />
      <StickyCTA />
    </div>
  );
}
