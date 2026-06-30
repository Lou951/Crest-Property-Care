const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-black/10 bg-[#FAF7F0]/90 backdrop-blur-xl">
      <div className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between px-5 sm:px-6 lg:px-8">
        <a
          href="#"
          className="flex items-center gap-3"
          aria-label="Crest Property Care home"
        >
          <span className="grid size-11 place-items-center rounded-2xl bg-[#2F3E34] text-base font-black text-[#FAF7F0]">
            C
          </span>

          <span className="leading-none">
            <span className="block text-base font-black text-[#222222]">
              Crest
            </span>
            <span className="mt-1 block text-xs font-semibold text-[#6F6A60]">
              Property Care
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 text-sm font-bold text-[#6F6A60] md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition hover:text-[#222222]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="hidden rounded-full bg-[#8A5A32] px-5 py-3 text-sm font-black text-[#FAF7F0] transition hover:bg-[#744927] sm:inline-flex"
        >
          Request a Quote
        </a>
      </div>
    </header>
  );
}
