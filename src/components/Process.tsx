const steps = [
  {
    number: "01",
    title: "Tell us what you need",
    text: "Send a message with the job details, property location, and any photos that help explain the work.",
  },
  {
    number: "02",
    title: "Get a clear quote",
    text: "We review the job, ask any useful questions, and explain the expected cost before work begins.",
  },
  {
    number: "03",
    title: "Book a convenient date",
    text: "Once the quote is agreed, we arrange a suitable time and keep you updated if anything changes.",
  },
  {
    number: "04",
    title: "Job completed properly",
    text: "We complete the work carefully, tidy the area, and make sure you are happy with the finish.",
  },
];

export default function Process() {
  return (
    <section className="border-y border-black/10 bg-[#D8D2C4]/35 px-5 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-4 text-xs font-black uppercase tracking-[0.22em] text-[#8A5A32]">
            How it works
          </p>

          <h2 className="text-4xl font-black leading-none tracking-[-0.055em] text-[#2F3E34] sm:text-5xl lg:text-6xl">
            A simple process from quote to completion.
          </h2>

          <p className="mt-5 text-base leading-8 text-[#6F6A60] sm:text-lg">
            Clear communication, practical advice, and no confusion about what
            happens next.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 overflow-hidden rounded-[2rem] border border-black/10 bg-black/10 shadow-xl shadow-black/5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <article key={step.number} className="bg-[#FAF7F0]/80 p-6">
              <span className="grid size-12 place-items-center rounded-full bg-[#2F3E34] text-sm font-black text-[#FAF7F0]">
                {step.number}
              </span>

              <h3 className="mt-8 text-xl font-black leading-tight tracking-[-0.035em] text-[#2F3E34]">
                {step.title}
              </h3>

              <p className="mt-4 text-base leading-7 text-[#6F6A60]">
                {step.text}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
