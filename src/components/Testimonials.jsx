const testimonials = [
  {
    quote: "Saifa catered our wedding and every single guest was raving about the food. The flavors were incredible and everything was served with such warmth.",
    name: "Aisha & Omar",
    event: "Wedding Reception",
  },
  {
    quote: "We hired Catered by Saifa for our company lunch and it was the best decision. Professional, delicious, and the team made everyone feel at home.",
    name: "Sarah M.",
    event: "Corporate Lunch",
  },
  {
    quote: "From the first tasting to the last bite at the party, Saifa was incredible. She truly cares about the food and the people she's feeding.",
    name: "Fatima K.",
    event: "Birthday Celebration",
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" aria-label="Testimonials" className="py-24 bg-cream">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-14">
          <p className="text-terracotta text-sm uppercase tracking-widest font-medium mb-3">
            Kind Words
          </p>
          <h2 className="font-serif text-4xl text-brown">
            What our guests say
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map(({ quote, name, event }) => (
            <figure
              key={name}
              className="bg-[#F3EDE4] rounded-2xl p-8 flex flex-col gap-6"
            >
              <span aria-hidden="true" className="font-serif text-5xl text-terracotta/40 leading-none">&ldquo;</span>
              <blockquote className="text-brown-light leading-relaxed flex-1 -mt-4">
                {quote}
              </blockquote>
              <figcaption className="border-t border-brown/10 pt-4">
                <p className="font-semibold text-brown text-sm">{name}</p>
                <p className="text-terracotta text-xs uppercase tracking-wide mt-1">{event}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
