export default function About() {
  return (
    <section id="about" aria-label="About" className="py-24 bg-cream">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <div className="relative">
            <img
              src="/EventPhotos/IMG_9506.JPG"
              alt="A beautifully presented catering spread by Saifa"
              className="w-full h-[500px] object-cover rounded-2xl shadow-lg"
              loading="lazy"
            />
            {/* Decorative border offset */}
            <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-terracotta/30 rounded-2xl -z-10" />
          </div>

          {/* Text */}
          <div>
            <p className="text-terracotta text-sm uppercase tracking-widest font-medium mb-4">
              Our Story
            </p>
            <h2 className="font-serif text-4xl text-brown leading-snug mb-6">
              Cooking made with care, served with heart
            </h2>
            <p className="text-brown-light leading-relaxed mb-5">
              Hi, I'm Saifa — and food has always been my love language. Growing up, every celebration, every gathering, every quiet evening was marked by the aromas coming from our kitchen.
            </p>
            <p className="text-brown-light leading-relaxed mb-5">
              Catered by Saifa was born from a simple belief: that great food brings people together. Whether it's a wedding reception, a corporate lunch, or a backyard birthday party, I pour the same care into every dish as I would for my own family.
            </p>
            <p className="text-brown-light leading-relaxed">
              Every menu is thoughtfully crafted, every detail considered — because your moments deserve nothing less.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
