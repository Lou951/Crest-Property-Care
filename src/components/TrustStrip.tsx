const trustItems = [
  {
    title: "Fully insured",
    text: "Work completed with care and protection.",
  },
  {
    title: "Free quotes",
    text: "Clear pricing before anything begins.",
  },
  {
    title: "Local South Wales team",
    text: "Based near Newport and covering nearby areas.",
  },
  {
    title: "No-obligation advice",
    text: "Helpful guidance for repairs and improvements.",
  },
];

export default function TrustStrip() {
  return (
    <section className="bg-[#FAF7F0] pb-8">
      <div className="mx-auto grid w-[calc(100%-2.5rem)] max-w-7xl grid-cols-1 overflow-hidden rounded-[1.75rem] border border-black/10 bg-black/10 shadow-xl shadow-black/5 sm:grid-cols-2 lg:grid-cols-4">
        {trustItems.map((item) => (
          <div key={item.title} className="bg-white/45 p-5">
            <strong className="block text-base font-black text-[#2F3E34]">
              {item.title}
            </strong>
            <span className="mt-2 block text-sm leading-6 text-[#6F6A60]">
              {item.text}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
