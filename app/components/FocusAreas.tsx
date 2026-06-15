const areas = [
  "AI-Powered Portfolio Intelligence",
  "Multifamily Living & Experience-Driven Real Estate Assets",
  "Digital Ownership, Tokenization & REaaS",
  "Climate, Infrastructure & Sustainable Cities Tech",
  "Construction Tech & Development Efficiency",
  "Institutional PropTech Procurement & Deployment",
  "Capital, Investment & Middle East PropTech Ecosystem",
  "Digital Trust, Cybersecurity & Global PropTech Expansion",
];

export default function FocusAreas() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-blue-900 mb-10">Focus Areas</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {areas.map((area, idx) => (
            <div key={idx} className="bg-white p-4 rounded-lg border-l-4 border-orange-500 shadow-sm">
              <span className="text-orange-500 font-bold mr-2">0{idx + 1}</span> {area}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}