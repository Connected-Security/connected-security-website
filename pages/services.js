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