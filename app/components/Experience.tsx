const experiences = [
  {
    title: "Knowledge That Drives Action",
    description: "Hear From Industry Leaders And Technology Experts Sharing Practical Use Cases, Market Trends And Real World Strategies",
    number: "1"
  },
  {
    title: "High Value Networking",
    description: "Connect With Decision Makers, Founders, And Investors Actively Shaping The Proptech Ecosystem Across The Middle East And Beyond",
    number: "2"
  },
  {
    title: "Business & Investment Opportunities",
    description: "Discover New Partnerships, Explore Proptech Solutions And Unlock Growth Opportunities In One Of The World's Fastest Growing Real Estate Markets",
    number: "3"
  },
  {
    title: "Global Market Exposure",
    description: "Gain Visibility Into Regional And International Proptech Markets, Investment Climates, And Cross Border Opportunities From Industry Experts",
    number: "4"
  }
];

export default function Experience() {
  return (
    <section className="container mx-auto px-4 py-8">
      <h2 className="mb-8 text-2xl sm:text-4xl text-center md:text-5xl font-semibold leading-snug">
        What You'll Experience
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {experiences.map((exp) => (
          <div key={exp.number} className="relative overflow-hidden rounded-2xl bg-primary px-6 py-8 sm:px-8">
            <h3 className="mb-4 text-lg sm:text-xl font-semibold text-white">
              {exp.title}
            </h3>
            <p className="max-w-sm text-sm sm:text-base leading-relaxed text-blue-100">
              {exp.description}
            </p>
            <span className="absolute -right-4 font-extrabold -bottom-8 text-[96px] sm:text-[150px] text-white/90 leading-none">
              {exp.number}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}