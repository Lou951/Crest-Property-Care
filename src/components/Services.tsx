const services = [
  {
    icon: "⌂",
    title: "Home Repairs",
    text: "Small jobs, fixtures, fittings, minor repairs, and general maintenance around the home.",
  },
  {
    icon: "✦",
    title: "Garden & Outdoor Work",
    text: "Fencing, patios, garden clearance, pressure washing, and outdoor improvements.",
  },
  {
    icon: "▰",
    title: "Painting & Decorating",
    text: "Interior refreshes, exterior touch-ups, and clean finishes for homes and rental properties.",
  },
  {
    icon: "✓",
    title: "Property Maintenance",
    text: "Ongoing upkeep for homeowners, landlords, and small businesses who need reliable support.",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="border-t border-black/10 bg-gradient-to-b from-white/45 to-[#D8D2C4]/20 px-5 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="mb-4 text-xs font-black uppercase tracking-[0.22em] text-[#8A5A32]">
            What we do
          </p>

          <h2 className="text-4xl font-black leading-none tracking-[-0.055em] text-[#2F3E34] sm:text-5xl lg:text-6xl">
            Property services without the hassle.
          </h2>

          <p className="mt-5 max-w-2xl text-base leading-8 text-[#6F6A60] sm:text-lg">
            Whether it is a small repair, a tired garden, or a property that
            needs a fresh finish, Crest Property Care keeps the process simple
            from first message to final tidy-up.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <article
              key={service.title}
              className="rounded-[1.75rem] border border-black/10 bg-white/55 p-6 shadow-xl shadow-black/5 transition hover:-translate-y-1 hover:border-[#8A5A32]/30 hover:shadow-2xl hover:shadow-black/10"
            >
              <span className="grid size-14 place-items-center rounded-2xl bg-[#8A5A32]/10 text-2xl font-black text-[#8A5A32]">
                {service.icon}
              </span>

              <h3 className="mt-8 text-xl font-black leading-tight tracking-[-0.035em] text-[#2F3E34]">
                {service.title}
              </h3>

              <p className="mt-4 text-base leading-7 text-[#6F6A60]">
                {service.text}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
