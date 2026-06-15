import pr from '../../why-proptech.82040828.png'

export default function WhySummit() {
  const exploreItems = [
    { title: "The future of real estate technology and Proptech Innovation", color: "bg-blue-600" },
    { title: "The Role of AI, IoT, blockchain and data analytics in property", color: "bg-blue-700" },
    { title: "Investment opportunities in Proptech startups and smart real estate", color: "bg-blue-800" },
    { title: "Digital transformation across residential commercial and urban developments", color: "bg-blue-600" },
    { title: "Sustainable and smart city solutions shaping tomorrow's cities", color: "bg-blue-700" }
  ];

  return (
    <section className="relative w-full my-8 bg-gradient-to-t from-[#061a4d] via-[#0a2c7d] to-primary">
      <div className="grid grid-cols-1 lg:grid-cols-2 items-center">
        <div className="relative flex justify-start -translate-y-24 -mb-24">
          
            <img alt="Future Proptech" width="620" height="620" decoding="async" data-nimg="1" className="object-cover  " src={"https://futureproptechsummit.com/_next/static/media/why-proptech.82040828.png"}/>
          
        </div>
        
        <div className="text-white text-left px-4 md:px-6 flex flex-col items-start justify-center py-12 gap-6">
          <h2 className="text-3xl font-semibold leading-tight">
            Why <br />
            <span className="text-2xl sm:text-4xl md:text-5xl">Future Proptech</span> <br />
            Summit
          </h2>
          <p className="text-sm text-white">At Future Proptech Summit 2026 you will explore</p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
            {exploreItems.map((item, idx) => (
              <div key={idx} className={`${item.color} rounded-xl p-4 text-center`}>
                <h4 className="text-sm font-medium">{item.title}</h4>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}