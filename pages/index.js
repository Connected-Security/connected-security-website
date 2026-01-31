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