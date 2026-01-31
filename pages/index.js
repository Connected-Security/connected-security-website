

import { motion } from "framer-motion";
import { Phone, Mail, MessageCircle, Shield, Wifi, Camera, Home, Building2 } from "lucide-react";

export default function ConnectedSecurityWebsite() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Header */}
      <header className="bg-slate-900 shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <img
              src="/logo.png"
              alt="Connected Security Specialists Ltd Logo"
              className="h-12 w-auto"
            />
            <span className="text-xl font-semibold">Connected Security Specialists Ltd</span>
          </div>
          <nav className="hidden md:flex gap-8">
            <a href="#services" className="hover:text-sky-400">Services</a>
            <a href="#residential" className="hover:text-sky-400">Residential</a>
            <a href="#commercial" className="hover:text-sky-400">Commercial</a>
            <a href="#contact" className="hover:text-sky-400">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-900 to-slate-950">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-7xl mx-auto px-6 py-32 text-center"
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Audio Visual, Networking & Security Solutions You Can Trust
          </h1>
          <p className="text-slate-300 max-w-2xl mx-auto mb-10 text-lg">
            Professional installation and maintenance for residential and commercial properties. From CCTV and access control to WiFi networks and smart AV systems.
          </p>
          <div className="flex justify-center gap-6 flex-wrap">
            <a
              href="#contact"
              className="bg-sky-500 hover:bg-sky-600 text-white px-8 py-4 rounded-2xl shadow-lg"
            >
              Request a Quote
            </a>
            <a
              href="tel:01202069129"
              className="border border-slate-400 px-8 py-4 rounded-2xl hover:bg-slate-800"
            >
              Call Us
            </a>
          </div>
        </motion.div>
      </section>

      {/* Services */}
      <section id="services" className="py-24 bg-slate-950">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">Our Core Services</h2>
          <div className="grid md:grid-cols-4 gap-8">
            <ServiceCard
              icon={<Camera className="h-10 w-10" />}
              title="CCTV & Surveillance"
              text="High-definition security camera systems with remote viewing and secure storage."
            />
            <ServiceCard
              icon={<Shield className="h-10 w-10" />}
              title="Access Control"
              text="Door entry systems, key fobs, biometric and smart access solutions."
            />
            <ServiceCard
              icon={<Wifi className="h-10 w-10" />}
              title="Networking & WiFi"
              text="Reliable wired and wireless networks for homes and businesses."
            />
            <ServiceCard
              icon={<Home className="h-10 w-10" />}
              title="Audio Visual"
              text="Home cinemas, boardroom AV, multi-room sound and smart displays."
            />
          </div>
        </div>
      </section>

      {/* Residential */}
      <section id="residential" className="py-24 bg-slate-900">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-6">Residential Solutions</h2>
            <p className="text-slate-300 mb-6">
              We protect and enhance homes with modern security and entertainment systems. From smart CCTV and alarms to seamless home networking and immersive AV.
            </p>
            <ul className="list-disc list-inside text-slate-300 space-y-2">
              <li>Home CCTV & alarms</li>
              <li>Smart door entry systems</li>
              <li>Whole-home WiFi</li>
              <li>Home cinema & multi-room audio</li>
            </ul>
          </div>
          <Home className="h-40 w-40 text-sky-500 mx-auto" />
        </div>
      </section>

      {/* Commercial */}
      <section id="commercial" className="py-24 bg-slate-950">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <Building2 className="h-40 w-40 text-sky-500 mx-auto" />
          <div>
            <h2 className="text-3xl font-bold mb-6">Commercial Solutions</h2>
            <p className="text-slate-300 mb-6">
              Secure and scalable systems for offices, schools, retail, and industrial sites. We deliver robust infrastructure that grows with your business.
            </p>
            <ul className="list-disc list-inside text-slate-300 space-y-2">
              <li>Structured cabling</li>
              <li>Access control systems</li>
              <li>Boardroom AV</li>
              <li>Maintenance contracts</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24 bg-slate-900">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-8">Get in Touch</h2>
          <p className="text-slate-300 mb-12">
            Request a quote, book a site visit, or speak to our team today.
          </p>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <ContactCard
              icon={<Phone className="h-8 w-8" />}
              title="Phone"
              value="01202 069129"
              link="tel:01202069129"
            />
            <ContactCard
              icon={<Mail className="h-8 w-8" />}
              title="Email"
              value="info@connected-security.co.uk"
              link="mailto:info@connected-security.co.uk"
            />
            <ContactCard
              icon={<MessageCircle className="h-8 w-8" />}
              title="WhatsApp"
              value="07340 680186"
              link="https://wa.me/447340680186"
            />
          </div>

          <form className="bg-slate-950 p-8 rounded-2xl shadow-xl grid gap-6">
            <input
              type="text"
              placeholder="Your Name"
              className="p-4 rounded-xl bg-slate-800 border border-slate-700"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="p-4 rounded-xl bg-slate-800 border border-slate-700"
            />
            <textarea
              placeholder="How can we help you?"
              rows="4"
              className="p-4 rounded-xl bg-slate-800 border border-slate-700"
            />
            <button
              type="submit"
              className="bg-sky-500 hover:bg-sky-600 text-white py-4 rounded-2xl"
            >
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 py-10 text-center text-slate-400">
        <p>© {new Date().getFullYear()} Connected Security Specialists Ltd. All rights reserved.</p>
      </footer>
    </div>
  );
}

function ServiceCard({ icon, title, text }) {
  return (
    <div className="bg-slate-900 p-8 rounded-2xl shadow-lg hover:shadow-xl transition">
      <div className="text-sky-500 mb-4">{icon}</div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-slate-300">{text}</p>
    </div>
  );
}

function ContactCard({ icon, title, value, link }) {
  return (
    <a
      href={link}
      className="bg-slate-950 p-6 rounded-2xl shadow-lg hover:shadow-xl transition block"
    >
      <div className="text-sky-500 mb-3">{icon}</div>
      <h4 className="font-semibold">{title}</h4>
      <p className="text-slate-300">{value}</p>
    </a>
  );
}

/* =============================
   MULTI-PAGE BUSINESS WEBSITE EXTENSION
   Pages added: About, Services, Case Studies, FAQ, Careers, Privacy & Cookies, SEO
   ============================= */

// --- About Page ---
export function AboutPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-12 max-w-5xl mx-auto">
      <h1 className="text-4xl font-bold mb-6">About Connected Security Specialists Ltd</h1>
      <p className="text-slate-300 mb-6">
        Connected Security Specialists Ltd is a UK-based provider of professional audio visual, networking and security
        solutions for residential and commercial clients. Our mission is to deliver reliable, scalable and future-ready
        systems that protect people, property and data.
      </p>
      <p className="text-slate-300 mb-6">
        With years of industry experience, our engineers design, install and maintain systems tailored to each
        environment — from private homes and offices to retail, education and industrial sites.
      </p>
      <h2 className="text-2xl font-semibold mb-4">Why Choose Us</h2>
      <ul className="list-disc list-inside text-slate-300 space-y-2">
        <li>Fully insured and professional installation team</li>
        <li>High-quality, industry-approved hardware</li>
        <li>Ongoing maintenance and support contracts</li>
        <li>Clear communication and transparent pricing</li>
      </ul>
    </div>
  );
}

// --- Full Services Page ---
export function ServicesPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-12 max-w-6xl mx-auto">
      <h1 className="text-4xl font-bold mb-8">Our Services</h1>

      <ServiceSection
        title="Security & Surveillance"
        items={[
          "HD & 4K CCTV Systems",
          "Remote Monitoring & Mobile Access",
          "Intruder & Alarm Systems",
          "ANPR & Perimeter Security",
          "System Upgrades & Maintenance",
        ]}
      />

      <ServiceSection
        title="Access Control"
        items={[
          "Door Entry Systems",
          "Keypad & Key Fob Access",
          "Biometric Access Systems",
          "Intercom Solutions",
          "Multi-Site Access Management",
        ]}
      />

      <ServiceSection
        title="Networking & Infrastructure"
        items={[
          "Structured Cabling",
          "Business & Home WiFi Networks",
          "Server Cabinet Installation",
          "Network Security & Firewalls",
          "Ongoing Network Support",
        ]}
      />

      <ServiceSection
        title="Audio Visual Solutions"
        items={[
          "Home Cinema Design & Installation",
          "Boardroom & Presentation Systems",
          "Digital Signage",
          "Multi-Room Audio",
          "Smart Home Integration",
        ]}
      />
    </div>
  );
}

function ServiceSection({ title, items }) {
  return (
    <div className="mb-12">
      <h2 className="text-2xl font-semibold mb-4">{title}</h2>
      <ul className="grid md:grid-cols-2 gap-4 text-slate-300">
        {items.map((item, index) => (
          <li key={index} className="bg-slate-900 p-4 rounded-xl">{item}</li>
        ))}
      </ul>
    </div>
  );
}

// --- Case Studies Page ---
export function CaseStudiesPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-12 max-w-6xl mx-auto">
      <h1 className="text-4xl font-bold mb-8">Case Studies</h1>

      <CaseCard
        title="Corporate Office Security Upgrade"
        description="Installed a full access control system, CCTV coverage and structured cabling for a 3-floor office building, improving safety and network performance."
      />

      <CaseCard
        title="Luxury Home Cinema Installation"
        description="Designed and installed a 4K home cinema system with surround sound, whole-home WiFi and smart lighting integration."
      />

      <CaseCard
        title="Retail Surveillance & Monitoring"
        description="Implemented a multi-camera CCTV system with cloud storage and mobile access for a retail chain."
      />
    </div>
  );
}

function CaseCard({ title, description }) {
  return (
    <div className="bg-slate-900 p-8 rounded-2xl mb-6 shadow-lg">
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-slate-300">{description}</p>
    </div>
  );
}

// --- FAQ Page ---
export function FAQPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-12 max-w-5xl mx-auto">
      <h1 className="text-4xl font-bold mb-8">Frequently Asked Questions</h1>

      <FAQItem
        question="Do you offer free site surveys?"
        answer="Yes, we provide free site surveys to assess your needs and recommend the best solution."
      />
      <FAQItem
        question="Do you provide maintenance contracts?"
        answer="Yes, we offer flexible maintenance and support plans for both residential and commercial systems."
      />
      <FAQItem
        question="Can I access my CCTV remotely?"
        answer="Absolutely. We configure secure mobile and desktop access for all supported systems."
      />
    </div>
  );
}

function FAQItem({ question, answer }) {
  return (
    <div className="bg-slate-900 p-6 rounded-xl mb-4">
      <h3 className="font-semibold mb-2">{question}</h3>
      <p className="text-slate-300">{answer}</p>
    </div>
  );
}

// --- Careers Page ---
export function CareersPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-12 max-w-5xl mx-auto">
      <h1 className="text-4xl font-bold mb-6">Careers</h1>
      <p className="text-slate-300 mb-6">
        We are always looking for skilled engineers and professionals to join our growing team. If you are passionate
        about technology, security and customer service, we would love to hear from you.
      </p>
      <p className="text-slate-300">
        Send your CV and cover letter to: <a className="text-sky-400" href="mailto:info@connected-security.co.uk">info@connected-security.co.uk</a>
      </p>
    </div>
  );
}

// --- Privacy Policy & Cookies ---
export function PrivacyPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-12 max-w-5xl mx-auto">
      <h1 className="text-4xl font-bold mb-6">Privacy Policy & Cookies</h1>
      <p className="text-slate-300 mb-4">
        Connected Security Specialists Ltd respects your privacy and is committed to protecting your personal data.
      </p>
      <p className="text-slate-300 mb-4">
        We collect personal information only when you contact us via our website or email. This data is used solely to
        respond to your enquiry and is never shared with third parties.
      </p>
      <p className="text-slate-300 mb-4">
        Our website may use cookies to improve user experience and track anonymous usage data. You can control cookies
        through your browser settings.
      </p>
    </div>
  );
}

// --- SEO Helper (Meta Example) ---
export function SEO({ title, description }) {
  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
    </>
  );
}


/* =============================
   LIVE-READY PRODUCTION PACKAGE
   SEO, Analytics, Forms, Maps, Cookies, Sitemap, Robots
   Next.js Structure Example
   ============================= */

// --- Google Analytics (GA4) ---
export function GoogleAnalytics() {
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

// --- Cookie Consent Banner (UK GDPR) ---
export function CookieBanner() {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-slate-900 p-4 flex flex-col md:flex-row items-center justify-between z-50">
      <p className="text-slate-300 mb-2 md:mb-0">
        We use cookies to improve your experience and analyze website traffic. By continuing, you agree to our cookie policy.
      </p>
      <button
        onClick={() => document.getElementById("cookie-banner").style.display = "none"}
        className="bg-sky-500 hover:bg-sky-600 px-6 py-2 rounded-xl"
      >
        Accept
      </button>
    </div>
  );
}

// --- Contact Form with Email (API Route Example for Next.js) ---
/*
Create file: /pages/api/contact.js

import nodemailer from 'nodemailer';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();

  const { name, email, message } = req.body;

  const transporter = nodemailer.createTransport({
    host: 'smtp.yourmailserver.com',
    port: 587,
    secure: false,
    auth: {
      user: 'info@connected-security.co.uk',
      pass: 'EMAIL_PASSWORD',
    },
  });

  await transporter.sendMail({
    from: email,
    to: 'info@connected-security.co.uk',
    subject: `Website Enquiry from ${name}`,
    text: message,
  });

  res.status(200).json({ success: true });
}
*/

// --- Google Maps Embed ---
export function MapSection() {
  return (
    <div className="w-full h-[400px] rounded-2xl overflow-hidden shadow-lg mt-12">
      <iframe
        title="Company Location"
        className="w-full h-full border-0"
        loading="lazy"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
        src="https://www.google.com/maps?q=United+Kingdom&output=embed"
      ></iframe>
    </div>
  );
}

// --- Trust & Certification Section ---
export function TrustBadges() {
  return (
    <div className="bg-slate-900 p-12 rounded-2xl mt-16">
      <h2 className="text-2xl font-semibold mb-6">Trusted & Certified</h2>
      <div className="grid md:grid-cols-4 gap-6 text-center text-slate-300">
        <div className="bg-slate-950 p-6 rounded-xl">GDPR Compliant</div>
        <div className="bg-slate-950 p-6 rounded-xl">Fully Insured</div>
        <div className="bg-slate-950 p-6 rounded-xl">Certified Installers</div>
        <div className="bg-slate-950 p-6 rounded-xl">UK Based Support</div>
      </div>
    </div>
  );
}

// --- Sitemap Generator ---
/*
Create file: /pages/sitemap.xml.js

export default function Sitemap() {}

export async function getServerSideProps({ res }) {
  const baseUrl = 'https://connected-security.co.uk';

  const pages = [
    '',
    '/about',
    '/services',
    '/case-studies',
    '/faq',
    '/careers',
    '/privacy',
  ];

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
    <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
      ${pages
        .map(
          (page) => `
        <url>
          <loc>${baseUrl}${page}</loc>
          <changefreq>monthly</changefreq>
          <priority>0.8</priority>
        </url>`
        )
        .join('')}
    </urlset>`;

  res.setHeader('Content-Type', 'text/xml');
  res.write(sitemap);
  res.end();

  return { props: {} };
}
*/

// --- Robots.txt ---
/*
Create file: /public/robots.txt

User-agent: *
Allow: /
Sitemap: https://connected-security.co.uk/sitemap.xml
*/

// --- Next.js Routing Example ---
/*
/pages/index.js        -> Home
/pages/about.js       -> About
/pages/services.js    -> Services
/pages/case-studies.js -> Case Studies
/pages/faq.js         -> FAQ
/pages/careers.js    -> Careers
/pages/privacy.js    -> Privacy
*/


/* =============================
   LEAD-GENERATION MACHINE PACKAGE
   Funnels, Local SEO, Reviews, Booking, CRM, Live Chat, Quote Calculator
   ============================= */

// --- Local Business SEO Schema (JSON-LD) ---
export function LocalBusinessSchema() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "SecurityService",
          name: "Connected Security Specialists Ltd",
          url: "https://connected-security.co.uk",
          telephone: "+441202069129",
          contactPoint: {
            "@type": "ContactPoint",
            telephone: "+441202069129",
            contactType: "customer service",
          },
          areaServed: "GB",
          sameAs: [],
        }),
      }}
    />
  );
}

// --- Sticky Conversion Bar ---
export function StickyCTA() {
  return (
    <div className="fixed top-0 left-0 right-0 bg-sky-500 text-white p-3 flex justify-center gap-6 z-50 shadow-xl">
      <a href="tel:01202069129" className="font-semibold">Call Now</a>
      <a href="#contact" className="font-semibold">Free Site Survey</a>
      <a href="https://wa.me/447340680186" className="font-semibold">WhatsApp</a>
    </div>
  );
}

// --- Lead Magnet Section (PDF Quote Guide) ---
export function LeadMagnet() {
  return (
    <div className="bg-slate-900 p-12 rounded-2xl mt-20 text-center">
      <h2 className="text-3xl font-bold mb-4">Free Security & AV Buying Guide</h2>
      <p className="text-slate-300 mb-6">
        Download our free guide to learn how to choose the right CCTV, networking and AV system for your property.
      </p>
      <form className="flex flex-col md:flex-row justify-center gap-4">
        <input
          type="email"
          placeholder="Enter your email"
          className="p-4 rounded-xl bg-slate-800 border border-slate-700 w-full md:w-96"
        />
        <button className="bg-sky-500 hover:bg-sky-600 px-8 py-4 rounded-xl">Download</button>
      </form>
    </div>
  );
}

// --- Quote Calculator ---
export function QuoteCalculator() {
  return (
    <div className="bg-slate-900 p-12 rounded-2xl mt-20">
      <h2 className="text-3xl font-bold mb-6">Instant Quote Estimator</h2>
      <p className="text-slate-300 mb-6">Get a rough estimate in under 60 seconds.</p>

      <form className="grid md:grid-cols-2 gap-6">
        <select className="p-4 rounded-xl bg-slate-800 border border-slate-700">
          <option>Property Type</option>
          <option>Residential</option>
          <option>Commercial</option>
        </select>

        <select className="p-4 rounded-xl bg-slate-800 border border-slate-700">
          <option>Service Needed</option>
          <option>CCTV</option>
          <option>Access Control</option>
          <option>Networking</option>
          <option>Audio Visual</option>
        </select>

        <input
          type="number"
          placeholder="Number of cameras / rooms / access points"
          className="p-4 rounded-xl bg-slate-800 border border-slate-700"
        />

        <input
          type="email"
          placeholder="Your Email"
          className="p-4 rounded-xl bg-slate-800 border border-slate-700"
        />

        <button className="md:col-span-2 bg-sky-500 hover:bg-sky-600 py-4 rounded-xl">
          Get Estimate
        </button>
      </form>
    </div>
  );
}

// --- Google Reviews Embed ---
export function ReviewsSection() {
  return (
    <div className="bg-slate-950 p-12 rounded-2xl mt-20 text-center">
      <h2 className="text-3xl font-bold mb-6">What Our Clients Say</h2>
      <iframe
        className="w-full h-[400px] rounded-xl border-0"
        loading="lazy"
        src="https://www.google.com/maps/embed?pb=!1m2!1s0x0:0x0"
      ></iframe>
    </div>
  );
}

// --- Online Booking (Calendly Embed) ---
export function BookingSection() {
  return (
    <div className="bg-slate-900 p-12 rounded-2xl mt-20">
      <h2 className="text-3xl font-bold mb-6">Book a Free Site Survey</h2>
      <iframe
        src="https://calendly.com/your-link"
        className="w-full h-[600px] border-0 rounded-xl"
      ></iframe>
    </div>
  );
}

// --- CRM Hook (Zapier / Webhook) ---
/*
In /pages/api/contact.js, add:

await fetch('https://hooks.zapier.com/hooks/catch/XXXXX/YYYYY', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ name, email, message })
});

This sends all leads to:
- Google Sheets
- HubSpot
- CRM
- Email notifications
*/

// --- Live Chat Widget (Tawk.to Example) ---
export function LiveChat() {
  return (
    <script
      dangerouslySetInnerHTML={{
        __html: `
          var Tawk_API=Tawk_API||{}, Tawk_LoadStart=new Date();
          (function(){
            var s1=document.createElement("script"),s0=document.getElementsByTagName("script")[0];
            s1.async=true;
            s1.src='https://embed.tawk.to/YOUR_ID/default';
            s1.charset='UTF-8';
            s1.setAttribute('crossorigin','*');
            s0.parentNode.insertBefore(s1,s0);
          })();
        `,
      }}
    />
  );
}

// --- Conversion Funnel Sections ---
export function FunnelSection() {
  return (
    <div className="bg-gradient-to-r from-sky-600 to-sky-500 p-16 rounded-2xl mt-20 text-center text-white">
      <h2 className="text-4xl font-bold mb-6">Protect Your Property Today</h2>
      <p className="mb-8 text-lg">
        Get a free consultation, instant quote, and expert advice from certified installers.
      </p>
      <div className="flex justify-center gap-6 flex-wrap">
        <a href="#contact" className="bg-white text-sky-600 px-10 py-4 rounded-xl font-semibold">
          Free Quote
        </a>
        <a href="https://wa.me/447340680186" className="border border-white px-10 py-4 rounded-xl font-semibold">
          WhatsApp Us
        </a>
      </div>
    </div>
  );
}

