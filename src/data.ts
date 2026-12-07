import { Service, Review } from "./types";

export const SALON_INFO = {
  name: "Khancana Beauty Salon",
  rating: 4.8,
  reviewsCount: 1,
  address:
    "Banjar Puseh, Jl. Raya Sading, Sading, Kec. Mengwi, Kabupaten Badung, Bali 80351",
  phone: "081338605537",
  displayPhone: "+62 81338 605537",
  hours: "Open · Closes 19:00",
  timeRange: "09:00 - 19:00",
  googleMapsUrl: "https://maps.app.goo.gl/zPAY3j4uth8Xihq49?g_st=ac",
  whatsappUrl: "https://wa.me/6281338605537",
};

export const SERVICES: Service[] = [
  // Layanan dan Harga untuk kategori
  {
    id: "keramas",
    name: "Keramas",
    category: "hair",
    price: "Rp 20.000",
    duration: "20 menit",
    description:
      "Membersihkan rambut dan kulit kepala dari kotoran serta minyak berlebih, dilengkapi pijatan lembut untuk memberikan sensasi segar dan rileks.",
  },
  {
    id: "pot-poni",
    name: "Potong Poni",
    category: "hair",
    price: "Rp 5.000",
    duration: "10 menit",
    description:
      "Rapikan dan bentuk poni sesuai bentuk wajah serta gaya yang diinginkan untuk menciptakan tampilan yang lebih segar dan menawan.",
  },
  {
    id: "pot-ram",
    name: "Potong Rambut",
    category: "hair",
    price: "Rp 30.000",
    duration: "15-30 menit",
    description:
      "Potong dan tata rambut sesuai gaya serta keinginanmu untuk menciptakan penampilan yang lebih rapi, segar, dan menawan.",
  },
  {
    id: "mask-ram",
    name: "Masker Rambut",
    category: "hair",
    price: "Rp 50.000 - 70.000",
    duration: "30 - 45 menit",
    description:
      "Perawatan rambut dengan masker khusus untuk membantu menjaga kelembapan, menutrisi, dan membuat rambut terasa lebih lembut serta sehat.",
  },
  {
    id: "cu-ca",
    name: "Cuci Catok",
    category: "hair",
    price: "Rp 35.000 - 50.000",
    duration: "30 - 45 menit",
    description:
      "Perawatan rambut yang diawali dengan keramas, kemudian ditata menggunakan alat catok untuk menghasilkan rambut yang lebih rapi, halus, dan tertata.",
  },
  {
    id: "creamb",
    name: "Creambath",
    category: "hair",
    price: "Rp 50.000 - 70.000",
    duration: "45 menit",
    description:
      "Perawatan rambut dan kulit kepala dengan krim khusus yang dilengkapi pijatan lembut untuk membantu menutrisi rambut, menjaga kelembapan, dan memberikan sensasi rileks.",
  },
  {
    id: "sem-h",
    name: "Semir Hitam",
    category: "hair",
    price: "Rp 50.000 - 70.000",
    duration: "30 menit",
    description:
      "Pewarnaan rambut dengan warna hitam untuk menyamarkan uban dan memberikan tampilan rambut yang lebih gelap, merata, serta berkilau.",
  },
  {
    id: "sem-wr",
    name: "Semir Warna",
    category: "hair",
    price: "Rp 80.000 - 150.000",
    duration: "60 menit",
    description:
      "Pewarnaan rambut dengan pilihan warna sesuai keinginan untuk memberikan tampilan baru yang lebih segar, menarik, dan menawan.",
  },
  {
    id: "ton-h",
    name: "Toning Hitam",
    category: "hair",
    price: "Rp 65.000 - 100.000",
    duration: "60 menit",
    description:
      "Perawatan pewarnaan rambut untuk mempertegas warna hitam, membantu menyamarkan warna yang memudar, dan memberikan tampilan rambut lebih pekat serta berkilau.",
  },
  {
    id: "ton-wr",
    name: "Toning Warna",
    category: "hair",
    price: "Rp 125.000 - 200.000",
    duration: "60 menit",
    description:
      "Pewarnaan rambut dengan warna hitam untuk menyamarkan uban dan memberikan tampilan rambut yang lebih gelap, merata, serta berkilau.",
  },
  {
    id: "rebn",
    name: "Rebonding",
    category: "hair",
    price: "Rp 125.000 -  ",
    duration: "60 menit",
    description:
      "Pewarnaan rambut dengan warna hitam untuk menyamarkan uban dan memberikan tampilan rambut yang lebih gelap, merata, serta berkilau.",
  },

  // Face Treatment
  {
    id: "cab-al",
    name: "Cabut Alis",
    category: "face",
    price: "Rp 5.000",
    duration: "20 menit",
    description:
      "Rapikan bentuk alis dengan menghilangkan rambut halus yang berlebih untuk menciptakan tampilan alis yang lebih rapi dan terdefinisi.",
  },
  {
    id: "f-viva",
    name: "Facial Viva",
    category: "face",
    price: "Rp 45.000",
    duration: "45 menit",
    description:
      "Perawatan wajah menggunakan produk Viva untuk membantu membersihkan kulit, mengangkat kotoran, dan membuat wajah terasa lebih segar serta terawat.",
  },
  {
    id: "f-latulipe",
    name: "Facial Latulipe",
    category: "face",
    price: "Rp 55.000",
    duration: "45 menit",
    description:
      "Perawatan wajah menggunakan produk La Tulipe untuk membantu membersihkan kulit, mengangkat kotoran, dan membuat wajah terasa lebih segar serta terawat.",
  },
  {
    id: "f-biokos",
    name: "Facial Biokos",
    category: "face",
    price: "Rp 55.000",
    duration: "45 menit",
    description:
      "Perawatan wajah menggunakan produk Biokos untuk membantu membersihkan kulit, mengangkat kotoran, dan membuat wajah terasa lebih segar serta terawat.",
  },
  {
    id: "f-detox",
    name: "Facial Detox",
    category: "face",
    price: "Rp 100.000",
    duration: "60 menit",
    description:
      "Perawatan wajah yang membantu membersihkan pori-pori dari kotoran dan minyak berlebih agar kulit terasa lebih bersih, segar, dan terawat.",
  },

  //Hairdo & Makeup Category
  {
    id: "sang-ha",
    name: "Sanggul/Hairdo",
    category: "hair & makeup",
    price: "Rp 30.000 - 40.000",
    duration: "60 menit",
    description:
      "Penataan rambut dengan berbagai model sanggul sesuai keinginan untuk menciptakan tampilan yang anggun, rapi, dan elegan.",
  },
  {
    id: "makeup",
    name: "Makeup",
    category: "hair & makeup",
    price: "Rp 30.000 - 50.000",
    duration: "50 menit",
    description:
      "Layanan tata rias wajah yang disesuaikan dengan kebutuhan dan keinginanmu untuk menampilkan pesona yang lebih segar, cantik, dan percaya diri.",
  },
  {
    id: "makeup-sang-ha",
    name: "Makeup + Sanggul/Hairdo",
    category: "hair & makeup",
    price: "Rp 50.000 - 100.000",
    duration: "50 menit",
    description:
      "Paket tata rias wajah dan penataan rambut yang dipadukan untuk menciptakan penampilan yang anggun, harmonis, dan memukau di setiap momen spesial.",
  },

  // Prewedding Category
  {
    id: "p-agung",
    name: "Payas Agung",
    category: "prewedding",
    price: "Rp 3.500.000",
    duration: "120 menit",
    description:
      "Layanan tata rias payas agung mulai dari tata rias pengantin dengan adat Bali dengan sentuhan khas dan detail yang anggun, menghadirkan penampilan istimewa dan memukau di hari pernikahan.",
  },
  {
    id: "p-modif",
    name: "Payas Modifikasi",
    category: "prewedding",
    price: "Rp 1.500.000",
    duration: "100 menit",
    description:
      "Layanan tata rias pengantin dengan perpaduan unsur adat dan sentuhan modern, menciptakan tampilan yang elegan, anggun, dan sesuai dengan keinginan pengantin.",
  },
  {
    id: "p-klasik-mod",
    name: "Payas Klasik Modifikasi",
    category: "prewedding",
    price: "Rp 1.200.000",
    duration: "100 menit",
    description:
      "Layanan tata rias payas agung mulai dari tata rias pengantin dengan adat Bali dengan sentuhan khas dan detail yang anggun, menghadirkan penampilan istimewa dan memukau di hari pernikahan.",
  },
];

export const GALLERY_PHOTOS = [
  {
    url: "https://lh3.googleusercontent.com/aida-public/AB6AXuAH5uZvbJOr89Tvu6OJCkynvjxxKI5ElmRnPw7Oe9-he77FAHhZ8evUbLkUPjA5eLAkLQLwf3GgYmz9auBeG8y9KdJ-gKk5Go0eOSARk-_GCRrbIQrGpG-xpXtoyhIXp5CVDxFMhmAS0wic8Gpl5XE2qn4gqz665zftEKsv8uBhW9n1oVuA4axez5ZJN1dKwt1fuVamuYICeSe5i8SH2OZF-v8IXyb5WRyZVxp6om-X-WP85QCYmDnE",
    title: "Luxury Reception & Lounge",
    alt: "Elegantly lit welcoming reception desk and comfortable lounge seating in the interior of Premium Beauty Salon Ahmedabad.",
  },
  {
    url: "https://lh3.googleusercontent.com/aida-public/AB6AXuBDQ52u2Y3rt1tJUQjGW6mxjDCR7izqvwD8IMInSv-ggNpWGIS388fk-yZZBq6-OwFdIUF5cVVBu1NWW3piasSvW_Lgi8l2n203jvJAZanpGLoDRjoqska_5LTatIzG7hf_H9wOz33cHUmRKxGsJWg3GM5cj0c6DvEtBjQJmPNUObYHXovjQ8p2yZ17wZJlKKMhxSayr2RgykEOqtUmU3r-kXajc4hQY-XAObIASuVpVW7MGUCC6V6_",
    title: "Styling Stations",
    alt: "Premium custom mirrors and fully equipped modern hair styling chairs at Premium Beauty Salon.",
  },
  {
    url: "https://lh3.googleusercontent.com/aida-public/AB6AXuBi5EJRVPXYc_FgdGBjvUZc_F-_r_7O2B1pa5dMllcc_7d3qK50pBnx07lmkqd0C2KH-cVnbhsLRxia382txAZ-OOHF8I1lkovHux_AIB_OGVIUgW5MLC7iOM7fARgIWhV5H003fjWF0Pd6swYzaWx04N81vZwjZ8KXTv-roF2d2JnIpEza6HL1zRs3xWXTBi0mF03FsMPp_7NBRLHYHkfAbfWzSGm0ewtYaG8GummYlm3wHhzBsbvp",
    title: "Hair Wash Spa",
    alt: "Modern custom hair washing and rinsing stations with premium products on display.",
  },
  {
    url: "https://lh3.googleusercontent.com/aida-public/AB6AXuAsTYNHx2bIPUsNie0ROnnDxJCoNxQVk1PxW_kHFLXzm81R01GjhnZ1AMh9TeKb-O5o9ai1HsadjZp1lBbtujrFCT24FLnahoby0vGg70Bwj-T8nM-CFtebM9HLtGtz28FSHW9WPgbG4L9v2zbngv3NZ2R1j81x45uT6EuG4ua0_5neBIdYK5-SPAHQ3djQvbJHt4XvQN_gMT9ON5oTZMsW8xpTwo8LzY4hJblarWC9leSA46N9SujG",
    title: "Premium Skincare Shelf",
    alt: "Authentic premium skincare, dermaceuticals, and Kerastase hair treatments on displays.",
  },
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: "rev-1",
    author: "Anjali Patel",
    rating: 5,
    time: "3 days ago",
    text: "The best salon experience in Ahmedabad! The staff is so professional and the environment is truly luxurious. My bridal makeup was exactly how I imagined—flawless, luminous, and lasted all night. Highly recommend Anjali for brides!",
    avatar: "AP",
    source: "google",
  },
  {
    id: "rev-2",
    author: "Rahul Shah",
    rating: 5,
    time: "1 week ago",
    text: "I've been coming here for hair botox for a year. The results are incredibly consistent and the products are clearly top-tier. Rahul is a genius with scissors, very friendly and gives the perfect recommendations.",
    avatar: "RS",
    source: "google",
  },
  {
    id: "rev-3",
    author: "Meera Desai",
    rating: 5,
    time: "2 weeks ago",
    text: "Absolute perfection. The hygiene standards at Premium Salon Gota are unmatched, medical-grade cleanliness! The Hydra facial treatment is incredibly relaxing and completely cleared up my blemishes. It's an absolute treat.",
    avatar: "MD",
    source: "google",
  },
  {
    id: "rev-4",
    author: "Priti Vyas",
    rating: 4.8,
    time: "3 weeks ago",
    text: "Highly sophisticated experience. The staff did a consultation first and analyzed my hair type before selecting the specific shampoo. They really understand hair science. Value for money is amazing for the elite quality.",
    avatar: "PV",
    source: "google",
  },
];

export const TIME_SLOTS = [
  "09:15 Wita",
  "09:30 Wita",
  "09:45 Wita",
  "10:00 Wita",
  "10:15 Wita",
  "10:30 Wita",
  "10:45 Wita",
  "11:00 Wita",
  "11:15 Wita",
  "11:30 Wita",
  "11:45 Wita",
  "12:00 Wita",
  "12:15 Wita",
  "12:30 Wita",
  "12:45 Wita",
  "13:00 Wita",
  "13:15 Wita",
  "13:30 Wita",
  "13:45 Wita",
  "14:00 Wita",
  "14:15 Wita",
  "14:30 Wita",
  "14:45 Wita",
  "15:00 Wita",
  "15:15 Wita",
  "15:30 Wita",
  "15:45 Wita",
  "16:00 Wita",
  "16:15 Wita",
  "16:30 Wita",
  "16:45 Wita",
  "17:00 Wita",
  "17:15 Wita",
  "17:30 Wita",
  "17:45 Wita",
  "18:00 Wita",
  "18:15 Wita",
  "18:30 Wita",
];
