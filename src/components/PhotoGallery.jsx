import { useState } from 'react'
import { galleryPhotos } from '../data/reviews'
import { Search } from 'lucide-react'
import { FadeUp, StaggerContainer, StaggerItem } from './Animations'

export default function PhotoGallery() {
  const [lightboxIndex, setLightboxIndex] = useState(null)

  const openLightbox = (index) => setLightboxIndex(index)
  const closeLightbox = () => setLightboxIndex(null)
  const prevPhoto = () => setLightboxIndex((prev) => (prev - 1 + galleryPhotos.length) % galleryPhotos.length)
  const nextPhoto = () => setLightboxIndex((prev) => (prev + 1) % galleryPhotos.length)

  return (
    <section className="py-24 bg-camo-warm relative overflow-hidden" id="gallery">
      <div className="absolute inset-0 bg-gradient-to-b from-camo-black/50 to-transparent" />
      <div className="camo-overlay" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <FadeUp className="text-center mb-16">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-camo-cream mb-4 tracking-wide">
            Our <span className="text-gold-gradient">Work in Action</span>
          </h2>
          <div className="section-divider" />
          <p className="text-camo-cream/60 mt-4 max-w-xl mx-auto">
            From residential repairs to large commercial installations — see Camouflage HVAC on the job.
          </p>
        </FadeUp>

        {/* Gallery Grid */}
        <StaggerContainer className="grid grid-cols-2 md:grid-cols-3 gap-4 auto-rows-[200px] md:auto-rows-[240px]">
          {galleryPhotos.map((photo, index) => (
            <StaggerItem key={photo.id}>
              <div
                className={`relative group cursor-pointer overflow-hidden h-full ${
                  index === 0 ? 'md:col-span-2 md:row-span-2' : ''
                }`}
                style={{ clipPath: 'polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px))' }}
                onClick={() => openLightbox(index)}
                id={`gallery-photo-${photo.id}`}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-camo-black/0 group-hover:bg-camo-black/60 transition-all duration-300 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-center">
                    <Search className="w-10 h-10 text-camo-gold mx-auto mb-2" />
                    <p className="text-camo-cream font-heading text-sm tracking-wider uppercase">
                      {photo.caption}
                    </p>
                  </div>
                </div>
                {/* Gold corner accent */}
                <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-camo-gold/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-camo-gold/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Social CTAs */}
        <FadeUp className="text-center mt-12">
          <p className="text-camo-cream/60 text-sm mb-4">
            See more of our work on social media
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://www.facebook.com/share/1E6MAUujYD/?mibextid=wwXIfr"
              target="_blank"
              rel="noopener noreferrer"
              id="gallery-facebook-btn"
              className="inline-flex items-center gap-2 btn-outline-gold text-sm"
            >
              <svg className="w-5 h-5" fill="#1877F2" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
              View Facebook Page
            </a>
            <a
              href="https://share.google/jciVsKTHp9wAY7UZR"
              target="_blank"
              rel="noopener noreferrer"
              id="gallery-google-btn"
              className="inline-flex items-center gap-2 btn-outline-gold text-sm"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57C21.36 18.39 22.56 15.56 22.56 12.25z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              View Google Profile
            </a>
          </div>
        </FadeUp>
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          <div
            className="relative max-w-5xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={galleryPhotos[lightboxIndex].src}
              alt={galleryPhotos[lightboxIndex].alt}
              className="w-full max-h-[80vh] object-contain"
            />
            <p className="text-center text-camo-cream/80 font-heading mt-4 tracking-wider uppercase text-sm">
              {galleryPhotos[lightboxIndex].caption}
            </p>

            {/* Close */}
            <button
              id="lightbox-close-btn"
              onClick={closeLightbox}
              className="absolute -top-12 right-0 text-camo-cream hover:text-camo-gold text-3xl transition-colors"
              aria-label="Close lightbox"
            >
              ✕
            </button>

            {/* Prev/Next */}
            <button
              id="lightbox-prev-btn"
              onClick={prevPhoto}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-16 w-12 h-12 border border-camo-gold/50 text-camo-gold hover:bg-camo-gold hover:text-camo-black transition-all flex items-center justify-center"
              aria-label="Previous photo"
            >
              ◀
            </button>
            <button
              id="lightbox-next-btn"
              onClick={nextPhoto}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-16 w-12 h-12 border border-camo-gold/50 text-camo-gold hover:bg-camo-gold hover:text-camo-black transition-all flex items-center justify-center"
              aria-label="Next photo"
            >
              ▶
            </button>
          </div>
        </div>
      )}
    </section>
  )
}
