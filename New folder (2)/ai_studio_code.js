// =========================================================================================
// 🖼️ HUNDRED SECURITY — মিডিয়া, ব্যানার, ফটো ও SVG লোগো পাথ ফাইল
// =========================================================================================
// আপনি অন্য কোনো সার্ভিস বা প্রোডাক্টের ওয়েবসাইট বানাতে চাইলে শুধু এই ফাইলের লিঙ্কগুলো
// পরিবর্তন করলেই পুরো ওয়েবসাইটের সব ছবি ও লোগো স্বয়ংক্রিয়ভাবে বদলে যাবে।
// =========================================================================================

const SITE_MEDIA = {
  // ১. হেডার লোগোর SVG মার্ক
  logoSvg: "🛡️",

  // ২. ইউটিউব সাইজ মাল্টি-ব্যানার ফটোসমূহ (ইচ্ছামতো একাধিক ব্যানার যোগ করতে পারেন)
  banners: [
    { id: "b1", image: "assets/banners/banner1.jpg" }
  ],

  // ৩. ক্যাটাগরি ফিল্টারের SVG লোগো পাথ
  categories: {
    all: "assets/svg-logos/all.svg",
    guard: "assets/svg-logos/guard.svg",
    supervisor: "assets/svg-logos/supervisor.svg",
    lady: "assets/svg-logos/lady.svg",
    support: "assets/svg-logos/support.svg",
    armed: "assets/svg-logos/armed.svg"
  },

  // ৪. ১০টি সার্ভিসের পিএনজি/জেপিজি ফটো পাথ
  servicePhotos: {
    1: "assets/photos/guard-a.jpg",      // ১. সিকিউরিটি গার্ড (ক)
    2: "assets/photos/guard-b.jpg",      // ২. সিকিউরিটি গার্ড (খ)
    3: "assets/photos/guard-c.jpg",      // ৩. সিকিউরিটি গার্ড (গ)
    4: "assets/photos/supervisor.jpg",   // ৪. সিকিউরিটি সুপারভাইজার
    5: "assets/photos/incharge.jpg",     // ৫. সিকিউরিটি ইনচার্জ
    6: "assets/photos/lady-guard.jpg",   // ৬. লেডি গার্ড
    7: "assets/photos/peon.jpg",         // ৭. অফিস পিয়ন
    8: "assets/photos/cleaner.jpg",      // ৮. ক্লিনার
    9: "assets/photos/armed-short.jpg",  // ৯. আর্মড গার্ড (শর্ট গান)
    10: "assets/photos/armed-long.jpg"   // ১০. আর্মড গার্ড (লং গান)
  },

  // ৫. ইউটিউব ভিডিও এমবেড লিঙ্ক
  youtubeVideoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
};