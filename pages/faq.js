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