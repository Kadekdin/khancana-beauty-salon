import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { GALLERY_PHOTOS } from "../data";
import { ZoomIn, X, ChevronLeft, ChevronRight, Eye } from "lucide-react";

export default function GalleryExcellence() {
  const [selectedPhotoIdx, setSelectedPhotoIdx] = useState<number | null>(null);

  // Compile all high-quality gallery photos from data
  const photos = [
    {
      url: GALLERY_PHOTOS[0].url,
      title: "Luxury Lounge & Reception",
      description:
        "Welcoming off-white ivory sanctuary built for elite relaxation.",
    },
    {
      url: GALLERY_PHOTOS[1].url,
      title: "Modern Styling Station",
      description:
        "Custom backlit vanity mirrors and ergonomic leather chairs.",
    },
    {
      url: GALLERY_PHOTOS[2].url,
      title: "Kerastase Hair Wash Spa",
      description:
        "Rejuvenating custom wash basins with deep conditioning therapy.",
    },
    {
      url: GALLERY_PHOTOS[3].url,
      title: "Premium Dermaceutical Shelf",
      description:
        "Authorized salon range of original L'Oreal and Kerastase formulas.",
    },
    {
      url: "https://lh3.googleusercontent.com/aida-public/AB6AXuAwlx09o5KY6u61AobLk6dz6bgYql1BmuxLHvrbPRNdOsT98piHihIgL9MdesUATGLJTpdns5Sil2iPbLRRQPU8zqBA6fol8DfXYk0tuWcQ9uwEOCm9OpGRS1y0qo7V0StrZePP50F0ftg4OgKBfMy2yWvydsKGNryqUbNUxgs8rQI7ffDDBpgwUV1-wk_yadMVS20d1uCQq5FIUnvLC_7ibdqZlShf1-AFcsxhf2-62KdN8FUcLI-c",
      title: "HD Makeup Color Palettes",
      description:
        "Ultra-pigmented hypoallergenic custom shadows for long-lasting festive looks.",
    },
    {
      url: "https://lh3.googleusercontent.com/aida-public/AB6AXuAEenIbcN-qOW9xD6wVRU6pJrUPjHuDe2fDTyLuGtEju4wbXXhnMAxlMy8ifMVz3U7js5r8WMjzX904LWL45uNwhLRfaubszuIaDfqtNoY7KQKNwbgo9VJvSK0ir9Ct-J8QJj4hLRJCJeu88Y7etm7hTY5wO8NLh35XJYlEa-IV6PbmLRN714abhLGcXbXgA-tDL-gug2lwWPGjlb_tPxg5Y8MtatUMvBRrfR1MiTuRZWCgirc37DC4",
      title: "Balayage Highlights Art",
      description:
        "Multi-tonal custom strokes to define physical layers beautifully.",
    },
  ];

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedPhotoIdx !== null) {
      setSelectedPhotoIdx((prev) => (prev! + 1) % photos.length);
    }
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedPhotoIdx !== null) {
      setSelectedPhotoIdx(
        (prev) => (prev! - 1 + photos.length) % photos.length,
      );
    }
  };

  return (
    <section id="gallery" className="py-24 bg-background scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="font-sans text-xs uppercase tracking-[0.3em] text-primary font-bold mb-3 block">
            di balik Khancana Beauty Salon
          </span>
          <h2 className="font-headline text-3xl md:text-5xl text-on-surface mb-4">
            Galeri <span className="text-primary italic font-light">Perawatan dan Kecantikan </span>{" "}
            Khancana Beauty Salon
          </h2>
          <div className="w-16 h-[2px] bg-champagne mx-auto mt-6" />
          <p className="font-body text-sm md:text-base text-on-surface/70 mt-6 max-w-2xl mx-auto">
            Yuk, kenali lebih dekat Khancana Beauty Salon melalui galeri kami. Lihat suasana salon, fasilitas yang tersedia, 
            serta berbagai aktivitas tim kami dalam menghadirkan pelayanan dan perawatan terbaik. Temukan pengalaman perawatan yang nyaman 
            dan menyenangkan bersama Khancana.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {photos.map((photo, index) => (
            <div
              key={index}
              onClick={() => setSelectedPhotoIdx(index)}
              className={`group relative rounded-xl overflow-hidden shadow-xs hover:shadow-xl transition-all duration-500 cursor-pointer ${
                index === 2 || index === 5
                  ? "aspect-[2/3] row-span-2"
                  : "aspect-square"
              }`}
            >
              <img
                src={photo.url}
                alt={photo.title}
                className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />

              {/* Elegant dark overlay */}
              <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 md:p-6" />

              {/* Glass magnifier indicator */}
              <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-xs border border-white/30 text-white rounded-full p-2.5 opacity-0 group-hover:opacity-100 transition-all duration-300">
                <ZoomIn size={16} />
              </div>

              {/* Title descriptions */}
              <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300 text-white">
                <span className="text-[10px] uppercase tracking-widest text-champagne font-bold block mb-1">
                  Premium Quality
                </span>
                <h4 className="font-headline text-base md:text-lg font-semibold leading-tight mb-1">
                  {photo.title}
                </h4>
                <p className="font-body text-[10px] md:text-xs text-white/75 leading-relaxed line-clamp-2">
                  {photo.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Modal Carousel */}
        <AnimatePresence>
          {selectedPhotoIdx !== null && (
            <div
              className="fixed inset-0 bg-black/95 backdrop-blur-md flex items-center justify-center z-50 p-4"
              onClick={() => setSelectedPhotoIdx(null)}
            >
              {/* Close button */}
              <button
                onClick={() => setSelectedPhotoIdx(null)}
                className="absolute top-6 right-6 text-white/70 hover:text-white cursor-pointer bg-white/10 hover:bg-white/20 p-2.5 rounded-full backdrop-blur-xs border border-white/10 transition-all z-20"
                aria-label="Close Lightbox"
              >
                <X size={20} />
              </button>

              {/* Prev photo */}
              <button
                onClick={handlePrev}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-white/50 hover:text-white cursor-pointer bg-white/5 hover:bg-white/10 p-3 rounded-full border border-white/15 transition-all z-20"
                aria-label="Previous photo"
              >
                <ChevronLeft size={24} />
              </button>

              {/* Next photo */}
              <button
                onClick={handleNext}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white/50 hover:text-white cursor-pointer bg-white/5 hover:bg-white/10 p-3 rounded-full border border-white/15 transition-all z-20"
                aria-label="Next photo"
              >
                <ChevronRight size={24} />
              </button>

              {/* Focus display block */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="relative max-w-4xl w-full max-h-[85vh] flex flex-col items-center justify-center"
                onClick={(e) => e.stopPropagation()}
              >
                <img
                  src={photos[selectedPhotoIdx].url}
                  alt={photos[selectedPhotoIdx].title}
                  className="max-w-full max-h-[70vh] rounded-lg object-contain shadow-2xl border border-white/10"
                  referrerPolicy="no-referrer"
                />

                {/* Subtitle text */}
                <div className="text-center text-white mt-6 max-w-xl">
                  <h3 className="font-headline text-xl md:text-2xl text-champagne font-semibold mb-2">
                    {photos[selectedPhotoIdx].title}
                  </h3>
                  <p className="font-body text-xs md:text-sm text-white/70 leading-relaxed">
                    {photos[selectedPhotoIdx].description}
                  </p>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
