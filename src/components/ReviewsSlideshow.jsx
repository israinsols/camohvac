import { useState, useEffect, useCallback } from 'react'
import { reviews } from '../data/reviews'
import { FadeUp } from './Animations'

const GoogleIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57C21.36 18.39 22.56 15.56 22.56 12.25z" fill="#4285F4"/>
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
  </svg>
)

const FacebookIcon = () => (
  <svg className="w-5 h-5" fill="#1877F2" viewBox="0 0 24 24">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
)

function StarRating({ rating }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          className={`w-5 h-5 ${star <= rating ? 'text-camo-gold' : 'text-camo-olive/30'}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  )
}

export default function ReviewsSlideshow() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)
  const [direction, setDirection] = useState('next')
  const [isPaused, setIsPaused] = useState(false)

  // Show 2 reviews at a time on desktop
  const getVisibleReviews = () => {
    const first = reviews[currentIndex % reviews.length]
    const second = reviews[(currentIndex + 1) % reviews.length]
    return [first, second]
  }

  const goTo = useCallback((newIndex, dir = 'next') => {
    if (isAnimating) return
    setIsAnimating(true)
    setDirection(dir)
    setTimeout(() => {
      setCurrentIndex(newIndex)
      setIsAnimating(false)
    }, 300)
  }, [isAnimating])

  const next = useCallback(() => {
    goTo((currentIndex + 2) % reviews.length, 'next')
  }, [currentIndex, goTo])

  const prev = useCallback(() => {
    goTo((currentIndex - 2 + reviews.length) % reviews.length, 'prev')
  }, [currentIndex, goTo])

  useEffect(() => {
    if (isPaused) return
    const interval = setInterval(next, 5000)
    return () => clearInterval(interval)
  }, [next, isPaused])

  const visible = getVisibleReviews()
  const totalSlides = Math.ceil(reviews.length / 2)
  const currentSlide = Math.floor(currentIndex / 2)

  return (
    <section className="py-24 bg-camo-black relative overflow-hidden" id="reviews">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-camo-black via-camo-dark to-camo-olive/10" />
      <div className="camo-overlay" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <FadeUp className="text-center mb-16">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="flex gap-2 items-center">
              <GoogleIcon />
              <span className="text-camo-cream/50 text-sm font-heading tracking-wider">+</span>
              <FacebookIcon />
            </div>
          </div>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-camo-cream mb-4 tracking-wide">
            What Our <span className="text-gold-gradient">Customers Say</span>
          </h2>
          <div className="section-divider" />
          <p className="text-camo-cream/60 mt-4 max-w-xl mx-auto">
            Real reviews from Google and Facebook — honest feedback from real Houston homeowners and businesses.
          </p>
        </FadeUp>

        {/* Review Cards */}
        <div
          className="relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div
            className={`grid grid-cols-1 md:grid-cols-2 gap-6 transition-all duration-300 ${
              isAnimating
                ? direction === 'next'
                  ? 'opacity-0 translate-x-8'
                  : 'opacity-0 -translate-x-8'
                : 'opacity-100 translate-x-0'
            }`}
          >
            {visible.map((review) => (
              <div
                key={review.id}
                className="camo-card group"
              >
                {/* Camo accent corner */}
                <div className="absolute top-0 right-0 w-12 h-12 bg-camo-gold/10 border-l border-b border-camo-gold/30"
                  style={{ clipPath: 'polygon(100% 0, 0 0, 100% 100%)' }}
                />

                {/* Source badge */}
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-2 bg-camo-olive/30 border border-camo-olive/50 px-3 py-1.5 rounded-sm">
                    {review.source === 'google' ? <GoogleIcon /> : <FacebookIcon />}
                    <span className="text-camo-cream/80 text-xs font-heading tracking-wider uppercase">
                      {review.source === 'google' ? 'Google Review' : 'Facebook Review'}
                    </span>
                  </div>
                  <span className="text-camo-cream/40 text-xs">{review.date}</span>
                </div>

                {/* Stars */}
                <StarRating rating={review.rating} />

                {/* Review text */}
                <p className="text-camo-cream/80 text-sm leading-relaxed my-5 italic">
                  "{review.text}"
                </p>

                {/* Reviewer */}
                <div className="flex items-center gap-3 pt-4 border-t border-camo-olive/30">
                  <div className="w-10 h-10 bg-camo-gold/20 border border-camo-gold/40 flex items-center justify-center font-heading text-camo-gold font-bold text-lg">
                    {review.avatar}
                  </div>
                  <div>
                    <div className="font-heading text-camo-cream font-semibold tracking-wide">
                      {review.name}
                    </div>
                    <div className="text-camo-cream/40 text-xs">Verified Customer</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-6 mt-10">
            <button
              id="reviews-prev-btn"
              onClick={prev}
              className="w-12 h-12 border-2 border-camo-gold/50 text-camo-gold hover:bg-camo-gold hover:text-camo-black transition-all duration-300 flex items-center justify-center"
              style={{ clipPath: 'polygon(6px 0%, 100% 0%, calc(100% - 6px) 100%, 0% 100%)' }}
              aria-label="Previous reviews"
            >
              ◀
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {Array.from({ length: totalSlides }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i * 2)}
                  className={`transition-all duration-300 ${
                    i === currentSlide
                      ? 'w-8 h-2 bg-camo-gold'
                      : 'w-2 h-2 bg-camo-olive/50 hover:bg-camo-gold/50'
                  }`}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>

            <button
              id="reviews-next-btn"
              onClick={next}
              className="w-12 h-12 border-2 border-camo-gold/50 text-camo-gold hover:bg-camo-gold hover:text-camo-black transition-all duration-300 flex items-center justify-center"
              style={{ clipPath: 'polygon(6px 0%, 100% 0%, calc(100% - 6px) 100%, 0% 100%)' }}
              aria-label="Next reviews"
            >
              ▶
            </button>
          </div>
        </div>

        {/* CTA to leave review */}
        <div className="text-center mt-12 flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="https://share.google/jciVsKTHp9wAY7UZR"
            target="_blank"
            rel="noopener noreferrer"
            id="google-review-btn"
            className="inline-flex items-center gap-2 btn-outline-gold text-sm"
          >
            <GoogleIcon />
            Leave a Google Review
          </a>
          <a
            href="https://www.facebook.com/share/1E6MAUujYD/?mibextid=wwXIfr"
            target="_blank"
            rel="noopener noreferrer"
            id="facebook-review-btn"
            className="inline-flex items-center gap-2 btn-outline-gold text-sm"
          >
            <FacebookIcon />
            Review on Facebook
          </a>
        </div>
      </div>
    </section>
  )
}
