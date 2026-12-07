import React, { useState } from "react";
import { motion } from "motion/react";
import {
  Sparkles,
  Scissors,
  Smile,
  Heart,
  Clock,
  Brush,
  Camera,
  HeartIcon,
} from "lucide-react";
import { SERVICES, SALON_INFO } from "../data";
import { Service } from "../types";

interface ServicesMenuProps {
  onSelectService: (service: Service) => void;
}

export default function ServicesMenu({ onSelectService }: ServicesMenuProps) {
  const [activeCategory, setActiveCategory] = useState<
    "all" | "hair" | "face" | "hair & makeup" | "prewedding"
  >("all");

  const categories = [
    { id: "all", label: "Semua Perawatan", icon: Sparkles },
    { id: "hair", label: "Hairstyling", icon: Scissors },
    { id: "face", label: "Face Treatment", icon: Smile },
    { id: "hair & makeup", label: "Harido & Makeup", icon: Brush },
    { id: "prewedding", label: "Prewedding", icon: HeartIcon },
  ] as const;

  const filteredServices =
    activeCategory === "all"
      ? SERVICES
      : SERVICES.filter((service) => service.category === activeCategory);

  return (
    <section
      id="services"
      className="py-24 bg-surface-variant/40 border-y border-champagne/10"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="font-sans text-xs uppercase tracking-[0.3em] text-primary font-bold mb-3 block">
            Layanan
          </span>
          <h2 className="font-headline text-3xl md:text-5xl text-on-surface mb-4">
            Perawatan pilihan{" "}
            <span className="italic font-light text-primary">
              sesuai kebutuhan
            </span>
          </h2>
          <div className="w-16 h-[2px] bg-champagne mx-auto mt-6" />
          <p className="font-body text-sm md:text-base text-on-surface/70 max-w-2xl mx-auto mt-6">
            Khancana Beauty Salon memadukan keahlian dalam perawatan rambut dan
            kecantikan dengan penggunaan produk pilihan berkualitas. Setiap
            layanan dirancang dengan memperhatikan kebutuhan dan karakter
            masing-masing pelanggan, sehingga kamu mendapatkan pengalaman
            perawatan yang nyaman, personal, dan memuaskan.
          </p>
        </div>

        {/* Categories Tab Bar */}
        <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-12">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-2 px-5 py-3 rounded-full text-xs md:text-sm font-sans uppercase tracking-widest font-semibold transition-all duration-300 cursor-pointer ${
                  activeCategory === cat.id
                    ? "bg-primary text-on-primary shadow-md scale-102"
                    : "bg-surface hover:bg-surface-variant text-on-surface/70 hover:text-on-surface border border-champagne/25"
                }`}
              >
                <Icon size={14} />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service, idx) => (
            <motion.div
              layout
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="bg-surface rounded-xl overflow-hidden border border-champagne/20 hover:border-primary/30 shadow-sm hover:shadow-md transition-all duration-300 group flex flex-col h-full"
            >
              {/* Service Information */}
              <div className="px-6 pt-5 flex items-center justify-between gap-3">
                {/* Treatment Duration */}
                <span className="text-on-surface/70 text-xs flex items-center gap-2 font-sans">
                  <Clock size={14} className="text-primary" />
                  {service.duration}
                </span>

                {/* Service Category */}
                <span className="bg-primary/90 text-on-primary font-sans text-[10px] font-semibold uppercase tracking-widest px-3 py-1 rounded-full">
                  {service.category}
                </span>
              </div>

              {/* Service Description & Pricing */}
              <div className="p-6 flex flex-col justify-between flex-grow">
                <div>
                  <h3 className="font-headline text-xl text-on-surface mb-2 group-hover:text-primary transition-colors">
                    {service.name}
                  </h3>
                  <p className="font-body text-xs md:text-sm text-on-surface/70 line-clamp-3 mb-6 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-champagne/20 pt-4 mt-auto">
                  <div>
                    <span className="text-xs uppercase tracking-widest text-on-surface/50 font-sans block">
                      Mulai dari
                    </span>
                    <span className="text-xl md:text-2xl font-headline text-primary font-semibold">
                      {service.price}
                    </span>
                  </div>
                  <button
                    onClick={() => onSelectService(service)}
                    className="bg-outline/20 hover:bg-primary text-on-surface hover:text-on-primary border border-champagne hover:border-primary px-5 py-2.5 rounded-lg text-xs font-sans uppercase tracking-widest font-bold transition-all duration-300 cursor-pointer"
                  >
                    Pilih &amp; Booking
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Special Treatment Note Banner */}
        <div className="mt-16 bg-surface border-l-4 border-primary p-6 rounded-r-xl shadow-sm max-w-4xl mx-auto flex flex-col sm:flex-row items-center gap-6">
          <div className="p-3 bg-primary/10 text-primary rounded-full">
            <Sparkles size={24} />
          </div>
          <div className="text-center sm:text-left flex-grow">
            <h4 className="font-headline text-lg text-on-surface font-semibold mb-1">
              Paket Makeup &amp; Hair Styling untuk Berbagai Acara
            </h4>
            <p className="font-body text-xs md:text-sm text-on-surface/70 leading-relaxed">
              Jadikan setiap momen spesial semakin berkesan bersama Khancana
              BeautySalon. Kami menghadirkan layanan makeup, hair styling, dan
              perawatan diri dengan konsep yang dapat disesuaikan dengan
              keinginanmu, termasuk layanan langsung di lokasi acara.
              Konsultasikan kebutuhanmu bersama tim kami untuk menemukan paket
              yang tepat.
            </p>
          </div>
          <a
            href={`tel:${SALON_INFO.phone}`}
            className="whitespace-nowrap bg-surface hover:bg-surface-variant text-on-surface border border-champagne px-5 py-3 rounded-lg text-xs font-sans uppercase tracking-widest font-bold transition-all"
          >
            Tanya Sekarang
          </a>
        </div>
      </div>
    </section>
  );
}
