const reviews = [
  {
    name: "Sarah M.",
    location: "Newport",
    text: "Reliable, friendly, and did exactly what they said they would. The garden looks completely different.",
    featured: false,
  },
  {
    name: "James R.",
    location: "Cardiff",
    text: "Great communication from start to finish. We had several small jobs around the house and everything was completed neatly.",
    featured: true,
  },
  {
    name: "Helen T.",
    location: "Cwmbran",
    text: "Turned up on time, gave a fair quote, and left the place spotless. Would happily recommend.",
    featured: false,
  },
];

export default function Reviews() {
  return (
    <section
      id="reviews"
      className="bg-[#FAF7F0] px-5 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="mb-4 text-xs font-black uppercase tracking-[0.22em] text-[#8A5A32]">
            Customer reviews
          </p>

          <h2 className="text-4xl font-black leading-none tracking-[-0.055em] text-[#2F3E34] sm:text-5xl lg:text-6xl">
            Trusted by homeowners across South Wales.
          </h2>

          <p className="mt-5 max-w-2xl text-base leading-8 text-[#6F6A60] sm:text-lg">
            Friendly service, clear quotes, and property work completed with
            care.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {reviews.map((review) => (
            <article
              key={review.name}
              className={[
                "flex min-h-72 flex-col justify-between rounded-[2rem] border border-black/10 p-6 shadow-xl shadow-black/5",
                review.featured
                  ? "bg-gradient-to-br from-[#2F3E34] to-[#2F3E34]/80 text-[#FAF7F0]"
                  : "bg-white/55 text-[#222222]",
              ].join(" ")}
            >
              <div>
                <div
                  className={[
                    "text-sm tracking-[0.18em]",
                    review.featured ? "text-[#D8D2C4]" : "text-[#8A5A32]",
                  ].join(" ")}
                  aria-label="5 out of 5 stars"
                >
                  ★★★★★
                </div>

                <p
                  className={[
                    "mt-8 text-lg leading-8",
                    review.featured ? "text-[#FAF7F0]/80" : "text-[#6F6A60]",
                  ].join(" ")}
                >
                  “{review.text}”
                </p>
              </div>

              <div className="mt-8">
                <strong
                  className={[
                    "block font-black",
                    review.featured ? "text-[#FAF7F0]" : "text-[#2F3E34]",
                  ].join(" ")}
                >
                  {review.name}
                </strong>
                <span
                  className={[
                    "mt-1 block text-sm",
                    review.featured ? "text-[#FAF7F0]/65" : "text-[#6F6A60]",
                  ].join(" ")}
                >
                  {review.location}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
