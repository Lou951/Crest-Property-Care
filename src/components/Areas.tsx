const areas = [
  "Newport",
  "Cardiff",
  "Cwmbran",
  "Caerleon",
  "Risca",
  "Pontypool",
  "Chepstow",
  "South Wales",
];

export default function Areas() {
  return (
    <section className="bg-[#D8D2C4]/30 px-5 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 rounded-[2rem] border border-black/10 bg-[#FAF7F0]/70 p-6 sm:p-8 lg:grid-cols-[0.9fr_0.8fr] lg:items-center">
        <div>
          <p className="mb-4 text-xs font-black uppercase tracking-[0.22em] text-[#8A5A32]">
            Areas covered
          </p>

          <h2 className="text-4xl font-black leading-none tracking-[-0.055em] text-[#2F3E34] sm:text-5xl lg:text-6xl">
            Covering Newport and surrounding South Wales areas.
          </h2>

          <p className="mt-5 max-w-2xl text-base leading-8 text-[#6F6A60] sm:text-lg">
            Crest Property Care works with homeowners, landlords, and small
            businesses across Newport and nearby towns.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          {areas.map((area) => (
            <span
              key={area}
              className="rounded-full border border-[#2F3E34]/15 bg-white/55 px-4 py-3 text-sm font-black text-[#2F3E34]"
            >
              {area}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
