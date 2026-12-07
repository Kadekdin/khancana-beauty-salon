import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ChevronLeft,
  ChevronRight,
  Star,
  Clock,
  MapPin,
  Phone,
  MessageSquare,
} from "lucide-react";
import { GALLERY_PHOTOS, SALON_INFO } from "../data";

interface HeroSliderProps {
  onBookNow: () => void;
}

export default function HeroSlider({ onBookNow }: HeroSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  // Extend with two beauty feature images for a richer slideshow experience
  const slides = [
    {
      url: GALLERY_PHOTOS[0].url,
      title: "Keindahan yang Personal, Perawatan yang Istimewa",
      subtitle: "Keistimewaan dalam Setiap Sentuhan",
      description:
        "Hadirkan pengalaman perawatan rambut dan kecantikan yang istimewa bersama Khancana Beauty Salon. Didukung pengalaman selama 21 tahun, kami menyediakan berbagai pilihan perawatan, mulai dari rambut, wajah, makeup, hingga manicure dan pedicure, dengan pelayanan profesional yang disesuaikan dengan kebutuhanmu.",
    },
    {
      url: "https://lh3.googleusercontent.com/aida-public/AB6AXuCxQ8gkZzx57wOc_LKOT5TX8U0VF-Lieaq7Y5eGkaTaUj5SRS5VCjf8b5XV1sGUcLkwix7HkDZeGIGNAbC1EqApcPtGmDCCmt9E1MXioWNcbSxGFPTiJCj-LdomDQwWM9d60tXg4PQpTV3ap8DeaXSj1Dz8uUi75V231sjrE52dBAQGt_Oa4EFRn3H61TYJP1D7pAH-Q2GlMG6rjp8MMffDnS3NEplGdwsbHZRaEjpseLXaX_svnVsq",
      title: "Sentuhan Lembut untuk Rambut yang Memesona",
      subtitle: "Seni dalam Setiap Helai Rambut",
      description:
        "Dari potongan rambut hingga pewarnaan, Khancana Beauty Salon menghadirkan berbagai pilihan perawatan dan penataan rambut sesuai gaya dan kepribadianmu. Dengan pengalaman dan keahlian tim kami, setiap detail diperhatikan untuk menciptakan tampilan rambut yang indah, sehat, dan menawan.",
    },
    {
      url: "https://lh3.googleusercontent.com/aida-public/AB6AXuAcAGDlb6aYyE8AMZlu4WXJr4OA0FPWz0rfDxL_RTKpQKeTNZFOPyRnwIMFWhdLE2U4vWiWPCeMZiZUrZmV1ywCnpPRTKdSpvPJnU6pvNUn0iofOTohJgLkcCVKn_ARzP0Eg-gENS3Y91RBypv1P4uN-r_WPtvECjNrXhAXV7uFl4zd8bcMQ6uZLzktaYXhCeIc-iLzDjGEuUVCg_OL0O00whIvEZkFypPCi_nZC4g2XjQfkryrnOGH",
      title: "Perawatan Wajah untuk Kulit Lebih Sehat dan Bercahaya",
      subtitle: "Pancarkan Pesona Kulitmu",
      description:
        "Rawat dan segarkan kulit wajahmu melalui berbagai pilihan perawatan yang disesuaikan dengan kebutuhan kulit. Nikmati pengalaman perawatan yang nyaman dan menenangkan bersama Khancana Beauty Salon.",
    },
    {
      url: GALLERY_PHOTOS[2].url,
      title: "Fasilitas Nyaman dan Kebersihan Terjaga",
      subtitle: "Ruang Perawatan yang Bersih dan Nyaman",
      description:
        "Khancana Beauty Salon senantiasa menjaga kebersihan area dan peralatan perawatan untuk memberikan pengalaman yang nyaman bagi setiap pelanggan. Setiap detail diperhatikan agar kamu dapat menikmati waktu perawatan dengan tenang dan menyenangkan.",
    },
  ];

  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [isHovered, slides.length]);

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section
      id="home"
      className="relative h-[92vh] md:h-screen w-full flex items-center justify-center overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Background Slideshow */}
      <div className="absolute inset-0 z-0 bg-[#161313]">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0.3, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0.3, scale: 0.98 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            style={{ backgroundImage: `url('${slides[currentIndex].url}')` }}
            className="absolute inset-0 bg-cover bg-center brightness-[0.5] contrast-[1.05]"
          />
        </AnimatePresence>
        {/* Soft elegant vignette overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/80" />
      </div>

      {/* Hero content */}
      <div className="relative z-10 text-center px-4 md:px-8 max-w-4xl mx-auto mt-16 md:mt-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="inline-block font-sans text-xs md:text-sm font-semibold tracking-[0.4em] text-champagne mb-4 md:mb-6 uppercase">
              {slides[currentIndex].subtitle}
            </span>
            <h1 className="font-headline text-3xl sm:text-5xl md:text-6xl lg:text-7xl text-white mb-6 md:mb-8 tracking-tight leading-tight">
              {slides[currentIndex].title.split(" & ").map((part, i) => (
                <React.Fragment key={i}>
                  {i > 0 && (
                    <span className="italic font-light text-champagne">
                      {" "}
                      &amp;{" "}
                    </span>
                  )}
                  {part}
                </React.Fragment>
              ))}
            </h1>
            <p className="font-body text-sm md:text-lg text-white/90 mb-8 md:mb-12 max-w-2xl mx-auto leading-relaxed">
              {slides[currentIndex].description}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* Action buttons */}
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-5 justify-center items-center">
          <button
            id="hero-book-btn"
            onClick={onBookNow}
            className="w-full sm:w-auto bg-primary hover:bg-primary/95 text-on-primary px-10 py-4.5 font-sans text-sm font-bold uppercase tracking-widest rounded-lg transition-all duration-300 shadow-xl cursor-pointer hover:scale-[1.02] active:scale-[0.98]"
          >
            Booking Langsung
          </button>
          <a
            id="hero-call-btn"
            href={`tel:${SALON_INFO.phone}`}
            className="w-full sm:w-auto border border-white/30 hover:border-white bg-white/10 hover:bg-white hover:text-on-surface text-white px-10 py-4.5 font-sans text-sm font-bold uppercase tracking-widest rounded-lg transition-all duration-300 backdrop-blur-sm cursor-pointer flex items-center justify-center gap-2"
          >
            <Phone size={16} />
            Hubungi: {SALON_INFO.phone}
          </a>
        </div>
      </div>

      {/* Slide Navigation Arrows */}
      <button
        id="prev-slide-btn"
        onClick={handlePrev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 text-white/50 hover:text-white bg-black/20 hover:bg-black/50 p-2 md:p-3 rounded-full backdrop-blur-sm transition-all cursor-pointer"
        aria-label="Previous image"
      >
        <ChevronLeft size={24} />
      </button>
      <button
        id="next-slide-btn"
        onClick={handleNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 text-white/50 hover:text-white bg-black/20 hover:bg-black/50 p-2 md:p-3 rounded-full backdrop-blur-sm transition-all cursor-pointer"
        aria-label="Next image"
      >
        <ChevronRight size={24} />
      </button>

      {/* Progress Dots / Sliders Indicators */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex gap-2.5">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`h-2.5 rounded-full transition-all duration-500 cursor-pointer ${
              index === currentIndex ? "w-8 bg-champagne" : "w-2.5 bg-white/40"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Micro-Interaction Scroll Indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 hidden md:block">
        <div className="flex flex-col items-center gap-1 opacity-60 hover:opacity-100 transition-opacity">
          <span className="text-[10px] tracking-[0.2em] uppercase text-white font-semibold">
            Scroll
          </span>
          <div className="w-5 h-8 border-2 border-white rounded-full flex justify-center p-1">
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="w-1 h-2 bg-white rounded-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
