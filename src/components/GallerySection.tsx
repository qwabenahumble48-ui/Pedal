import { Camera, ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { type GalleryPhoto, schoolConfig } from '../config/schoolConfig';

export function GallerySection() {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredPhotos = useMemo<GalleryPhoto[]>(() => {
    if (activeCategory === 'All') {
      return [...schoolConfig.gallery.items];
    }
    return schoolConfig.gallery.items.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const activePhoto = lightboxIndex !== null ? filteredPhotos[lightboxIndex] ?? null : null;

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredPhotos.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredPhotos.length) % filteredPhotos.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, filteredPhotos.length]);

  return (
    <section id="gallery" className="bg-[#F2F6FC] py-14 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#138A52]">
              Campus &amp; Community
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#08265C]">
              {schoolConfig.gallery.heading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {schoolConfig.gallery.disclaimer}
            </p>
          </div>
        </div>

        {/* Category Filter Buttons (swipeable row on mobile, wrapping grid on larger screens) */}
        <div
          role="tablist"
          aria-label="Gallery categories"
          className="mt-7 sm:mt-8 -mx-4 px-4 sm:mx-0 sm:px-0 flex sm:flex-wrap items-center gap-2 overflow-x-auto pb-2 sm:pb-0"
        >
          {schoolConfig.gallery.categories.map((category) => {
            const isSelected = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setActiveCategory(category);
                  setLightboxIndex(null);
                }}
                className={`rounded-lg px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 min-h-[40px] ${
                  isSelected
                    ? 'bg-[#08265C] text-white shadow-xs'
                    : 'bg-white text-slate-700 border border-slate-200 hover:border-[#08265C]/40 hover:text-[#08265C]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Responsive Photo Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredPhotos.map((photo, index) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setLightboxIndex(index)}
              className="group text-left overflow-hidden rounded-2xl border border-slate-200 bg-white transition-transform duration-200 hover:-translate-y-1 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC928] cursor-pointer"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#08265C]/5">
                {!failedImages[photo.id] ? (
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [photo.id]: true }))
                    }
                    className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center bg-[#08265C] text-white">
                    <Camera className="h-8 w-8 text-[#FFC928] mb-2" />
                    <span className="text-xs font-medium">{photo.category}</span>
                  </div>
                )}

                <div
                  className="absolute inset-0 bg-[#08265C]/0 group-hover:bg-[#08265C]/25 transition-colors duration-200 flex items-center justify-center"
                  aria-hidden="true"
                >
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 rounded-lg bg-white/95 p-2.5 text-[#08265C] shadow-md">
                    <Expand className="h-4 w-4" />
                  </span>
                </div>
              </div>

              <div className="p-4">
                <p className="text-xs font-medium text-slate-500">
                  <span className="text-[#138A52]">{photo.category}</span>
                  <span aria-hidden="true" className="mx-1.5">
                    ·
                  </span>
                  <span>Sample campus photo</span>
                </p>
                <p className="mt-1.5 text-sm font-medium text-[#08265C] line-clamp-2">
                  {photo.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activePhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.caption}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#05193E]/90 p-2 sm:p-4 backdrop-blur-xs"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative flex max-h-[92dvh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-[#08265C] border border-white/15 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3 sm:px-5 sm:py-3.5 text-white shrink-0">
              <div className="min-w-0">
                <p className="text-xs font-medium text-[#FFC928] truncate">
                  {activePhoto.category} · Sample Photograph
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close lightbox"
                className="rounded-lg p-2 text-white/80 hover:bg-white/10 hover:text-white min-h-[44px] min-w-[44px] flex items-center justify-center shrink-0 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative bg-black/40 aspect-[4/3] sm:aspect-[16/10] w-full flex items-center justify-center overflow-hidden">
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                referrerPolicy="no-referrer"
                className="max-h-[60dvh] sm:max-h-[70vh] w-full object-contain"
              />

              {filteredPhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + filteredPhotos.length) % filteredPhotos.length
                      )
                    }
                    aria-label="Previous photo"
                    className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 rounded-lg bg-[#08265C]/85 p-2 sm:p-2.5 text-white hover:bg-[#FFC928] hover:text-[#08265C] transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center border border-white/20 cursor-pointer"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % filteredPhotos.length)
                    }
                    aria-label="Next photo"
                    className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 rounded-lg bg-[#08265C]/85 p-2 sm:p-2.5 text-white hover:bg-[#FFC928] hover:text-[#08265C] transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center border border-white/20 cursor-pointer"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-4 px-4 py-3.5 sm:px-5 sm:py-4 text-white shrink-0">
              <p className="text-xs sm:text-sm text-white/90">{activePhoto.caption}</p>
              <span className="font-mono text-xs tabular-nums text-white/65 shrink-0">
                {lightboxIndex + 1} / {filteredPhotos.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
