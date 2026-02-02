import Head from "next/head";
import { LocalBusinessSchema, GoogleAnalytics, CookieBanner, StickyCTA, Header, Footer } from "@/components/SiteComponents";
import { CareersPage } from "../components/Pages";

export default function Page() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Head>
        <title>Careers | Connected Security Specialists Ltd</title>
        <meta name="description" content="Join our team. View opportunities and apply to Connected Security Specialists Ltd." />
      </Head>
      <GoogleAnalytics />
      <LocalBusinessSchema />
      <Header />
      <CareersPage />
      <Footer />
      <CookieBanner />
      <StickyCTA />
    </div>
  );
}
