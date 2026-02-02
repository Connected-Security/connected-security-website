import Head from "next/head";
import { LocalBusinessSchema, GoogleAnalytics, CookieBanner, StickyCTA, Header, Footer } from "@/components/SiteComponents";
import { CaseStudiesPage } from "../components/Pages";

export default function Page() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Head>
        <title>Case Studies | Connected Security Specialists Ltd</title>
        <meta name="description" content="Examples of recent installations: CCTV, access control, networking and AV projects." />
      </Head>
      <GoogleAnalytics />
      <LocalBusinessSchema />
      <Header />
      <CaseStudiesPage />
      <Footer />
      <CookieBanner />
      <StickyCTA />
    </div>
  );
}
