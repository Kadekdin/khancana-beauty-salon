import React from "react";
import { MapPin, Navigation, Phone, Clock, Compass } from "lucide-react";
import { SALON_INFO } from "../data";

export default function InteractiveMap() {
  // Let's build a real embedded map pointing directly to the exact location "Ananta Space, Jagatpur Rd, Gota, Ahmedabad" using standard Google Maps embed URL
  const embedUrl = `https://www.google.com/maps/embed/v1/place?key=YOUR_GOOGLE_MAPS_API_KEY&q=${encodeURIComponent(SALON_INFO.address)}`;

  return (
    <section id="contact" className="py-24 bg-surface scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="font-sans text-xs uppercase tracking-[0.3em] text-primary font-bold mb-3 block">
            Kunjungi Khancana Beauty Salon
          </span>
          <h2 className="font-headline text-3xl md:text-5xl text-on-surface mb-4">
            Lokasi &amp;{" "}
            <span className="italic font-light text-primary">Rute</span>
          </h2>
          <div className="w-16 h-[2px] bg-champagne mx-auto mt-6" />
        </div>

        {/* Contact and Map Details Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Detailed travel information - 5 columns */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-[#FAF7F2] rounded-2xl p-6 md:p-8 border border-champagne/20 shadow-xs space-y-6">
              <h3 className="font-headline text-2xl text-on-surface">
                Khancana Beauty Salon
              </h3>

              <div className="h-[1px] bg-champagne/30 w-full" />

              {/* Address */}
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <MapPin size={18} />
                </div>
                <div>
                  <h4 className="font-sans text-xs font-bold uppercase tracking-wider text-on-surface/50 mb-1">
                    Alamat
                  </h4>
                  <p className="font-body text-sm text-on-surface leading-relaxed">
                    {SALON_INFO.address}
                  </p>
                </div>
              </div>

              {/* Hours */}
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <Clock size={18} />
                </div>
                <div>
                  <h4 className="font-sans text-xs font-bold uppercase tracking-wider text-on-surface/50 mb-1">
                    Jam Buka
                  </h4>
                  <p className="font-body text-sm text-on-surface leading-relaxed">
                    {SALON_INFO.timeRange}{" "}
                    <span className="text-emerald-600 font-bold ml-1">
                      ({SALON_INFO.hours})
                    </span>
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <Phone size={18} />
                </div>
                <div>
                  <h4 className="font-sans text-xs font-bold uppercase tracking-wider text-on-surface/50 mb-1">
                    Nomor Telepon
                  </h4>
                  <a
                    href={`tel:${SALON_INFO.phone}`}
                    className="font-body text-sm text-primary font-bold hover:underline"
                  >
                    {SALON_INFO.displayPhone} / {SALON_INFO.phone}
                  </a>
                </div>
              </div>
            </div>

            {/* Map action shortcuts */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href={SALON_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 bg-primary text-on-primary hover:bg-primary/95 px-6 py-4.5 rounded-xl font-sans text-xs uppercase tracking-widest font-bold shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer text-center"
              >
                <Navigation size={15} />
                Dapatkan Rute
              </a>
              <a
                href={`tel:${SALON_INFO.phone}`}
                className="flex-1 border border-champagne text-on-surface hover:bg-background px-6 py-4.5 rounded-xl font-sans text-xs uppercase tracking-widest font-bold transition-all flex items-center justify-center gap-2 cursor-pointer text-center"
              >
                <Phone size={15} />
                Hubungi Kami
              </a>
            </div>
          </div>

          {/* Map Frame Embed - 7 columns */}
          <div className="lg:col-span-7 bg-background rounded-2xl overflow-hidden border border-champagne/30 shadow-lg h-[480px] relativ">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3945.0563821868936!2d115.19700447590276!3d-8.590577891454128!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd23f5ad9db1e75%3A0x1992ac91fe5054a5!2sKhancana%20Salon!5e0!3m2!1sid!2sid!4v1796575910468!5m2!1sid!2sid"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Khancana Beauty Salon Location"
              className="grayscale-[0.05] contrast-[1.05]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
