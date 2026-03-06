import { useState, useCallback } from 'react'
import Lightbox from './Lightbox'

const photos = [
  { src: '/EventPhotos/IMG_9664.JPG', alt: 'Catering event spread' },
  { src: '/EventPhotos/IMG_9506.JPG', alt: 'Event food presentation' },
]

export default function Gallery() {
  const [selected, setSelected] = useState(null)
  const handleClose = useCallback(() => setSelected(null), [])

  return (
    <section id="gallery" aria-label="Gallery" className="py-24 bg-[#F3EDE4]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-14">
          <p className="text-terracotta text-sm uppercase tracking-widest font-medium mb-3">
            Our Work
          </p>
          <h2 className="font-serif text-4xl text-brown">
            A taste of what we do
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {photos.map((photo) => (
            <button
              key={photo.src}
              className="overflow-hidden rounded-xl group focus:outline-none focus:ring-2 focus:ring-terracotta"
              onClick={() => setSelected(photo)}
              aria-label={`View ${photo.alt} in full screen`}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
            </button>
          ))}
        </div>
      </div>

      {selected && (
        <Lightbox
          src={selected.src}
          alt={selected.alt}
          onClose={handleClose}
        />
      )}
    </section>
  )
}
