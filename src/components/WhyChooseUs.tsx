const reasons = [
  "Clear, honest quotes before work begins",
  "Friendly local service across South Wales",
  "Small jobs, repairs, and maintenance welcome",
  "Tidy workmanship and respectful home visits",
  "Flexible appointments where possible",
  "Practical advice without pressure",
];

export default function WhyChooseUs() {
  return (
    <section className="bg-[#D8D2C4] px-5 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 lg:grid-cols-[1fr_420px] lg:items-stretch">
        <div className="grid grid-cols-1 gap-8 rounded-[2rem] border border-black/10 bg-[#FAF7F0]/70 p-6 sm:p-8 lg:grid-cols-[1fr_0.85fr]">
          <div>
            <p className="mb-4 text-xs font-black uppercase tracking-[0.22em] text-[#8A5A32]">
              Why choose us
            </p>

            <h2 className="text-4xl font-black leading-none tracking-[-0.055em] text-[#2F3E34] sm:text-5xl lg:text-6xl">
              A local team you can rely on.
            </h2>

            <p className="mt-5 text-base leading-8 text-[#6F6A60] sm:text-lg">
              We know how frustrating it can be when small jobs are delayed,
              quotes are unclear, or tradespeople do not turn up. Crest Property
              Care keeps things simple with honest communication, tidy
              workmanship, and reliable appointments.
            </p>
          </div>

          <ul className="grid gap-3 self-center">
            {reasons.map((reason) => (
              <li
                key={reason}
                className="relative rounded-2xl bg-white/55 py-4 pl-12 pr-4 text-sm font-black leading-6 text-[#2F3E34] sm:text-base"
              >
                <span className="absolute left-4 top-4 grid size-6 place-items-center rounded-full bg-[#2F3E34] text-xs font-black text-[#FAF7F0]">
                  ✓
                </span>
                {reason}
              </li>
            ))}
          </ul>
        </div>

        <aside className="flex min-h-[340px] flex-col justify-end rounded-[2rem] bg-gradient-to-br from-[#2F3E34] to-[#2F3E34]/80 p-6 text-[#FAF7F0] shadow-2xl shadow-black/10 sm:p-8 lg:min-h-[420px]">
          <span className="mb-4 w-fit rounded-full bg-[#FAF7F0]/10 px-3 py-2 text-xs font-black uppercase tracking-[0.16em] text-[#D8D2C4]">
            Property care made simple
          </span>

          <h3 className="text-3xl font-black leading-none tracking-[-0.055em] sm:text-4xl">
            From first message to final tidy-up, the process is clear.
          </h3>

          <p className="mt-5 text-base leading-8 text-[#FAF7F0]/75">
            Whether you need a one-off repair or regular help maintaining a
            property, we focus on doing the basics properly: turning up,
            communicating clearly, and leaving the work finished neatly.
          </p>
        </aside>
      </div>
    </section>
  );
}
