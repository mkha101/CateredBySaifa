export default function Hero() {
  return (
    <section
      id="hero"
      aria-label="Hero"
      className="relative h-screen flex items-center justify-center text-center overflow-hidden"
      style={{
        backgroundImage: 'url(/EventPhotos/IMG_9664.JPG)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Warm overlay */}
      <div className="absolute inset-0 bg-brown/55" />

      {/* Grain texture overlay */}
      <div
        className="absolute inset-0 opacity-20 mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
          backgroundSize: '150px',
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-2xl px-6">
        <p className="text-cream/80 text-sm uppercase tracking-widest mb-4 font-medium">
          Homemade with love
        </p>
        <h1 className="font-serif text-5xl md:text-6xl text-cream leading-tight mb-6">
          Food that feels like home
        </h1>
        <p className="text-cream/85 text-lg mb-10 leading-relaxed">
          From intimate gatherings to grand celebrations, we bring warmth and flavor to every table.
        </p>
        <a
          href="#contact"
          className="inline-block bg-terracotta text-cream px-8 py-4 rounded-full font-medium text-sm tracking-wide hover:bg-terracotta/90 transition-colors duration-200"
        >
          Get in Touch
        </a>
      </div>
    </section>
  )
}
