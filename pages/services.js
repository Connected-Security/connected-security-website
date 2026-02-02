import Head from "next/head";
import { LocalBusinessSchema, GoogleAnalytics, CookieBanner, StickyCTA, Header, Footer } from "@/components/SiteComponents";
import { ServicesPage } from "../components/Pages";

export default function Page() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Head>
        <title>Services | Connected Security Specialists Ltd</title>
        <meta name="description" content="Full range of security, networking and audio visual services for residential and commercial clients." />
      </Head>
      <GoogleAnalytics />
      <LocalBusinessSchema />
      <Header />
      <ServicesPage />
      <Footer />
      <CookieBanner />
      <StickyCTA />
    </div>
  );
}
