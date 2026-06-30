import Image from "next/image";

const projects = [
  {
    location: "Newport",
    title: "Garden Fence Replacement",
    text: "Old damaged fencing removed and replaced with a clean timber finish to make the garden safer, tidier, and more private.",
    image: "/images/project-fence.png",
    alt: "New timber garden fence with lawn and patio",
  },
  {
    location: "Cardiff",
    title: "Rental Property Refresh",
    text: "Minor repairs, painting, and finishing touches completed before new tenants moved into the property.",
    image: "/images/project-refresh.png",
    alt: "Freshly decorated empty room with neutral walls and wooden flooring",
  },
  {
    location: "Cwmbran",
    title: "Patio & Pressure Washing",
    text: "Outdoor paving cleaned, repaired, and refreshed ready for the summer months.",
    image: "/images/project-patio.png",
    alt: "Clean stone patio beside a garden lawn",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="bg-[#FAF7F0] px-5 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="mb-4 text-xs font-black uppercase tracking-[0.22em] text-[#8A5A32]">
            Recent work
          </p>

          <h2 className="text-4xl font-black leading-none tracking-[-0.055em] text-[#2F3E34] sm:text-5xl lg:text-6xl">
            Practical improvements, finished neatly.
          </h2>

          <p className="mt-5 max-w-2xl text-base leading-8 text-[#6F6A60] sm:text-lg">
            A few examples of the type of repair, garden, and property
            improvement work homeowners often need help with.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.title}
              className="overflow-hidden rounded-[2rem] border border-black/10 bg-white/55 shadow-xl shadow-black/5 transition hover:-translate-y-1 hover:border-[#8A5A32]/30 hover:shadow-2xl hover:shadow-black/10"
            >
              <div className="relative min-h-56 overflow-hidden border-b border-black/10">
                <Image
                  src={project.image}
                  alt={project.alt}
                  fill
                  className="object-cover"
                />
                <div className="absolute -right-16 -top-20 size-56 rounded-full bg-[#FAF7F0]/35" />
                <div className="absolute -bottom-16 -left-12 size-44 rounded-full bg-[#FAF7F0]/35" />

                {project.title === "Rental Property Refresh" && (
                  <>
                    <div className="absolute left-10 top-12 h-36 w-24 rounded-t-2xl bg-[#2F3E34]/20" />
                    <div className="absolute left-36 top-20 h-28 w-28 rounded-2xl bg-[#8A5A32]/15" />
                    <div className="absolute bottom-10 right-12 h-24 w-32 rounded-2xl bg-[#2F3E34]/15" />
                  </>
                )}
              </div>

              <div className="p-6">
                <span className="text-xs font-black uppercase tracking-[0.16em] text-[#8A5A32]">
                  {project.location}
                </span>

                <h3 className="mt-3 text-2xl font-black leading-none tracking-[-0.045em] text-[#2F3E34]">
                  {project.title}
                </h3>

                <p className="mt-4 text-base leading-7 text-[#6F6A60]">
                  {project.text}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
