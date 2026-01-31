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