import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Star, MessageSquarePlus, Check, X, ShieldAlert } from "lucide-react";
import { INITIAL_REVIEWS, SALON_INFO } from "../data";
import { Review } from "../types";

export default function ReviewsSection() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [newReview, setNewReview] = useState({
    author: "",
    rating: 5,
    text: "",
  });
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  // Load reviews from localstorage on mount
  useEffect(() => {
    const stored = localStorage.getItem("premium_salon_reviews");
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setReviews([...parsed, ...INITIAL_REVIEWS]);
      } catch (e) {
        setReviews(INITIAL_REVIEWS);
      }
    } else {
      setReviews(INITIAL_REVIEWS);
    }
  }, []);

  const handleRatingSelect = (rate: number) => {
    setNewReview((prev) => ({ ...prev, rating: rate }));
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setNewReview((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");

    if (!newReview.author.trim()) {
      setErrorMsg("Please enter your name");
      return;
    }
    if (!newReview.text.trim() || newReview.text.length < 10) {
      setErrorMsg(
        "Please write at least 10 characters detailing your experience.",
      );
      return;
    }

    const created: Review = {
      id: `custom-rev-${Date.now()}`,
      author: newReview.author.trim(),
      rating: newReview.rating,
      time: "Just now",
      text: newReview.text.trim(),
      avatar: newReview.author.trim().substring(0, 2).toUpperCase(),
      source: "submitted",
    };

    const storedStr = localStorage.getItem("premium_salon_reviews");
    let storedList: Review[] = [];
    if (storedStr) {
      try {
        storedList = JSON.parse(storedStr);
      } catch (e) {}
    }
    const updatedStored = [created, ...storedList];
    localStorage.setItem(
      "premium_salon_reviews",
      JSON.stringify(updatedStored),
    );

    setReviews([created, ...reviews]);
    setNewReview({ author: "", rating: 5, text: "" });
    setSuccessMsg("Thank you! Your feedback has been published securely.");

    setTimeout(() => {
      setIsFormOpen(false);
      setSuccessMsg("");
    }, 2500);
  };

  return (
    <section
      id="reviews"
      className="py-24 bg-surface border-b border-champagne/10"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Rating Header Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          <div className="lg:col-span-8">
            <span className="font-sans text-xs uppercase tracking-[0.3em] text-primary font-bold mb-3 block">
              Review dari pelanggan
            </span>
            <h2 className="font-headline text-3xl md:text-5xl text-on-surface mb-4">
              Kata mereka tentang{" "}
              <span className="italic font-light text-primary">
                Khancana Beauty Salon
              </span>
            </h2>
            <div className="w-16 h-[2px] bg-champagne mt-6" />
            <p className="font-body text-sm md:text-base text-on-surface/70 mt-6 max-w-2xl">
              Selama bertahun-tahun, Khancana Beauty Salon telah menjadi bagian dari perjalanan kecantikan banyak pelanggan. 
              Temukan berbagai ulasan dan pengalaman nyata dari mereka yang telah mempercayakan perawatan dan penampilannya kepada kami.
            </p>
          </div>

          {/* Aggregate Rating Score Board */}
          <div className="lg:col-span-4 bg-background border border-champagne/20 rounded-2xl p-6 flex flex-col items-center justify-center text-center shadow-xs">
            <div className="text-5xl font-headline text-on-surface font-semibold tracking-tight">
              5.0
            </div>
            <div className="flex text-yellow-500 my-2">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star
                  key={s}
                  size={20}
                  className="fill-yellow-500 stroke-yellow-500"
                />
              ))}
            </div>
            <p className="font-sans text-xs font-semibold text-on-surface/60 uppercase tracking-widest">
              Berdasarkan review pelanggan
            </p>

            <button
              onClick={() => setIsFormOpen(true)}
              className="mt-6 flex items-center justify-center gap-2 w-full bg-primary hover:bg-primary/95 text-on-primary px-5 py-3 rounded-xl text-xs font-sans uppercase tracking-widest font-bold transition-all cursor-pointer hover:shadow-md"
            >
              <MessageSquarePlus size={14} />
              Tambah ulasan
            </button>
          </div>
        </div>

        {/* Reviews List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-surface rounded-xl p-6 border border-champagne/20 hover:border-primary/20 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between items-start mb-4">
                  <div className="flex text-yellow-500">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        size={14}
                        className={`${
                          i < Math.floor(rev.rating)
                            ? "fill-yellow-500 stroke-yellow-500"
                            : "stroke-yellow-500"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-[10px] text-on-surface/50 font-sans tracking-wider uppercase bg-background/85 px-2 py-0.5 rounded border border-champagne/20">
                    {rev.source === "google" ? "Google" : "Verified"}
                  </span>
                </div>

                <p className="font-body text-xs md:text-sm text-on-surface/85 leading-relaxed mb-6 italic">
                  "{rev.text}"
                </p>
              </div>

              <div className="flex items-center gap-3.5 border-t border-champagne/10 pt-4 mt-auto">
                <div className="w-10 h-10 rounded-full bg-accent-sage/10 border border-accent-sage/20 flex items-center justify-center text-accent-sage font-sans text-xs font-bold shrink-0">
                  {rev.avatar}
                </div>
                <div>
                  <h4 className="font-sans text-xs font-bold text-on-surface tracking-wide">
                    {rev.author}
                  </h4>
                  <span className="text-[10px] text-on-surface/40 uppercase tracking-widest">
                    {rev.time}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Booking incentive box */}
        <div className="text-center mt-12">
          <p className="font-body text-xs text-on-surface/50 uppercase tracking-widest">
            Penilaian layanan berdasarkan pengalaman pelanggan di Khancana Beauty Salon.
          </p>
        </div>

        {/* Modal form overlay for submitting feedback */}
        <AnimatePresence>
          {isFormOpen && (
            <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-surface rounded-2xl w-full max-w-lg p-6 md:p-8 relative border border-champagne/30 shadow-2xl"
              >
                {/* Close Button */}
                <button
                  onClick={() => setIsFormOpen(false)}
                  className="absolute top-4 right-4 text-on-surface/50 hover:text-on-surface cursor-pointer p-1 rounded-full hover:bg-background"
                >
                  <X size={18} />
                </button>

                <h3 className="font-headline text-2xl text-on-surface mb-2">
                  Bagikan Pengalamanmu
                </h3>
                <p className="font-body text-xs text-on-surface/60 mb-6">
                  Setiap ulasanmu berarti bagi kami. Bagikan pengalamanmu dan jadilah bagian dari cerita Khancana Beauty Salon.
                </p>

                {errorMsg && (
                  <div className="bg-rose-50 border-l-4 border-rose-500 p-3.5 mb-5 rounded-r text-rose-700 text-xs font-body flex items-start gap-2">
                    <ShieldAlert size={16} className="shrink-0 mt-0.5" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                {successMsg && (
                  <div className="bg-emerald-50 border-l-4 border-emerald-500 p-3.5 mb-5 rounded-r text-emerald-700 text-xs font-body flex items-start gap-2">
                    <Check size={16} className="shrink-0 mt-0.5" />
                    <span>{successMsg}</span>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Rating Selector */}
                  <div>
                    <label className="block font-sans text-xs uppercase tracking-widest text-on-surface/60 font-semibold mb-2">
                      Pilih Rating
                    </label>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map((rate) => (
                        <button
                          key={rate}
                          type="button"
                          onClick={() => handleRatingSelect(rate)}
                          className="text-yellow-500 hover:scale-110 transition-transform cursor-pointer"
                        >
                          <Star
                            size={28}
                            className={`${
                              rate <= newReview.rating
                                ? "fill-yellow-500"
                                : "stroke-yellow-500"
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Name field */}
                  <div>
                    <label className="block font-sans text-xs uppercase tracking-widest text-on-surface/60 font-semibold mb-2">
                      Nama Kamu
                    </label>
                    <input
                      type="text"
                      name="author"
                      value={newReview.author}
                      onChange={handleInputChange}
                      placeholder="misal: Puspita Sari"
                      className="w-full bg-background border border-champagne/30 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary text-on-surface font-body"
                    />
                  </div>

                  {/* Comments field */}
                  <div>
                    <label className="block font-sans text-xs uppercase tracking-widest text-on-surface/60 font-semibold mb-2">
                      Ulasanmu
                    </label>
                    <textarea
                      name="text"
                      rows={4}
                      value={newReview.text}
                      onChange={handleInputChange}
                      placeholder="Bagaimana pengalamanmu merawat diri bersama Khancana Beauty Salon? Yukk ceritakan di sini..."
                      className="w-full bg-background border border-champagne/30 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary text-on-surface font-body resize-none"
                    />
                  </div>

                  {/* CTA */}
                  <div className="flex gap-4 pt-2">
                    <button
                      type="button"
                      onClick={() => setIsFormOpen(false)}
                      className="flex-1 border border-champagne text-on-surface py-3.5 rounded-lg text-xs font-sans uppercase tracking-widest font-bold hover:bg-background cursor-pointer"
                    >
                      Batal
                    </button>
                    <button
                      type="submit"
                      className="flex-1 bg-primary text-on-primary py-3.5 rounded-lg text-xs font-sans uppercase tracking-widest font-bold hover:brightness-105 transition-all cursor-pointer"
                    >
                      Kirim Ulasan
                    </button>
                  </div>
                </form>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
