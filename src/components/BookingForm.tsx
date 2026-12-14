import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Calendar,
  Clock,
  Sparkles,
  User,
  Phone,
  Clipboard,
  Check,
  ChevronDown,
  ShieldAlert,
  FileText,
} from "lucide-react";
import { SERVICES, TIME_SLOTS, SALON_INFO } from "../data";
import { Service, Booking } from "../types";

interface BookingFormProps {
  selectedService: Service | null;
  onBookingSuccess: (booking: Booking) => void;
}

export default function BookingForm({
  selectedService,
  onBookingSuccess,
}: BookingFormProps) {
  const [formData, setFormData] = useState({
    clientName: "",
    clientPhone: "",
    serviceId: "",
    date: "",
    timeSlot: "",
    notes: "",
  });

  const [selectedServices, setSelectedServices] = useState<string[]>([""]);
  const [formError, setFormError] = useState("");
  const [successBooking, setSuccessBooking] = useState<Booking | null>(null);
  const formRef = useRef<HTMLDivElement>(null);

  // Menambahkan dropdown layanan baru
  const addService = () => {
    setSelectedServices((prev) => [...prev, ""]);
  };

  // Mengubah layanan berdasarkan dropdown yang dipilih
  const updateService = (index: number, serviceId: string) => {
    setSelectedServices((prev) =>
      prev.map((id, i) => (i === index ? serviceId : id)),
    );
  };

  // Menghapus dropdown layanan
  const removeService = (index: number) => {
    setSelectedServices((prev) => prev.filter((_, i) => i !== index));
  };

  // If a service gets selected from parent component, set it!
  useEffect(() => {
    if (selectedService) {
      setSelectedServices((prev) => {
        const updated = [...prev];
        updated[0] = selectedService.id;
        return updated;
      });

      if (formRef.current) {
        formRef.current.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    }
  }, [selectedService]);

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const sendBookingToWhatsApp = (booking: Booking) => {
    const phoneNumber = SALON_INFO.whatsappUrl
      .replace("https://wa.me/", "")
      .trim();

    const message = `
Halo Khancana Beauty Salon!

Saya ingin melakukan booking perawatan dengan detail berikut:

*DETAIL BOOKING*
ID Booking: ${booking.id}
Nama: ${booking.clientName}
Nomor WhatsApp: ${booking.clientPhone}

*DETAIL PERAWATAN*
Layanan: ${booking.serviceName}
Tanggal: ${booking.date}
Jam: ${booking.timeSlot}

*CATATAN TAMBAHAN*
${booking.notes || "Tidak ada catatan khusus"}

Mohon konfirmasi ketersediaan jadwal booking saya.

Terima kasih!
`.trim();

    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    window.open(whatsappUrl, "_blank");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");

    // Validate inputs
    if (!formData.clientName.trim()) {
      setFormError("Mohon masukkan nama Anda");
      return;
    }
    if (!formData.clientPhone.trim()) {
      setFormError("Mohon masukkan nomor telepon/WhatsApp Anda");
      return;
    }
    // Simple Indian phone number validation check (accepts digits, length 10 or more)
    const phoneClean = formData.clientPhone.replace(/\D/g, "");
    if (phoneClean.length < 12) {
      setFormError("Mohon masukkan nomor yang valid (12 digit atau lebih)");
      return;
    }
    const validServiceIds = selectedServices.filter((id) => id !== "");
    if (validServiceIds.length === 0) {
      setFormError("Mohon pilih minimal satu layanan");
      return;
    }
    if (!formData.date) {
      setFormError("Mohon pilih tanggal booking Anda");
      return;
    }
    if (!formData.timeSlot) {
      setFormError("Mohon pilih slot waktu yangAnda inginkan");
      return;
    }

    // Resolve selected services
    const matchedServices = validServiceIds
      .map((id) => SERVICES.find((s) => s.id === id))
      .filter((service): service is Service => service !== undefined);

    const serviceNames = matchedServices.map((s) => s.name);
    const serviceName = serviceNames.join(", ");

    const booking: Booking = {
      id: `KHBS-${Math.floor(1000 + Math.random() * 9000)}`,
      clientName: formData.clientName.trim(),
      clientPhone: formData.clientPhone.trim(),
      serviceId: formData.serviceId[0],
      serviceName: serviceName || "Beauty Treatment",
      date: formData.date,
      timeSlot: formData.timeSlot,
      notes: formData.notes.trim() || undefined,
      createdAt: new Date().toLocaleString(),
      status: "terkonfirmasi",
    };

    // Store to localStorage list of appointments
    const storedAppts = localStorage.getItem("premium_salon_appointments");
    let currentAppts: Booking[] = [];
    if (storedAppts) {
      try {
        currentAppts = JSON.parse(storedAppts);
      } catch (e) {}
    }
    localStorage.setItem(
      "premium_salon_appointments",
      JSON.stringify([booking, ...currentAppts]),
    );

    // Kirim detail booking ke WhatsApp
    sendBookingToWhatsApp(booking);

    // Update state untuk menampilkan halaman konfirmasi
    setSuccessBooking(booking);
    onBookingSuccess(booking);

    // Reset fields
    setFormData({
      clientName: "",
      clientPhone: "",
      serviceId: "",
      date: "",
      timeSlot: "",
      notes: "",
    });

    setSelectedServices([""]);
  };

  const activeService = selectedServices
    .filter((id) => id !== "")
    .map((id) => SERVICES.find((s) => s.id === id))
    .filter((service): service is Service => service !== undefined);

  const totalPrice = activeService.reduce((total, service) => {
    const price = Number(String(service.price).replace(/\D/g, ""));
    return total + price;
  }, 0);

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(price);

  // Get tomorrow's date string as minimum for date picker
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().split("T")[0];

  return (
    <div
      ref={formRef}
      id="booking-section"
      className="py-24 bg-surface-variant/20 scroll-mt-20"
    >
      <div className="max-w-4xl mx-auto px-4 md:px-8">
        {/* Title */}
        <div className="text-center mb-12">
          <span className="font-sans text-xs uppercase tracking-[0.3em] text-primary font-bold mb-3 block">
            Booking langsung
          </span>
          <h2 className="font-headline text-3xl md:text-5xl text-on-surface">
            Jadwal{" "}
            <span className="italic font-light text-primary">Perawatanmu</span>
          </h2>
          <div className="w-16 h-[2px] bg-champagne mx-auto mt-6" />
        </div>

        {/* Outer Wrapper */}
        <div className="bg-surface rounded-2xl border border-champagne/20 shadow-xl overflow-hidden">
          <AnimatePresence mode="wait">
            {!successBooking ? (
              <motion.div
                key="booking-form-pane"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid grid-cols-1 md:grid-cols-12"
              >
                {/* Form fields - 7 Cols */}
                <form
                  onSubmit={handleSubmit}
                  className="p-6 md:p-10 md:col-span-7 space-y-6"
                >
                  {formError && (
                    <div className="bg-rose-50 border-l-4 border-rose-500 p-4 rounded-r text-rose-700 text-xs font-body flex items-start gap-2.5">
                      <ShieldAlert size={16} className="shrink-0 mt-0.5" />
                      <span>{formError}</span>
                    </div>
                  )}

                  {/* Client Info */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs uppercase tracking-widest text-on-surface/60 font-semibold mb-2 font-sans">
                        Nama
                      </label>
                      <div className="relative">
                        <User
                          size={16}
                          className="absolute left-3.5 top-3.5 text-on-surface/40"
                        />
                        <input
                          type="text"
                          name="clientName"
                          value={formData.clientName}
                          onChange={handleInputChange}
                          placeholder="misal: Puspita Sari"
                          className="w-full bg-background border border-champagne/30 rounded-lg pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-primary text-on-surface font-body"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-widest text-on-surface/60 font-semibold mb-2 font-sans">
                        Nomor Telepon
                      </label>
                      <div className="relative">
                        <Phone
                          size={16}
                          className="absolute left-3.5 top-3.5 text-on-surface/40"
                        />
                        <input
                          type="tel"
                          name="clientPhone"
                          value={formData.clientPhone}
                          onChange={handleInputChange}
                          placeholder="misal: +6281 2345 6789"
                          className="w-full bg-background border border-champagne/30 rounded-lg pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-primary text-on-surface font-body"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Treatment Category Selection */}
                  <div className="space-y-4">
                    <label className="block text-xs uppercase tracking-widest text-on-surface/60 font-semibold font-sans">
                      Pilih Layanan Kecantikan
                    </label>

                    {selectedServices.map((serviceId, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <div className="relative flex-1">
                          <select
                            value={serviceId}
                            onChange={(e) =>
                              updateService(index, e.target.value)
                            }
                            className="w-full bg-background border border-champagne/30 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary text-on-surface font-body appearance-none"
                          >
                            <option value="">-- Pilih layanan --</option>

                            {SERVICES.map((s) => (
                              <option key={s.id} value={s.id}>
                                {s.name} ({s.price})
                              </option>
                            ))}
                          </select>

                          <ChevronDown
                            size={16}
                            className="absolute right-4 top-4 text-on-surface/40 pointer-events-none"
                          />
                        </div>

                        {index > 0 && (
                          <button
                            type="button"
                            onClick={() => removeService(index)}
                            className="px-3 py-3 rounded-lg border border-rose-200 text-rose-500 hover:bg-rose-50 transition-colors"
                            aria-label="Hapus layanan"
                          >
                            ×
                          </button>
                        )}
                      </div>
                    ))}

                    <button
                      type="button"
                      onClick={addService}
                      className="flex items-center gap-2 text-xs font-sans font-bold uppercase tracking-wider text-primary hover:text-on-surface transition-colors cursor-pointer"
                    >
                      <span className="w-6 h-6 flex items-center justify-center rounded-full border border-primary">
                        +
                      </span>
                      Tambah Layanan (Jika ingin menambahkan layanan lain)
                    </button>
                  </div>

                  {/* Date & Time Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs uppercase tracking-widest text-on-surface/60 font-semibold mb-2 font-sans">
                        Tanggal Booking
                      </label>
                      <div className="relative">
                        <Calendar
                          size={16}
                          className="absolute left-3.5 top-3.5 text-on-surface/40"
                        />
                        <input
                          type="date"
                          name="date"
                          min={minDate}
                          value={formData.date}
                          onChange={handleInputChange}
                          className="w-full bg-background border border-champagne/30 rounded-lg pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-primary text-on-surface font-body"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-widest text-on-surface/60 font-semibold mb-2 font-sans">
                        Jam Booking
                      </label>
                      <div className="relative">
                        <select
                          name="timeSlot"
                          value={formData.timeSlot}
                          onChange={handleInputChange}
                          className="w-full bg-background border border-champagne/30 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary text-on-surface font-body appearance-none"
                        >
                          <option value="">-- Pilih jam --</option>
                          {TIME_SLOTS.map((slot) => (
                            <option key={slot} value={slot}>
                              {slot}
                            </option>
                          ))}
                        </select>
                        <ChevronDown
                          size={16}
                          className="absolute right-4 top-4 text-on-surface/40 pointer-events-none"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Notes Area */}
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-on-surface/60 font-semibold mb-2 font-sans">
                      Permintaan Khusus (Opsional)
                    </label>
                    <div className="relative">
                      <FileText
                        size={16}
                        className="absolute left-3.5 top-3.5 text-on-surface/40"
                      />
                      <textarea
                        name="notes"
                        rows={3}
                        value={formData.notes}
                        onChange={handleInputChange}
                        placeholder="Ceritakan tentang jenis rambut Anda, sensitivitas kulit, atau permintaan penjadwalan khusus..."
                        className="w-full bg-background border border-champagne/30 rounded-lg pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-primary text-on-surface font-body resize-none"
                      />
                    </div>
                  </div>

                  {/* Confirm Button */}
                  <button
                    type="submit"
                    className="w-full bg-primary hover:bg-primary/95 text-on-primary py-4.5 rounded-xl font-sans text-xs uppercase tracking-[0.2em] font-bold shadow-lg transition-all hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
                  >
                    Konfirmasi Booking
                  </button>
                </form>

                {/* Estimate & details Sidebar - 5 Cols */}
                <div className="bg-[#FAF7F2] p-6 md:p-10 md:col-span-5 border-t md:border-t-0 md:border-l border-champagne/20 flex flex-col justify-between">
                  <div>
                    <h3 className="font-headline text-lg text-on-surface font-semibold mb-1">
                      Ringkasan Perawatan
                    </h3>
                    <p className="font-body text-xs text-on-surface/50 mb-6">
                      Pengalaman perawatan istimewa dengan produk dari
                      brand-brand terbaik.
                    </p>

                    {activeService.length > 0 ? (
                      <div className="space-y-4">
                        {activeService.map((service) => (
                          <div key={service.id} className="space-y-3">
                            <div className="rounded-lg overflow-hidden h-32 w-full relative">
                              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />

                              <span className="absolute bottom-3 left-3 text-white font-headline text-sm">
                                {service.name}
                              </span>
                            </div>

                            <div className="space-y-2 text-sm border-b border-champagne/30 pb-4">
                              <div className="flex justify-between font-body text-on-surface/75">
                                <span>Durasi layanan:</span>
                                <span className="font-semibold text-on-surface">
                                  {service.duration}
                                </span>
                              </div>

                              <div className="flex justify-between font-body text-on-surface/75">
                                <span>Harga layanan:</span>
                                <span className="font-semibold text-on-surface">
                                  {service.price}
                                </span>
                              </div>
                            </div>
                          </div>
                        ))}

                        <div className="flex justify-between items-center pt-2">
                          <span className="font-sans text-xs font-bold uppercase tracking-wider text-on-surface/60">
                            Total Harga:
                          </span>

                          <span className="font-headline text-xl text-primary font-bold">
                            {formatPrice(totalPrice)}
                          </span>
                        </div>
                      </div>
                    ) : (
                      <div className="bg-surface/50 border border-dashed border-champagne/60 p-6 rounded-xl text-center flex flex-col items-center justify-center h-48">
                        <Sparkles
                          size={24}
                          className="text-champagne/65 mb-3"
                        />

                        <p className="font-body text-xs text-on-surface/60">
                          Pilih layanan untuk melihat rincian perawatan dan
                          estimasi harganya.
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="mt-8 pt-6 border-t border-champagne/30 text-xs font-body text-on-surface/60 space-y-3.5">
                    <div className="flex gap-2.5 items-start">
                      <Check size={14} className="text-primary mt-0.5" />
                      <span>
                        Pembatalan gratis jika dibatalkan 24 jam sebelum jadwal
                        perawatan.
                      </span>
                    </div>
                    <div className="flex gap-2.5 items-start">
                      <Check size={14} className="text-primary mt-0.5" />
                      <span>
                        Setiap perawatan diawali dengan analisis kondisi rambut
                        atau kulit agar kamu mendapatkan perawatan yang tepat.
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="booking-success-pane"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="p-8 md:p-12 text-center flex flex-col items-center justify-center"
              >
                {/* Checkbox badge */}
                <div className="w-16 h-16 bg-primary text-on-primary rounded-full flex items-center justify-center mb-6 shadow-lg animate-bounce">
                  <Check size={32} strokeWidth={3} />
                </div>

                <span className="font-sans text-xs font-bold uppercase tracking-[0.3em] text-primary mb-2">
                  Booking Diterima!
                </span>
                <h3 className="font-headline text-3xl text-on-surface mb-2">
                  Halo, {successBooking.clientName}
                </h3>
                <p className="font-body text-sm text-on-surface/65 max-w-lg mb-8 leading-relaxed">
                  Jadwal perawatanmu berhasil didaftarkan. Berikut ID booking
                  milikmu:{" "}
                  <strong className="text-primary font-mono text-base">
                    {successBooking.id}
                  </strong>
                  . Sampai bertemu di Khancana Beauty Salon!.
                </p>

                {/* Info Card */}
                <div className="bg-[#FAF7F2] border border-champagne/30 rounded-xl p-6 text-left w-full max-w-md space-y-4 mb-8">
                  <div className="flex justify-between items-center border-b border-champagne/20 pb-3">
                    <span className="font-sans text-xs uppercase text-on-surface/50">
                      Layanan
                    </span>
                    <span className="font-headline font-semibold text-on-surface text-sm">
                      {successBooking.serviceName}
                    </span>
                  </div>
                  <div className="flex justify-between items-center border-b border-champagne/20 pb-3">
                    <span className="font-sans text-xs uppercase text-on-surface/50">
                      Jadwal Perawatan
                    </span>
                    <span className="font-body font-semibold text-on-surface text-sm">
                      {successBooking.date}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-sans text-xs uppercase text-on-surface/50">
                      Jam
                    </span>
                    <span className="font-body font-semibold text-primary text-sm font-bold">
                      {successBooking.timeSlot}
                    </span>
                  </div>
                </div>

                {/* Subheading CTAs */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <button
                    onClick={() => setSuccessBooking(null)}
                    className="border border-champagne text-on-surface px-6 py-3 rounded-lg text-xs font-sans uppercase tracking-widest font-bold hover:bg-background cursor-pointer"
                  >
                    Buat Booking Baru
                  </button>
                  <a
                    href={SALON_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-primary text-on-primary px-6 py-3 rounded-lg text-xs font-sans uppercase tracking-widest font-bold hover:brightness-105 transition-all flex items-center justify-center gap-2"
                  >
                    Dapatkan lokasi Khancana Beauty Salon
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
