export default function Footer() {
  return (
    <footer className="bg-[#2F3E34] px-5 py-12 text-[#FAF7F0] sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 lg:grid-cols-[1.2fr_0.6fr_1fr]">
        <div>
          <a
            href="#"
            className="flex items-center gap-3"
            aria-label="Crest Property Care home"
          >
            <span className="grid size-11 place-items-center rounded-2xl bg-[#FAF7F0] text-base font-black text-[#2F3E34]">
              C
            </span>

            <span className="leading-none">
              <span className="block text-base font-black text-[#FAF7F0]">
                Crest
              </span>
              <span className="mt-1 block text-xs font-semibold text-[#FAF7F0]/65">
                Property Care
              </span>
            </span>
          </a>

          <p className="mt-5 max-w-md text-base leading-7 text-[#FAF7F0]/70">
            Home repairs, garden improvements, and property maintenance across
            South Wales.
          </p>
        </div>

        <div>
          <strong className="mb-4 block text-[#D8D2C4]">Services</strong>
          <div className="grid gap-2 text-[#FAF7F0]/70">
            <a href="#services" className="transition hover:text-[#FAF7F0]">
              Home repairs
            </a>
            <a href="#services" className="transition hover:text-[#FAF7F0]">
              Garden work
            </a>
            <a href="#services" className="transition hover:text-[#FAF7F0]">
              Painting
            </a>
            <a href="#services" className="transition hover:text-[#FAF7F0]">
              Maintenance
            </a>
          </div>
        </div>

        <div>
          <strong className="mb-4 block text-[#D8D2C4]">Demo project</strong>
          <p className="max-w-md text-base leading-7 text-[#FAF7F0]/70">
            Demo website created by Ablaze Tech Services. Crest Property Care is
            a fictional business used for portfolio purposes.
          </p>
        </div>
      </div>
    </footer>
  );
}
