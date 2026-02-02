import Head from "next/head";
import { LocalBusinessSchema, GoogleAnalytics, CookieBanner, StickyCTA, Header, Footer } from "@/components/SiteComponents";
import { PrivacyPage } from "../components/Pages";

export default function Page() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Head>
        <title>Privacy & Cookies | Connected Security Specialists Ltd</title>
        <meta name="description" content="Privacy and cookies policy for Connected Security Specialists Ltd." />
      </Head>
      <GoogleAnalytics />
      <LocalBusinessSchema />
      <Header />
      <PrivacyPage />
      <Footer />
      <CookieBanner />
      <StickyCTA />
    </div>
  );
}
