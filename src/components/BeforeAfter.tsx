import React, { useState } from "react";
import { motion } from "motion/react";
import { Sparkles, ArrowRightLeft, CheckCircle2 } from "lucide-react";

export default function BeforeAfter() {
  const [activeTab, setActiveTab] = useState<"hair" | "skin">("hair");

  const comparisonData = {
    hair: {
      title: "Sentuhan Hairdo",
      before: "src\\pict\\samping.jpg",
      after: "src\\pict\\belakang.jpg",
      beforeAlt: "Dilakukan dengan detail dan menyesuaikan dengan semanggi",
      afterAlt:
        "Tampak belakang yang rapi, elegan, dan sesuai dengan keinginan pelanggan.",
      duration: "Hanya 1 jam untuk hasil yang memukau",
      benefits: [
        "Gratis semanggi",
        "Dilakukan dengan detail",
        "Hasil rapi dan elegan",
        "Sesuai dengan keinginan pelanggan",
      ],
    },
    skin: {
      title: "Premium Skin Resurfacing",
      before:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuAm-Uyf3tHdG35c15FYGNVoaXEQAzELl7vPSs1HP3wSTKFV1haPM8xU-KY8D26Oko8LZLze7gwkMmM8Mpj5kBIT83TOEETqzpfvrHQJj_m0Qt292JvPFsMHS23MbjF4cHspDKAKExAxz7ysT20DNQLBobI1URQrObFKaAJstXzhChcpfrEkhCaVry4ZP92SqCr70epDUvpIcrlKNM9FneTbllrBj44IJnjC9V3n-nsUjFjV7BLdfD0y",
      after:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuC9paahju2OWTZVyJU9qBnrml9tud4Jz1HinaS47fU_bIyxZje3vy0ccdaJuyimJcU0OQN0CMbdizf1sKhEVLnGS3tx4RVvOs-dVPlCaYoeTsjd1x5Aw2usp9UVQtwK200cLykun0lI2nyhKmomMoTnxLlpZbmW4jF-dAE9208h6DXAFrS1CnyOymA7lWFNYHrLq0oxiOurDTiUn-tIz6qi0Byj7zqzvEVUjIJnQmhQAknf5WAm1gZp",
      beforeAlt:
        "Dull, uneven pigmentation and rough skin texture before the Hydra facial.",
      afterAlt:
        "Extremely radiant, deep cleansed, clear-glass skin tone after professional treatment.",
      duration: "Hydra-Peel + LED Therapy",
      benefits: [
        "Shrinks clogged pores",
        "Exfoliates dead skin cells",
        "Intense dermal plumping",
        "Soothes acne inflammation",
      ],
    },
  };

  const current = comparisonData[activeTab];

  return (
    <section id="transformations" className="py-24 bg-[#1e1a1a] text-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="font-sans text-xs uppercase tracking-[0.3em] text-champagne font-bold mb-3 block">
            Potret Hasil Sentuhan
          </span>
          <h2 className="font-headline text-3xl md:text-5xl text-white mb-4">
            Tampilan{" "}
            <span className="italic font-light text-champagne">
              Samping dan Belakang
            </span>{" "}
            Setelah Sentuhan
          </h2>
          <div className="w-16 h-[2px] bg-champagne/45 mx-auto mt-6" />
          <p className="font-body text-sm md:text-base text-white/70 max-w-2xl mx-auto mt-6">
            Pelanggan nyata, hasil yang memukau. Lihat berbagai perubahan
            penampilan melalui hasil perawatan di Khancana Beauty Salon. Setiap
            sentuhan mencerminkan keahlian, perhatian, dan komitmen kami untuk
            membantu kamu tampil lebih percaya diri.
          </p>
        </div>

        {/* Tab Selector */}
        <div className="flex justify-center gap-4 mb-12">
          <button
            onClick={() => setActiveTab("hair")}
            className={`px-6 py-3 rounded-lg text-xs md:text-sm font-sans uppercase tracking-widest font-bold transition-all duration-300 cursor-pointer border ${
              activeTab === "hair"
                ? "bg-champagne text-on-surface border-champagne"
                : "border-white/25 text-white/85 hover:bg-white/5"
            }`}
          >
            Hair Transformation
          </button>
        </div>

        {/* Grid comparison panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center bg-[#2d2525]/80 p-6 md:p-10 rounded-2xl border border-white/5 shadow-2xl">
          {/* Images comparisons */}
          <div className="lg:col-span-7 flex flex-col sm:flex-row gap-6 w-full">
            {/* Before image */}
            <div className="flex-1 relative rounded-xl overflow-hidden group shadow-lg">
              <img
                src={current.before}
                alt={current.beforeAlt}
                className="w-full h-[380px] object-cover group-hover:scale-102 transition-transform duration-500 brightness-95"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
              <div className="absolute top-4 left-4 bg-[#1a1616]/90 backdrop-blur-xs text-white/90 text-xs px-3.5 py-1.5 uppercase tracking-widest font-bold rounded border border-white/10">
                Tampak Samping
              </div>
              <p className="absolute bottom-4 left-4 right-4 text-xs font-body text-white/80 italic line-clamp-2">
                "{current.beforeAlt}"
              </p>
            </div>

            {/* Comparison Divider / Action indicator */}
            <div className="hidden sm:flex flex-col items-center justify-center text-champagne shrink-0 self-center bg-white/5 p-3 rounded-full border border-white/10 animate-pulse">
              <ArrowRightLeft size={20} className="rotate-90 sm:rotate-0" />
            </div>

            {/* After image */}
            <div className="flex-1 relative rounded-xl overflow-hidden group shadow-lg">
              <img
                src={current.after}
                alt={current.afterAlt}
                className="w-full h-[380px] object-cover group-hover:scale-102 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-black/10 to-transparent" />
              <div className="absolute top-4 right-4 bg-primary text-on-primary text-xs px-4 py-1.5 uppercase tracking-widest font-bold rounded shadow-lg">
                Tampak Belakang
              </div>
              <p className="absolute bottom-4 left-4 right-4 text-xs font-body text-white font-semibold italic line-clamp-2">
                "{current.afterAlt}"
              </p>
            </div>
          </div>

          {/* Details panel */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <span className="text-[10px] uppercase tracking-[0.3em] text-champagne/85 font-bold mb-2">
              Results: {current.duration}
            </span>
            <h3 className="font-headline text-2xl md:text-3xl text-white mb-6">
              {current.title}
            </h3>

            <p className="font-body text-sm md:text-base text-white/75 leading-relaxed mb-8">
              Lihat selengkapnya tentang hasil perawatan dan manfaat yang akan
              kamu dapatkan dari sentuhan profesional kami. Setiap detail
              dirancang untuk memberikan pengalaman yang memuaskan dan hasil
              yang memukau.
            </p>

            <h4 className="font-sans text-xs uppercase tracking-widest font-bold text-champagne mb-4">
              Yang Akan Kamu Dapatkan:
            </h4>

            <ul className="space-y-3.5 mb-8">
              {current.benefits.map((benefit, bIdx) => (
                <li key={bIdx} className="flex items-start gap-3">
                  <CheckCircle2
                    size={18}
                    className="text-champagne shrink-0 mt-0.5"
                  />
                  <span className="font-body text-sm text-white/90">
                    {benefit}
                  </span>
                </li>
              ))}
            </ul>

            <div className="p-4 rounded-lg bg-white/5 border border-white/10 flex items-center gap-3">
              <Sparkles size={20} className="text-champagne animate-pulse" />
              <p className="font-body text-xs text-white/80 leading-relaxed">
                Ingin hasil yang sama? Tim Khancana Beauty Salon menawarkan
                analisis rambut atau kulit yang gratis.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
