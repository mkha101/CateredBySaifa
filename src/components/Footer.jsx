export default function Footer() {
  return (
    <footer className="bg-brown text-cream py-10">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-center md:text-left">
          <p className="font-serif text-lg">Catered by Saifa</p>
          <p className="text-cream/60 text-sm mt-1">Food that feels like home.</p>
        </div>
        <nav aria-label="Footer navigation" className="flex gap-6 text-sm text-cream/60">
          <a
            href="https://instagram.com/cateredbysaifa"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-terracotta transition-colors"
          >
            Instagram
          </a>
          <a href="mailto:hello@cateredbysaifa.com" className="hover:text-terracotta transition-colors">
            Email
          </a>
          <a href="tel:+15550000000" className="hover:text-terracotta transition-colors">
            Phone
          </a>
        </nav>
        <p className="text-cream/40 text-xs">
          &copy; {new Date().getFullYear()} Catered by Saifa. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
