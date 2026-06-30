export default function QuoteBanner() {
  return (
    <section className="bg-[#FAF7F0] px-5 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 rounded-[2rem] bg-gradient-to-br from-[#2F3E34] to-[#2F3E34]/80 p-6 text-[#FAF7F0] shadow-2xl shadow-black/10 sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center lg:p-12">
        <div>
          <p className="mb-4 text-xs font-black uppercase tracking-[0.22em] text-[#D8D2C4]">
            Ready to get started?
          </p>

          <h2 className="max-w-4xl text-4xl font-black leading-none tracking-[-0.055em] sm:text-5xl lg:text-6xl">
            Need help with a repair, garden job, or property improvement?
          </h2>

          <p className="mt-5 max-w-2xl text-base leading-8 text-[#FAF7F0]/75 sm:text-lg">
            Tell us what needs doing and we’ll get back to you with clear next
            steps.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
          <a
            href="#contact"
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#FAF7F0] px-6 text-sm font-black text-[#2F3E34] transition hover:bg-white"
          >
            Request a Free Quote
          </a>

          <a
            href="tel:01633000000"
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#FAF7F0]/30 px-6 text-sm font-black text-[#FAF7F0] transition hover:bg-[#FAF7F0]/10"
          >
            Call 01633 000 000
          </a>
        </div>
      </div>
    </section>
  );
}
