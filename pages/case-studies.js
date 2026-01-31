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