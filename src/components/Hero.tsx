import Image from "next/image";

const trustItems = ["Fully insured", "Free quotes", "Small jobs welcome"];

export default function Hero() {
  return (
    <section className="bg-[#FAF7F0]">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-10 px-5 py-12 sm:px-6 sm:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-14 lg:px-8 lg:py-20">
        <div>
          <p className="mb-4 text-xs font-black uppercase tracking-[0.22em] text-[#8A5A32]">
            Home & garden property care
          </p>

          <h1 className="max-w-3xl text-5xl font-black leading-[0.94] tracking-[-0.065em] text-[#2F3E34] sm:text-6xl lg:text-7xl">
            Reliable repairs and improvements across South Wales.
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-[#6F6A60] sm:text-lg">
            From garden maintenance and fencing to painting, repairs, and
            general property improvements, Crest Property Care helps homeowners
            keep their property smart, safe, and well maintained.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#contact"
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#8A5A32] px-6 text-sm font-black text-[#FAF7F0] transition hover:bg-[#744927]"
            >
              Request a Free Quote
            </a>

            <a
              href="#services"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-black/10 bg-white/40 px-6 text-sm font-black text-[#2F3E34] transition hover:bg-white/70"
            >
              View Services
            </a>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {trustItems.map((item) => (
              <span
                key={item}
                className="rounded-full border border-black/10 bg-white/45 px-4 py-2 text-sm font-black text-[#2F3E34]"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="relative min-h-[430px] overflow-hidden rounded-[2rem] border border-black/10 bg-[#D8D2C4] shadow-2xl shadow-black/10 sm:min-h-[500px]">
          <div className="absolute inset-5 rounded-[1.5rem] bg-gradient-to-br from-[#2F3E34] to-[#2F3E34]/75">
            <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_0_44%,rgba(250,247,240,0.14)_44%_56%,transparent_56%_100%)]" />
            <div className="absolute left-8 top-8 h-32 w-32 rounded-full bg-[#FAF7F0]/10 blur-2xl" />
            <div className="absolute bottom-10 right-10 h-40 w-40 rounded-full bg-[#8A5A32]/20 blur-2xl" />
          </div>

          <div className="absolute left-4 top-5 max-w-[calc(100%-2rem)] rounded-3xl bg-[#FAF7F0]/95 p-4 shadow-xl sm:left-8 sm:top-10 sm:max-w-72">
            <div className="flex items-center gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#2F3E34] text-sm font-black text-[#FAF7F0]">
                ✓
              </span>
              <div>
                <strong className="block text-sm font-black text-[#2F3E34]">
                  Clear quotes
                </strong>
                <p className="text-sm leading-snug text-[#6F6A60]">
                  No surprises before work begins.
                </p>
              </div>
            </div>
          </div>

          <div className="absolute right-4 top-32 rounded-3xl bg-[#FAF7F0]/95 p-4 shadow-xl sm:right-8 sm:top-24">
            <small className="block text-xs font-black uppercase tracking-[0.16em] text-[#6F6A60]">
              Now booking
            </small>
            <strong className="mt-1 block text-base font-black text-[#2F3E34]">
              July appointments
            </strong>
          </div>

          <div className="absolute bottom-5 left-4 right-4 rounded-3xl bg-[#FAF7F0]/95 p-5 shadow-xl sm:bottom-8 sm:left-8 sm:right-8">
            <span className="inline-flex rounded-full bg-[#8A5A32]/15 px-3 py-1 text-xs font-black uppercase tracking-[0.12em] text-[#8A5A32]">
              Recent project
            </span>
            <h2 className="mt-4 text-2xl font-black leading-none tracking-[-0.04em] text-[#2F3E34]">
              Garden fence replacement
            </h2>
            <p className="mt-3 text-sm leading-6 text-[#6F6A60]">
              Damaged panels removed and replaced with a clean timber finish for
              a family home in Newport.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
