import Head from "next/head";
import { LocalBusinessSchema, GoogleAnalytics, CookieBanner, StickyCTA, Header, Footer } from "@/components/SiteComponents";
import { FAQPage } from "../components/Pages";

export default function Page() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Head>
        <title>FAQ | Connected Security Specialists Ltd</title>
        <meta name="description" content="Answers to common questions about CCTV, access control, networking and AV installations." />
      </Head>
      <GoogleAnalytics />
      <LocalBusinessSchema />
      <Header />
      <FAQPage />
      <Footer />
      <CookieBanner />
      <StickyCTA />
    </div>
  );
}
