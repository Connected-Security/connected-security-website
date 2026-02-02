import Head from "next/head";
import { LocalBusinessSchema, GoogleAnalytics, CookieBanner, StickyCTA, Header, Footer } from "@/components/SiteComponents";
import { ContactPage } from "../components/Pages";

export default function Page() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Head>
        <title>Contact | Connected Security Specialists Ltd</title>
        <meta name="description" content="Request a quote or book a site survey. Call, email or WhatsApp Connected Security Specialists Ltd." />
      </Head>
      <GoogleAnalytics />
      <LocalBusinessSchema />
      <Header />
      <ContactPage />
      <Footer />
      <CookieBanner />
      <StickyCTA />
    </div>
  );
}
