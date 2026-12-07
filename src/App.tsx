import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Scissors,
  MapPin,
  Phone,
  Clock,
  Star,
  Award,
  ShieldCheck,
  Heart,
  ChevronRight,
  Smile,
  Trash2,
  CheckCircle2,
  X,
  Smartphone,
  CalendarDays,
  User,
  Wallet,
  HeartHandshake,
  Sparkles,
} from "lucide-react";

import { SALON_INFO } from "./data";
import { Service, Booking } from "./types";
import HeroSlider from "./components/HeroSlider";
import ServicesMenu from "./components/ServicesMenu";
import BeforeAfter from "./components/BeforeAfter";
import ReviewsSection from "./components/ReviewsSection";
import BookingForm from "./components/BookingForm";
import InteractiveMap from "./components/InteractiveMap";
import GalleryExcellence from "./components/GalleryExcellence";

export default function App() {
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [savedAppointments, setSavedAppointments] = useState<Booking[]>([]);
  const [showAppointmentsModal, setShowAppointmentsModal] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Load saved appointments from localstorage on mount
  useEffect(() => {
    loadAppointments();

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const loadAppointments = () => {
    const stored = localStorage.getItem("premium_salon_appointments");
    if (stored) {
      try {
        setSavedAppointments(JSON.parse(stored));
      } catch (e) {
        setSavedAppointments([]);
      }
    }
  };

  const handleSelectService = (service: Service) => {
    setSelectedService(service);
    // Scroll automatically to booking section
    const bookingSec = document.getElementById("booking-section");
    if (bookingSec) {
      bookingSec.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleBookingSuccess = (newBooking: Booking) => {
    // Reload localstorage appointments list
    loadAppointments();
  };

  const handleCancelAppointment = (id: string) => {
    const storedStr = localStorage.getItem("premium_salon_appointments");
    if (storedStr) {
      try {
        const appts: Booking[] = JSON.parse(storedStr);
        const filtered = appts.filter((a) => a.id !== id);
        localStorage.setItem(
          "premium_salon_appointments",
          JSON.stringify(filtered),
        );
        setSavedAppointments(filtered);
      } catch (e) {}
    }
  };

  return (
    <div className="min-h-screen bg-background font-sans text-on-surface flex flex-col antialiased selection:bg-primary/20 select-none">
      {/* Top Floating Alert if there is an upcoming appointment */}
      {savedAppointments.length > 0 && (
        <div className="bg-primary/95 text-on-primary py-1 px-4 text-center text-xs font-sans tracking-wide flex justify-center items-center gap-2 relative z-50 shadow-md">
          <CalendarDays size={14} className="animate-pulse" />
          <span>
            Kamu memiliki{" "}
            <strong>
              {savedAppointments.length} jadwal kecantikan mendatang
              {savedAppointments.length > 1 ? "s" : ""}
            </strong>{" "}
            di Khancana Beauty Salon.
          </span>
          <button
            onClick={() => setShowAppointmentsModal(true)}
            className="underline ml-2 hover:text-champagne font-bold cursor-pointer"
          >
            Kelola Jadwal
          </button>
        </div>
      )}

      {/* Header Navigation */}
      <header
        className={`fixed top-0 w-full z-40 transition-all duration-300 ${
          isScrolled
            ? "bg-background/95 backdrop-blur-md shadow-md py-4 border-b border-champagne/15"
            : "bg-transparent py-6"
        }`}
      >
        <nav className="max-w-7xl mx-auto px-4 md:px-8 flex justify-between items-center w-full">
          {/* Logo brand */}
          <a href="#home" className="flex flex-col select-none group">
            <span className="font-headline text-2xl md:text-3xl text-on-surface font-bold tracking-tight leading-none">
              Khancana Beauty{" "}
              <span className="font-normal italic text-primary">Salon</span>
            </span>
            <span className="text-[9px] uppercase tracking-[0.3em] text-on-surface/50 font-bold mt-1 group-hover:text-primary transition-colors">
              Sading, Badung
            </span>
          </a>

          {/* Nav links */}
          <div className="hidden lg:flex items-center gap-8">
            <a
              href="#home"
              className="font-sans text-xs uppercase tracking-[0.2em] font-bold text-on-surface/75 hover:text-primary transition-colors"
            >
              Beranda
            </a>
            <a
              href="#about"
              className="font-sans text-xs uppercase tracking-[0.2em] font-bold text-on-surface/75 hover:text-primary transition-colors"
            >
              Tentang Kami
            </a>
            <a
              href="#services"
              className="font-sans text-xs uppercase tracking-[0.2em] font-bold text-on-surface/75 hover:text-primary transition-colors"
            >
              Layanan Kami
            </a>
            <a
              href="#transformations"
              className="font-sans text-xs uppercase tracking-[0.2em] font-bold text-on-surface/75 hover:text-primary transition-colors"
            >
              Perubahan
            </a>
            <a
              href="#gallery"
              className="font-sans text-xs uppercase tracking-[0.2em] font-bold text-on-surface/75 hover:text-primary transition-colors"
            >
              Gallery
            </a>
            <a
              href="#reviews"
              className="font-sans text-xs uppercase tracking-[0.2em] font-bold text-on-surface/75 hover:text-primary transition-colors"
            >
              Ulasan
            </a>
            <a
              href="#contact"
              className="font-sans text-xs uppercase tracking-[0.2em] font-bold text-on-surface/75 hover:text-primary transition-colors"
            >
              Lokasi
            </a>
          </div>

          {/* Quick buttons */}
          <div className="flex items-center gap-3">
            {savedAppointments.length > 0 && (
              <button
                onClick={() => setShowAppointmentsModal(true)}
                className="p-2.5 rounded-full bg-[#FAF7F2] border border-champagne hover:border-primary text-on-surface transition-all cursor-pointer relative"
                aria-label="Appointments cart"
              >
                <CalendarDays size={18} />
                <span className="absolute -top-1 -right-1 bg-primary text-on-primary font-bold text-[9px] h-4 w-4 rounded-full flex items-center justify-center">
                  {savedAppointments.length}
                </span>
              </button>
            )}

            <button
              onClick={() => {
                const bookingSec = document.getElementById("booking-section");
                if (bookingSec)
                  bookingSec.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                  });
              }}
              className="bg-primary hover:bg-primary/95 text-on-primary px-3 py-2 rounded-lg text-xs font-sans uppercase tracking-widest font-bold transition-all shadow-sm cursor-pointer hover:scale-[1.02]"
            >
              Booking
            </button>
          </div>
        </nav>
      </header>

      {/* Main content layouts */}
      <main className="flex-grow">
        {/* Autoplay Hero Gallery Slider */}
        <HeroSlider
          onBookNow={() => {
            const bookingSec = document.getElementById("booking-section");
            if (bookingSec)
              bookingSec.scrollIntoView({ behavior: "smooth", block: "start" });
          }}
        />

        {/* Brand Philosophy - About Us */}
        <section id="about" className="py-24 bg-surface scroll-mt-20">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
              {/* Image side - 6 columns */}
              <div className="lg:col-span-6 relative">
                <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl relative border border-champagne/20">
                  <img
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBdsK7ZTGkQATxvL04eR1yY1Cnib8dK9DrMpiwwRIxn5u7wjR4a4pQ_AiH5MhVYYLwRUu8TOaHB1GZLcZLdRsqC5DaSOd6UfRrB6GLj2tDAr8fdHt_IGDgor_peA25nvz27p_sI6DWHq7i24AwD0RdbED0lwF91d1kqKk_-xq1j_Q5p2KnEUIfBruXvkz5wc8lg4bzsZAGlgdG-0YKtDZWUS1Kf0PRjYZM4u1J0vg2Q4lplgfcwpc4P"
                    alt="Senior beautician offering facial therapy"
                    className="w-full h-full object-cover brightness-[0.98] contrast-[1.02]"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                </div>

                {/* Floating experience badge */}
                <div className="absolute -bottom-6 -right-6 bg-[#1e1717] text-white p-6 rounded-2xl shadow-2xl max-w-[180px] text-center border border-white/5 hidden sm:block">
                  <span className="font-headline text-4xl font-bold text-champagne block mb-1">
                    21+
                  </span>
                  <span className="font-sans text-[10px] font-bold uppercase tracking-widest text-white/70">
                    Pengalaman Perawatan Kecantikan
                  </span>
                </div>
              </div>

              {/* Text side - 6 columns */}
              <div className="lg:col-span-6 space-y-6">
                <span className="font-sans text-xs uppercase tracking-[0.3em] text-primary font-bold block">
                  Filosofi Khancana Beauty Salon
                </span>
                <h2 className="font-headline text-3xl md:text-5xl text-on-surface leading-tight">
                  Selalu Menghadirkan Keindahan dan{" "}
                  <span className="italic font-light text-primary">
                    Perawatan Kualitas Terbaik
                  </span>
                </h2>

                <p className="font-body text-sm md:text-base text-on-surface/75 leading-relaxed">
                  Lebih dari sekedar salon,{" "}
                  <strong>Khancana Beauty Salon</strong> adalah salon istimewa
                  untuk perawatan rambut dan kulit yang mengutamakan pengalaman
                  mewah dan personal. Berbekal pengalaman lebih dari 21 tahun,
                  kami mengutamakan kualitas, kenyamanan, dan perhatian pada
                  setiap detail, agar kamu selalu tampil dan merasa percaya
                  diri.
                </p>

                {/* Micro highlights bullet boxes */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-champagne/20">
                  <div className="flex gap-3.5 items-center">
                    <div className="w-10 h-10 rounded-full bg-primary/15 flex items-center justify-center text-primary shrink-0">
                      <Award size={18} />
                    </div>
                    <div>
                      <h4 className="font-sans text-xs font-bold uppercase tracking-wider text-on-surface">
                        Certified Artisans
                      </h4>
                      <p className="text-[11px] font-body text-on-surface/60">
                        Globally certified styling team
                      </p>
                    </div>
                  </div>
                </div>

                {/* Rating display */}
                <div className="bg-[#FAF7F2] p-4.5 rounded-xl border border-champagne/20 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mt-8">
                  <div className="flex items-center gap-2.5">
                    <span className="text-3xl font-headline font-bold text-on-surface">
                      5.0
                    </span>
                    <div>
                      <div className="flex text-yellow-500 mb-0.5">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star
                            key={s}
                            size={13}
                            className="fill-yellow-500 stroke-yellow-500"
                          />
                        ))}
                      </div>
                      <span className="text-[10px] text-on-surface/50 font-bold uppercase tracking-widest block font-sans">
                        Ulasan Pelanggan
                      </span>
                    </div>
                  </div>
                  <a
                    href="#reviews"
                    className="text-xs uppercase tracking-widest font-bold text-primary font-sans hover:underline flex items-center gap-1.5"
                  >
                    Lihat Ulasan Pelanggan ({SALON_INFO.reviewsCount})
                    <ChevronRight size={14} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Premium Bento-Grid Why Choose Us */}
        <section className="bg-surface-variant/45 py-24 border-t border-champagne/15">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            {/* Header */}
            <div className="text-center mb-16">
              <span className="font-sans text-xs uppercase tracking-[0.3em] text-primary font-bold mb-3 block">
                Standar Perawatan
              </span>
              <h2 className="font-headline text-3xl md:text-5xl text-on-surface">
                Mengapa Pelanggan Memilih{" "}
                <span className="italic font-light text-primary">
                  Khancana Beauty Salon
                </span>
              </h2>
              <div className="w-16 h-[2px] bg-champagne mx-auto mt-6" />
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-surface p-8 rounded-xl border border-champagne/15 hover:border-primary/20 hover:shadow-lg transition-all duration-300">
                <Wallet size={24} className="text-primary mb-5" />
                <h3 className="font-headline text-lg font-semibold text-on-surface mb-2">
                  Harga Bersahabat
                </h3>
                <p className="font-body text-xs md:text-sm text-on-surface/70 leading-relaxed">
                  Menikmati perawatan berkualitas tidak harus mahal. Khancana
                  Salon menghadirkan berbagai pilihan perawatan dengan harga
                  yang ramah di kantong, tanpa mengesampingkan kualitas layanan.
                </p>
              </div>

              <div className="bg-surface p-8 rounded-xl border border-champagne/15 hover:border-primary/20 hover:shadow-lg transition-all duration-300">
                <HeartHandshake size={24} className="text-primary mb-5" />
                <h3 className="font-headline text-lg font-semibold text-on-surface mb-2">
                  Melayani Dengan Sepenuh Hati
                </h3>
                <p className="font-body text-xs md:text-sm text-on-surface/70 leading-relaxed">
                  Kami percaya kenyamanan dimulai dari pelayanan yang baik.
                  Dengan sikap ramah dan penuh perhatian, tim Khancana siap
                  menyambut dan melayani setiap pelanggan dengan sepenuh hati.
                </p>
              </div>

              <div className="bg-surface p-8 rounded-xl border border-champagne/15 hover:border-primary/20 hover:shadow-lg transition-all duration-300">
                <Sparkles size={24} className="text-primary mb-5" />
                <h3 className="font-headline text-lg font-semibold text-on-surface mb-2">
                  Perawatan Berkualitas
                </h3>
                <p className="font-body text-xs md:text-sm text-on-surface/70 leading-relaxed">
                  Setiap perawatan dilakukan dengan penuh perhatian untuk
                  memberikan hasil yang maksimal. Kami mengutamakan kualitas
                  treatment agar kamu merasa lebih segar, terawat, dan percaya
                  diri.
                </p>
              </div>

              <div className="bg-surface p-8 rounded-xl border border-champagne/15 hover:border-primary/20 hover:shadow-lg transition-all duration-300">
                <CheckCircle2 size={24} className="text-primary mb-5" />
                <h3 className="font-headline text-lg font-semibold text-on-surface mb-2">
                  Kepercayaan dan Dedikasi
                </h3>
                <p className="font-body text-xs md:text-sm text-on-surface/70 leading-relaxed">
                  Selama 21 tahun, Khancana Beauty Salon terus menghadirkan
                  pelayanan dan perawatan kecantikan dengan sepenuh hati.
                  Kepercayaan pelanggan menjadi bukti komitmen kami untuk
                  menjaga kualitas dan memberikan pengalaman perawatan terbaik
                  di setiap kunjungan.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Tabbed Category Services Menu */}
        <ServicesMenu onSelectService={handleSelectService} />

        {/* Interactive Before-After Transformation Gallery */}
        <BeforeAfter />

        {/* Interactive Bento Gallery with Lightbox zoom */}
        <GalleryExcellence />

        {/* Verified Google Reviews & Customer reviews forms */}
        <ReviewsSection />

        {/* Fully Interactive Booking Form with slot estimator */}
        <BookingForm
          selectedService={selectedService}
          onBookingSuccess={handleBookingSuccess}
        />

        {/* Live Interactive Map, Directions and phone links */}
        <InteractiveMap />
      </main>

      {/* Luxury Footer */}
      <footer className="bg-[#1e1717] text-white/95 border-t border-white/5 pt-16">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-12 gap-12 pb-16">
          {/* Brand Col - 5 columns */}
          <div className="md:col-span-5 space-y-6">
            <h3 className="font-headline text-3xl font-bold tracking-tight">
              Khancana Beauty{" "}
              <span className="font-normal italic text-champagne">Salon</span>
            </h3>
            <p className="font-body text-xs md:text-sm text-white/70 leading-relaxed max-w-sm">
              Dengan pengalaman selama 21 tahun di dunia kecantikan, Khancana
              Salon menghadirkan beragam perawatan istimewa untuk menyempurnakan
              penampilanmu. Mulai dari perawatan rambut dan wajah hingga makeup
              untuk berbagai momen spesial, setiap layanan dirancang dengan
              penuh perhatian agar kamu mendapatkan hasil yang sesuai dengan
              keinginan dan kebutuhanmu.
            </p>
            <div className="flex gap-2.5 text-xs text-champagne font-sans font-semibold uppercase tracking-wider items-center">
              <Star size={14} className="fill-champagne text-champagne" />
              <span>5.0 Rating ({SALON_INFO.reviewsCount} Google Reviews)</span>
            </div>
          </div>

          {/* Useful categories Links - 3 columns */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-champagne">
              Pilihan Layanan
            </h4>
            <ul className="space-y-2.5 font-body text-xs text-white/70">
              <li>
                <a
                  href="#services"
                  className="hover:text-champagne transition-colors"
                >
                  Luxury Hair Botox
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="hover:text-champagne transition-colors"
                >
                  Keratin Smoothing
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="hover:text-champagne transition-colors"
                >
                  Advanced Hydra Facial
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="hover:text-champagne transition-colors"
                >
                  Royal Bridal Makeup
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="hover:text-champagne transition-colors"
                >
                  Spa Manicure &amp; Pedicure
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Details - 4 columns */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-champagne">
              Lihat Lebih Lanjut
            </h4>
            <ul className="space-y-3 font-body text-xs text-white/70 leading-relaxed">
              <li className="flex gap-2.5 items-start">
                <MapPin size={15} className="text-champagne shrink-0 mt-0.5" />
                <span>{SALON_INFO.address}</span>
              </li>
              <li className="flex gap-2.5 items-center">
                <Phone size={15} className="text-champagne shrink-0" />
                <a
                  href={`tel:${SALON_INFO.phone}`}
                  className="hover:underline text-white font-bold"
                >
                  {SALON_INFO.displayPhone} / {SALON_INFO.phone}
                </a>
              </li>
              <li className="flex gap-2.5 items-center">
                <Clock size={15} className="text-champagne shrink-0" />
                <span>
                  Buka setiap hari: {SALON_INFO.timeRange} (kecuali
                  Rahinan){" "}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright line */}
        <div className="border-t border-white/5 py-8 text-center text-white/40 font-body text-[10px] uppercase tracking-[0.3em] max-w-7xl mx-auto px-4">
          <p>
            © 2026 Khancana Beauty Salon. All Rights Reserved. Sentuhan Istimewa
            untuk Kecantikanmu.
          </p>
        </div>
      </footer>

      {/* Floating Action WhatsApp and Phone shortcuts */}
      <div className="fixed bottom-6 right-6 flex flex-col gap-3.5 z-40">
        {/* WhatsApp Button */}
        <a
          href={`https://wa.me/919016852181?text=Hello!%20I'd%20like%20to%20inquire%20about%20booking%20a%20hair/skin%20session%20at%20Premium%20Beauty%20Salon.`}
          target="_blank"
          rel="noopener noreferrer"
          className="w-12 h-12 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-transform duration-300 cursor-pointer"
          aria-label="Chat on WhatsApp"
        >
          <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
            <path d="M12.012 2c-5.508 0-9.987 4.479-9.987 9.988 0 1.757.455 3.409 1.25 4.852l-1.327 4.845 4.959-1.302c1.407.766 3.006 1.205 4.704 1.205 5.508 0 9.988-4.479 9.988-9.988 0-5.508-4.48-9.988-9.988-9.988zm5.405 14.232c-.229.644-1.323 1.188-1.83 1.267-.473.074-.537.476-3.048-.521-2.981-1.186-4.915-4.208-5.063-4.405-.148-.197-1.207-1.605-1.207-3.064 0-1.458.763-2.175 1.033-2.472.27-.297.59-.371.787-.371.197 0 .394.002.566.01.178.009.418-.068.656.505.239.574.815 1.984.887 2.131.072.148.12.32.02.519-.1.197-.15.32-.297.493-.148.173-.31.385-.443.516-.148.146-.303.306-.131.604.172.297.766 1.263 1.64 2.04.874.776 1.611 1.017 1.908 1.165.297.148.471.124.646-.076.175-.2.743-.865.941-1.162.197-.297.394-.247.666-.148.271.1.1.1.1.1l1.722.859c.271.135.452.203.52.321.068.118.068.685-.161 1.329z" />
          </svg>
        </a>

        {/* Quick Phone Call Button */}
        <a
          href={`tel:${SALON_INFO.phone}`}
          className="w-12 h-12 bg-primary text-on-primary rounded-full flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-transform duration-300 cursor-pointer"
          aria-label="Call salon reception directly"
        >
          <Phone size={20} />
        </a>
      </div>

      {/* Saved Appointments Manager Overlay Modal Drawer */}
      <AnimatePresence>
        {showAppointmentsModal && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 25 }}
              className="bg-surface rounded-2xl w-full max-w-lg p-6 relative border border-champagne/30 shadow-2xl max-h-[90vh] flex flex-col"
            >
              <button
                onClick={() => setShowAppointmentsModal(false)}
                className="absolute top-4 right-4 text-on-surface/50 hover:text-on-surface cursor-pointer p-1 rounded-full hover:bg-background"
                aria-label="Close panel"
              >
                <X size={18} />
              </button>

              <div className="mb-6">
                <h3 className="font-headline text-2xl text-on-surface font-bold">
                  Jadwal Bookingmu
                </h3>
                <p className="font-body text-xs text-on-surface/60">
                  Kelola jadwal perawatan aktifmu di Khancana Beauty Salon.
                </p>
              </div>

              {/* Appointments List body */}
              <div className="flex-grow overflow-y-auto space-y-4 pr-1 scrollbar-thin">
                {savedAppointments.length > 0 ? (
                  savedAppointments.map((appt) => (
                    <div
                      key={appt.id}
                      className="bg-[#FAF7F2] rounded-xl p-4 border border-champagne/20 flex flex-col justify-between gap-3 shadow-xs"
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <span className="text-[10px] font-mono bg-primary/10 text-primary px-2 py-0.5 rounded font-bold">
                            {appt.id}
                          </span>
                          <h4 className="font-headline text-base text-on-surface font-semibold mt-1.5">
                            {appt.serviceName}
                          </h4>
                          <p className="text-xs text-on-surface/65 font-body flex items-center gap-1.5 mt-1">
                            <Clock size={12} className="text-primary" />
                            {appt.date} at {appt.timeSlot}
                          </p>
                        </div>

                        {/* Action buttons */}
                        <button
                          onClick={() => handleCancelAppointment(appt.id)}
                          className="text-rose-500 hover:text-rose-700 p-2 hover:bg-rose-50 rounded-lg transition-all cursor-pointer"
                          title="Cancel appointment slot"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>

                      <div className="border-t border-champagne/10 pt-2 flex justify-between items-center text-[10px] text-on-surface/50 font-sans tracking-wider uppercase font-semibold">
                        <span>
                          Status:{" "}
                          <strong className="text-emerald-600 font-bold">
                            {appt.status}
                          </strong>
                        </span>
                        <span>Dibuat: {appt.createdAt.split(",")[0]}</span>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-12 text-on-surface/40 flex flex-col items-center justify-center">
                    <CalendarDays
                      size={40}
                      className="stroke-1 mb-4 text-champagne"
                    />
                    <p className="text-xs font-body">
                      Kamu belum memiliki jadwal perawatan mendatang.
                    </p>
                  </div>
                )}
              </div>

              {/* Footer CTA */}
              <div className="mt-6 pt-4 border-t border-champagne/15 flex gap-3">
                <button
                  onClick={() => setShowAppointmentsModal(false)}
                  className="flex-grow bg-primary text-on-primary py-3 rounded-lg text-xs font-sans uppercase tracking-widest font-bold hover:brightness-105 cursor-pointer text-center"
                >
                  Oke
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
