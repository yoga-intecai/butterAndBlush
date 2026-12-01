import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'

export default function GalleryGrid({ images, limit }) {
  const [activeIndex, setActiveIndex] = useState(null)
  const closeButtonRef = useRef(null)
  const visibleImages = limit ? images.slice(0, limit) : images

  const close = useCallback(() => setActiveIndex(null), [])
  const showNext = useCallback(() => {
    setActiveIndex((current) => (current === null ? null : (current + 1) % visibleImages.length))
  }, [visibleImages.length])
  const showPrevious = useCallback(() => {
    setActiveIndex((current) => (current === null ? null : (current - 1 + visibleImages.length) % visibleImages.length))
  }, [visibleImages.length])

  useEffect(() => {
    if (activeIndex === null) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') close()
      if (event.key === 'ArrowRight') showNext()
      if (event.key === 'ArrowLeft') showPrevious()
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', handleKeyDown)
    closeButtonRef.current?.focus()

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [activeIndex, close, showNext, showPrevious])

  return (
    <>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
        {visibleImages.map((image, index) => (
          <button
            key={image.id}
            type="button"
            onClick={() => setActiveIndex(index)}
            className={`group relative overflow-hidden rounded-3xl bg-sand shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-soft ${
              index % 5 === 0 || index % 7 === 0 ? 'aspect-[3/4]' : 'aspect-square'
            }`}
            aria-label={`View ${image.caption}`}
          >
            <img
              src={image.src}
              alt={image.alt}
              loading="lazy"
              className="image-cover transition-transform duration-700 group-hover:scale-110"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-cocoa/75 via-cocoa/0 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            <span className="absolute bottom-0 left-0 right-0 translate-y-3 p-4 text-left text-xs font-semibold text-cream opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
              {image.caption}
            </span>
          </button>
        ))}
      </div>

      {activeIndex !== null ? (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-cocoa/90 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={`${visibleImages[activeIndex].caption} image viewer`}
          onClick={close}
        >
          <div className="relative w-full max-w-4xl" onClick={(event) => event.stopPropagation()}>
            <img
              src={visibleImages[activeIndex].src}
              alt={visibleImages[activeIndex].alt}
              className="mx-auto max-h-[78vh] w-auto max-w-full rounded-4xl object-contain shadow-float"
            />
            <button
              ref={closeButtonRef}
              type="button"
              onClick={close}
              className="absolute -top-3 -right-3 flex h-11 w-11 items-center justify-center rounded-full bg-cream text-cocoa shadow-float transition hover:bg-blush"
              aria-label="Close image viewer"
            >
              <X size={20} aria-hidden="true" />
            </button>
            {visibleImages.length > 1 ? (
              <>
                <button
                  type="button"
                  onClick={showPrevious}
                  className="absolute left-0 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-cream/95 text-cocoa shadow-float transition hover:bg-blush sm:-left-5"
                  aria-label="Previous image"
                >
                  <ChevronLeft size={22} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  className="absolute right-0 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-cream/95 text-cocoa shadow-float transition hover:bg-blush sm:-right-5"
                  aria-label="Next image"
                >
                  <ChevronRight size={22} aria-hidden="true" />
                </button>
              </>
            ) : null}
            <p className="mt-5 text-center text-sm font-semibold text-cream/85">
              {visibleImages[activeIndex].caption} · {activeIndex + 1} of {visibleImages.length}
            </p>
          </div>
        </div>
      ) : null}
    </>
  )
}
