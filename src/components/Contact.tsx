export default function Contact() {
  return (
    <section
      id="contact"
      className="bg-[#FAF7F0] px-5 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 lg:grid-cols-[0.85fr_1fr] lg:items-stretch">
        <div className="max-w-xl">
          <p className="mb-4 text-xs font-black uppercase tracking-[0.22em] text-[#8A5A32]">
            Contact us
          </p>

          <h2 className="text-4xl font-black leading-none tracking-[-0.055em] text-[#2F3E34] sm:text-5xl lg:text-6xl">
            Request a free quote.
          </h2>

          <p className="mt-5 text-base leading-8 text-[#6F6A60] sm:text-lg">
            Send a few details about the job and we’ll get back to you as soon
            as possible.
          </p>

          <div className="mt-8 grid gap-4">
            <div className="rounded-3xl border border-black/10 bg-white/50 p-5">
              <strong className="block font-black text-[#2F3E34]">Phone</strong>
              <a
                href="tel:01633000000"
                className="mt-1 block break-words text-[#6F6A60]"
              >
                01633 000 000
              </a>
            </div>

            <div className="rounded-3xl border border-black/10 bg-white/50 p-5">
              <strong className="block font-black text-[#2F3E34]">Email</strong>
              <a
                href="mailto:hello@crestpropertycare.co.uk"
                className="mt-1 block break-words text-[#6F6A60]"
              >
                hello@crestpropertycare.co.uk
              </a>
            </div>

            <div className="rounded-3xl border border-black/10 bg-white/50 p-5">
              <strong className="block font-black text-[#2F3E34]">
                Location
              </strong>
              <span className="mt-1 block text-[#6F6A60]">
                Based near Newport, South Wales
              </span>
            </div>
          </div>
        </div>

        <form className="grid grid-cols-1 content-start gap-4 rounded-[2rem] border border-black/10 bg-white/60 p-5 shadow-2xl shadow-black/5 sm:grid-cols-2 sm:p-6 lg:h-full">
          <label className="grid gap-2 text-sm font-black text-[#2F3E34]">
            Name
            <input
              type="text"
              name="name"
              placeholder="Your name"
              className="min-w-0 rounded-2xl border border-black/10 bg-[#FAF7F0] px-4 py-3 font-normal text-[#222222] outline-none transition placeholder:text-[#6F6A60]/60 focus:border-[#8A5A32]/50"
            />
          </label>

          <label className="grid gap-2 text-sm font-black text-[#2F3E34]">
            Email
            <input
              type="email"
              name="email"
              placeholder="you@example.com"
              className="min-w-0 rounded-2xl border border-black/10 bg-[#FAF7F0] px-4 py-3 font-normal text-[#222222] outline-none transition placeholder:text-[#6F6A60]/60 focus:border-[#8A5A32]/50"
            />
          </label>

          <label className="grid gap-2 text-sm font-black text-[#2F3E34]">
            Phone
            <input
              type="tel"
              name="phone"
              placeholder="Your phone number"
              className="min-w-0 rounded-2xl border border-black/10 bg-[#FAF7F0] px-4 py-3 font-normal text-[#222222] outline-none transition placeholder:text-[#6F6A60]/60 focus:border-[#8A5A32]/50"
            />
          </label>

          <label className="grid gap-2 text-sm font-black text-[#2F3E34]">
            Service needed
            <select
              name="service"
              defaultValue=""
              className="min-w-0 rounded-2xl border border-black/10 bg-[#FAF7F0] px-4 py-3 font-normal text-[#222222] outline-none transition focus:border-[#8A5A32]/50"
            >
              <option value="" disabled>
                Select a service
              </option>
              <option>Home repairs</option>
              <option>Garden & outdoor work</option>
              <option>Painting & decorating</option>
              <option>Property maintenance</option>
              <option>Something else</option>
            </select>
          </label>

          <label className="grid gap-2 text-sm font-black text-[#2F3E34] sm:col-span-2">
            Message
            <textarea
              name="message"
              rows={5}
              placeholder="Tell us what needs doing..."
              className="min-w-0 resize-y rounded-2xl border border-black/10 bg-[#FAF7F0] px-4 py-3 font-normal text-[#222222] outline-none transition placeholder:text-[#6F6A60]/60 focus:border-[#8A5A32]/50"
            />
          </label>

          <button
            type="submit"
            className="min-h-12 rounded-full bg-[#8A5A32] px-6 text-sm font-black text-[#FAF7F0] transition hover:bg-[#744927] sm:col-span-2"
          >
            Send Message
          </button>

          <p className="text-sm leading-6 text-[#6F6A60] sm:col-span-2">
            Demo form only — no message will be sent from this portfolio
            example.
          </p>
        </form>
      </div>
    </section>
  );
}
