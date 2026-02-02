import { ContactQuickCards, ContactForm } from "@/components/SiteComponents";

export function AboutPage() {
  return (
    <main className="max-w-5xl mx-auto px-6 py-14">
      <h1 className="text-4xl font-bold mb-6">About Connected Security Specialists Ltd</h1>
      <p className="text-slate-300 mb-6">
        Connected Security Specialists Ltd is a UK-based provider of professional audio visual, networking and security
        solutions for residential and commercial clients. Our mission is to deliver reliable, scalable and future-ready
        systems that protect people, property and data.
      </p>
      <p className="text-slate-300 mb-6">
        Our engineers design, install and maintain systems tailored to each environment — from private homes and offices
        to retail, education and industrial sites.
      </p>
      <h2 className="text-2xl font-semibold mb-4">Why Choose Us</h2>
      <ul className="list-disc list-inside text-slate-300 space-y-2">
        <li>Fully insured and professional installation team</li>
        <li>High-quality, industry-approved hardware</li>
        <li>Ongoing maintenance and support contracts</li>
        <li>Clear communication and transparent pricing</li>
      </ul>
    </main>
  );
}

function ServiceSection({ title, items }) {
  return (
    <section className="mb-12">
      <h2 className="text-2xl font-semibold mb-4">{title}</h2>
      <ul className="grid md:grid-cols-2 gap-4 text-slate-300">
        {items.map((item, idx) => (
          <li key={idx} className="bg-slate-900 p-4 rounded-xl">{item}</li>
        ))}
      </ul>
    </section>
  );
}

export function ServicesPage() {
  return (
    <main className="max-w-6xl mx-auto px-6 py-14">
      <h1 className="text-4xl font-bold mb-8">Our Services</h1>

      <ServiceSection title="Security & Surveillance" items={[
        "HD & 4K CCTV Systems",
        "Remote Monitoring & Mobile Access",
        "Intruder & Alarm Systems",
        "ANPR & Perimeter Security",
        "System Upgrades & Maintenance",
      ]} />

      <ServiceSection title="Access Control" items={[
        "Door Entry Systems",
        "Keypad & Key Fob Access",
        "Biometric Access Systems",
        "Intercom Solutions",
        "Multi-Site Access Management",
      ]} />

      <ServiceSection title="Networking & Infrastructure" items={[
        "Structured Cabling",
        "Business & Home WiFi Networks",
        "Server Cabinet Installation",
        "Network Security & Firewalls",
        "Ongoing Network Support",
      ]} />

      <ServiceSection title="Audio Visual Solutions" items={[
        "Home Cinema Design & Installation",
        "Boardroom & Presentation Systems",
        "Digital Signage",
        "Multi-Room Audio",
        "Smart Home Integration",
      ]} />
    </main>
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

export function CaseStudiesPage() {
  return (
    <main className="max-w-6xl mx-auto px-6 py-14">
      <h1 className="text-4xl font-bold mb-8">Case Studies</h1>

      <CaseCard
        title="Corporate Office Security Upgrade"
        description="Installed an access control system, CCTV coverage and structured cabling for a 3-floor office building, improving safety and network performance."
      />
      <CaseCard
        title="Luxury Home Cinema Installation"
        description="Designed and installed a 4K home cinema system with surround sound, whole-home WiFi and smart lighting integration."
      />
      <CaseCard
        title="Retail Surveillance & Monitoring"
        description="Implemented a multi-camera CCTV system with secure storage and mobile access for a retail business."
      />
    </main>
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

export function FAQPage() {
  return (
    <main className="max-w-5xl mx-auto px-6 py-14">
      <h1 className="text-4xl font-bold mb-8">Frequently Asked Questions</h1>

      <FAQItem question="Do you offer free site surveys?" answer="Yes — we can provide a site survey to assess your needs and recommend the best solution." />
      <FAQItem question="Do you provide maintenance contracts?" answer="Yes. We offer flexible maintenance and support plans for both residential and commercial systems." />
      <FAQItem question="Can I access my CCTV remotely?" answer="Absolutely. We configure secure mobile and desktop access for supported systems." />
      <FAQItem question="Do you cover both homes and businesses?" answer="Yes — we support residential and commercial clients." />
    </main>
  );
}

export function CareersPage() {
  return (
    <main className="max-w-5xl mx-auto px-6 py-14">
      <h1 className="text-4xl font-bold mb-6">Careers</h1>
      <p className="text-slate-300 mb-6">
        We are always looking for skilled engineers and professionals to join our growing team. If you are passionate
        about technology, security and customer service, we would love to hear from you.
      </p>
      <p className="text-slate-300">
        Send your CV and cover letter to:{" "}
        <a className="text-sky-400" href="mailto:info@connected-security.co.uk">info@connected-security.co.uk</a>
      </p>
    </main>
  );
}

export function PrivacyPage() {
  return (
    <main className="max-w-5xl mx-auto px-6 py-14">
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
    </main>
  );
}

export function ContactPage() {
  return (
    <main className="max-w-4xl mx-auto px-6 py-14 text-center">
      <h1 className="text-4xl font-bold mb-6">Get in Touch</h1>
      <p className="text-slate-300 mb-10">Request a quote, book a site visit, or speak to our team today.</p>
      <ContactQuickCards />
      <ContactForm />
    </main>
  );
}
