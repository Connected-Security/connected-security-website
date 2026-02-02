import { motion } from "framer-motion";
import { Phone, Mail, MessageCircle, Shield, Wifi, Camera, Home, Building2 } from "lucide-react";

/** Replace /public/logo.png with your logo */
export function Header() {
  return (
    <header className="bg-slate-900 shadow-lg sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <img src="/logo.png" alt="Connected Security Specialists Ltd Logo" className="h-12 w-auto" />
          <span className="text-xl font-semibold">Connected Security Specialists Ltd</span>
        </div>
        <nav className="hidden md:flex gap-8">
          <a href="/services" className="hover:text-sky-400">Services</a>
          <a href="/case-studies" className="hover:text-sky-400">Case Studies</a>
          <a href="/about" className="hover:text-sky-400">About</a>
          <a href="/faq" className="hover:text-sky-400">FAQ</a>
          <a href="/contact" className="hover:text-sky-400">Contact</a>
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-slate-950 py-10 text-center text-slate-400">
      <p>© {new Date().getFullYear()} Connected Security Specialists Ltd. All rights reserved.</p>
      <p className="mt-2">
        <a className="hover:text-sky-400" href="/privacy">Privacy & Cookies</a>
      </p>
    </footer>
  );
}

export function StickyCTA() {
  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 bg-sky-500 text-white px-4 py-3 rounded-2xl flex gap-6 z-50 shadow-xl">
      <a href="tel:01202069129" className="font-semibold">Call</a>
      <a href="/contact" className="font-semibold">Free Survey</a>
      <a href="https://wa.me/447340680186" className="font-semibold">WhatsApp</a>
    </div>
  );
}

export function ServiceCard({ icon, title, text }) {
  return (
    <div className="bg-slate-900 p-8 rounded-2xl shadow-lg hover:shadow-xl transition">
      <div className="text-sky-500 mb-4">{icon}</div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-slate-300">{text}</p>
    </div>
  );
}

export function ContactCard({ icon, title, value, link }) {
  return (
    <a href={link} className="bg-slate-950 p-6 rounded-2xl shadow-lg hover:shadow-xl transition block">
      <div className="text-sky-500 mb-3">{icon}</div>
      <h4 className="font-semibold">{title}</h4>
      <p className="text-slate-300">{value}</p>
    </a>
  );
}

export function FunnelSection() {
  return (
    <div className="bg-gradient-to-r from-sky-600 to-sky-500 p-10 md:p-16 rounded-2xl mt-14 text-center text-white">
      <h2 className="text-3xl md:text-4xl font-bold mb-4">Protect Your Property Today</h2>
      <p className="mb-8 text-lg">Get a free consultation, instant quote, and expert advice from certified installers.</p>
      <div className="flex justify-center gap-4 flex-wrap">
        <a href="/contact" className="bg-white text-sky-600 px-8 py-4 rounded-xl font-semibold">Free Quote</a>
        <a href="https://wa.me/447340680186" className="border border-white px-8 py-4 rounded-xl font-semibold">WhatsApp Us</a>
      </div>
    </div>
  );
}

export function TrustBadges() {
  return (
    <div className="bg-slate-900 p-10 md:p-12 rounded-2xl mt-14">
      <h2 className="text-2xl font-semibold mb-6">Trusted & Certified</h2>
      <div className="grid md:grid-cols-4 gap-4 text-center text-slate-300">
        <div className="bg-slate-950 p-6 rounded-xl">GDPR Compliant</div>
        <div className="bg-slate-950 p-6 rounded-xl">Fully Insured</div>
        <div className="bg-slate-950 p-6 rounded-xl">Certified Installers</div>
        <div className="bg-slate-950 p-6 rounded-xl">UK Based Support</div>
      </div>
    </div>
  );
}

export function LeadMagnet() {
  return (
    <div className="bg-slate-900 p-10 md:p-12 rounded-2xl mt-14 text-center">
      <h2 className="text-2xl md:text-3xl font-bold mb-3">Free Security & AV Buying Guide</h2>
      <p className="text-slate-300 mb-6">Download our free guide to learn how to choose the right CCTV, networking and AV system for your property.</p>
      <form className="flex flex-col md:flex-row justify-center gap-4" onSubmit={(e)=>e.preventDefault()}>
        <input type="email" required placeholder="Enter your email" className="p-4 rounded-xl bg-slate-800 border border-slate-700 w-full md:w-96" />
        <button className="bg-sky-500 hover:bg-sky-600 px-8 py-4 rounded-xl">Download</button>
      </form>
      <p className="text-slate-400 text-sm mt-3">Tip: connect this form to Zapier / Mailchimp later.</p>
    </div>
  );
}

export function QuoteCalculator() {
  return (
    <div className="bg-slate-900 p-10 md:p-12 rounded-2xl mt-14">
      <h2 className="text-2xl md:text-3xl font-bold mb-4">Instant Quote Estimator</h2>
      <p className="text-slate-300 mb-6">Get a rough estimate in under 60 seconds.</p>
      <form className="grid md:grid-cols-2 gap-6" onSubmit={(e)=>e.preventDefault()}>
        <select className="p-4 rounded-xl bg-slate-800 border border-slate-700" defaultValue="">
          <option value="" disabled>Property Type</option>
          <option>Residential</option>
          <option>Commercial</option>
        </select>

        <select className="p-4 rounded-xl bg-slate-800 border border-slate-700" defaultValue="">
          <option value="" disabled>Service Needed</option>
          <option>CCTV</option>
          <option>Access Control</option>
          <option>Networking</option>
          <option>Audio Visual</option>
        </select>

        <input type="number" min="0" placeholder="Number of cameras / rooms / access points" className="p-4 rounded-xl bg-slate-800 border border-slate-700" />
        <input type="email" placeholder="Your Email" className="p-4 rounded-xl bg-slate-800 border border-slate-700" />

        <button className="md:col-span-2 bg-sky-500 hover:bg-sky-600 py-4 rounded-xl">Get Estimate</button>
      </form>
      <p className="text-slate-400 text-sm mt-3">Tip: we can wire this to email + CRM with Zapier.</p>
    </div>
  );
}

export function ReviewsSection() {
  return (
    <div className="bg-slate-950 p-10 md:p-12 rounded-2xl mt-14 text-center">
      <h2 className="text-2xl md:text-3xl font-bold mb-6">What Our Clients Say</h2>
      <div className="text-slate-400 mb-4">Replace this embed with your Google Business Profile reviews widget link once set up.</div>
      <iframe
        className="w-full h-[380px] rounded-xl border-0"
        loading="lazy"
        src="https://www.google.com/maps?q=United+Kingdom&output=embed"
        title="Google reviews map embed"
      />
    </div>
  );
}

export function BookingSection() {
  return (
    <div className="bg-slate-900 p-10 md:p-12 rounded-2xl mt-14">
      <h2 className="text-2xl md:text-3xl font-bold mb-4">Book a Free Site Survey</h2>
      <p className="text-slate-300 mb-6">Replace the Calendly link with yours when ready.</p>
      <iframe
        src="https://calendly.com/your-link"
        className="w-full h-[600px] border-0 rounded-xl"
        title="Booking"
      />
    </div>
  );
}

export function MapSection() {
  return (
    <div className="w-full h-[380px] rounded-2xl overflow-hidden shadow-lg mt-14">
      <iframe
        title="Company Location"
        className="w-full h-full border-0"
        loading="lazy"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
        src="https://www.google.com/maps?q=United+Kingdom&output=embed"
      />
    </div>
  );
}

export function LocalBusinessSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "SecurityService",
    name: "Connected Security Specialists Ltd",
    url: "https://connected-security.co.uk",
    telephone: "+441202069129",
    email: "info@connected-security.co.uk",
    areaServed: "GB",
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+441202069129",
      contactType: "customer service"
    }
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function GoogleAnalytics() {
  // Replace G-XXXXXXX with your GA4 Measurement ID
  return (
    <>
      <script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXX"></script>
      <script
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-XXXXXXX');
          `,
        }}
      />
    </>
  );
}

export function CookieBanner() {
  return (
    <div id="cookie-banner" className="fixed bottom-0 left-0 right-0 bg-slate-900 p-4 flex flex-col md:flex-row items-center justify-between z-50">
      <p className="text-slate-300 mb-2 md:mb-0">
        We use cookies to improve your experience and analyze website traffic. By continuing, you agree to our cookie policy.
      </p>
      <button
        onClick={() => {
          const el = document.getElementById("cookie-banner");
          if (el) el.style.display = "none";
        }}
        className="bg-sky-500 hover:bg-sky-600 px-6 py-2 rounded-xl"
      >
        Accept
      </button>
    </div>
  );
}

export function ContactQuickCards() {
  return (
    <div className="grid md:grid-cols-3 gap-8 mb-12">
      <ContactCard icon={<Phone className="h-8 w-8" />} title="Phone" value="01202 069129" link="tel:01202069129" />
      <ContactCard icon={<Mail className="h-8 w-8" />} title="Email" value="info@connected-security.co.uk" link="mailto:info@connected-security.co.uk" />
      <ContactCard icon={<MessageCircle className="h-8 w-8" />} title="WhatsApp" value="07340 680186" link="https://wa.me/447340680186" />
    </div>
  );
}

export function ContactForm() {
  return (
    <form
      className="bg-slate-950 p-8 rounded-2xl shadow-xl grid gap-6"
      onSubmit={async (e) => {
        e.preventDefault();
        const form = e.currentTarget;
        const formData = new FormData(form);
        const payload = Object.fromEntries(formData.entries());

        try {
          const res = await fetch("/api/contact", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          });
          const data = await res.json();
          if (data?.success) {
            alert("Thanks! We’ll be in touch shortly.");
            form.reset();
          } else {
            alert("Sorry—something went wrong. Please email info@connected-security.co.uk");
          }
        } catch (err) {
          alert("Sorry—something went wrong. Please email info@connected-security.co.uk");
        }
      }}
    >
      <input name="name" type="text" placeholder="Your Name" required className="p-4 rounded-xl bg-slate-800 border border-slate-700" />
      <input name="email" type="email" placeholder="Your Email" required className="p-4 rounded-xl bg-slate-800 border border-slate-700" />
      <input name="phone" type="tel" placeholder="Phone (optional)" className="p-4 rounded-xl bg-slate-800 border border-slate-700" />
      <textarea name="message" placeholder="How can we help you?" rows="4" required className="p-4 rounded-xl bg-slate-800 border border-slate-700" />
      <button type="submit" className="bg-sky-500 hover:bg-sky-600 text-white py-4 rounded-2xl">Send Message</button>
      <p className="text-slate-400 text-sm">By submitting, you agree to be contacted about your enquiry.</p>
    </form>
  );
}

export function HomePage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Header />

      <section className="bg-gradient-to-br from-slate-900 to-slate-950">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-7xl mx-auto px-6 py-24 md:py-32 text-center"
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Audio Visual, Networking & Security Solutions You Can Trust
          </h1>
          <p className="text-slate-300 max-w-2xl mx-auto mb-10 text-lg">
            Professional installation and maintenance for residential and commercial properties. From CCTV and access control to WiFi networks and smart AV systems.
          </p>
          <div className="flex justify-center gap-6 flex-wrap">
            <a href="/contact" className="bg-sky-500 hover:bg-sky-600 text-white px-8 py-4 rounded-2xl shadow-lg">Request a Quote</a>
            <a href="tel:01202069129" className="border border-slate-400 px-8 py-4 rounded-2xl hover:bg-slate-800">Call Us</a>
          </div>
        </motion.div>
      </section>

      <main className="max-w-7xl mx-auto px-6">
        <section className="py-20">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-14">Our Core Services</h2>
          <div className="grid md:grid-cols-4 gap-8">
            <ServiceCard icon={<Camera className="h-10 w-10" />} title="CCTV & Surveillance" text="High-definition security camera systems with remote viewing and secure storage." />
            <ServiceCard icon={<Shield className="h-10 w-10" />} title="Access Control" text="Door entry systems, key fobs, biometric and smart access solutions." />
            <ServiceCard icon={<Wifi className="h-10 w-10" />} title="Networking & WiFi" text="Reliable wired and wireless networks for homes and businesses." />
            <ServiceCard icon={<Home className="h-10 w-10" />} title="Audio Visual" text="Home cinemas, boardroom AV, multi-room sound and smart displays." />
          </div>

          <FunnelSection />
          <TrustBadges />
        </section>

        <section className="py-10 md:py-14">
          <div className="grid md:grid-cols-2 gap-10 items-center bg-slate-900 rounded-2xl p-10">
            <div>
              <h2 className="text-3xl font-bold mb-4">Residential Solutions</h2>
              <p className="text-slate-300 mb-6">
                We protect and enhance homes with modern security and entertainment systems — smart CCTV, alarms, whole-home WiFi, and immersive AV.
              </p>
              <ul className="list-disc list-inside text-slate-300 space-y-2">
                <li>Home CCTV & alarms</li>
                <li>Smart door entry systems</li>
                <li>Whole-home WiFi</li>
                <li>Home cinema & multi-room audio</li>
              </ul>
            </div>
            <Home className="h-36 w-36 text-sky-500 mx-auto" />
          </div>

          <div className="grid md:grid-cols-2 gap-10 items-center bg-slate-900 rounded-2xl p-10 mt-10">
            <Building2 className="h-36 w-36 text-sky-500 mx-auto order-2 md:order-1" />
            <div className="order-1 md:order-2">
              <h2 className="text-3xl font-bold mb-4">Commercial Solutions</h2>
              <p className="text-slate-300 mb-6">
                Secure and scalable systems for offices, schools, retail, and industrial sites. Robust infrastructure that grows with your business.
              </p>
              <ul className="list-disc list-inside text-slate-300 space-y-2">
                <li>Structured cabling</li>
                <li>Access control systems</li>
                <li>Boardroom AV</li>
                <li>Maintenance contracts</li>
              </ul>
            </div>
          </div>

          <LeadMagnet />
          <QuoteCalculator />
          <ReviewsSection />
          <BookingSection />
          <MapSection />
        </section>
      </main>

      <Footer />
      <StickyCTA />
    </div>
  );
}
