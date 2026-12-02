import type { Localized } from "./site";

export type Project = {
  id: string;
  num: string;
  title: Localized;
  summary: Localized;
  challenge?: Localized;
  architecture?: Localized;
  insight?: Localized;
  tags: string[];
  href?: string;
  year: string;
  category: "web" | "ai" | "ops";
  // TODO: replace with /images/projects/*.webp screenshots once real captures exist.
  previewImage?: string;
};

export const projects: Project[] = [
  {
    id: "mochi-ayu",
    num: "No. 01",
    title: { en: "Mochi Ayu F&B Catalog", id: "Katalog F&B Mochi Ayu" },
    summary: {
      en: "A catalogue website for a handmade mochi and martabak business, built to make flavours and ordering easy to browse on mobile.",
      id: "Website katalog untuk usaha mochi dan martabak buatan tangan, dibuat agar varian rasa dan pemesanan mudah dijelajahi di ponsel.",
    },
    challenge: {
      en: "The business needed a simple digital storefront that felt warm and remained fast on mobile.",
      id: "Usaha membutuhkan etalase digital yang sederhana, hangat, dan tetap cepat di ponsel.",
    },
    architecture: {
      en: "Frontend built with HTML, CSS, JavaScript, and Tailwind CSS, with flavour sections and a clear ordering path.",
      id: "Frontend dibangun dengan HTML, CSS, JavaScript, dan Tailwind CSS, dengan bagian varian rasa serta alur pemesanan yang jelas.",
    },
    insight: {
      en: "A clear menu and one obvious ordering action beat a crowded page.",
      id: "Menu yang jelas dan satu tombol pemesanan lebih efektif daripada halaman yang penuh sesak.",
    },
    tags: ["HTML5", "CSS3", "JavaScript", "Tailwind CSS"],
    href: "https://mochi-ayu-v2.vercel.app",
    year: "2025",
    category: "web",
    previewImage: "/images/certificates/ms-azure.webp",
  },
  {
    id: "refaldo-pos",
    num: "No. 02",
    title: { en: "Refaldo POS & Stock Monitor", id: "Refaldo POS & Monitor Stok" },
    summary: {
      en: "Point-of-sale transaction recording and branch stock monitoring with automatic report notifications to Telegram.",
      id: "Pencatatan transaksi kasir dan pemantauan stok cabang dengan notifikasi laporan otomatis ke Telegram.",
    },
    challenge: {
      en: "Daily sales and stock movement needed one reliable record across branches.",
      id: "Penjualan harian dan pergerakan stok perlu tercatat rapi lintas cabang.",
    },
    architecture: {
      en: "A web-based POS workflow connecting transaction entries, stock records, and Telegram report delivery.",
      id: "Alur POS berbasis web yang menghubungkan entri transaksi, catatan stok, dan pengiriman laporan Telegram.",
    },
    insight: {
      en: "Accounting discipline makes inventory data much easier to trust.",
      id: "Disiplin akuntansi membuat data inventaris jauh lebih mudah dipercaya.",
    },
    tags: ["HTML5", "CSS3", "JavaScript", "Workflow"],
    href: "https://refaldo-kasir-01.vercel.app",
    year: "2025",
    category: "ops",
    previewImage: "/images/certificates/ms-fabric.webp",
  },
  {
    id: "portfolio",
    num: "No. 03",
    title: { en: "Personal Portfolio Platform", id: "Platform Portofolio Pribadi" },
    summary: {
      en: "A personal portfolio website built with HTML, CSS, JavaScript, and a PRD-driven workflow with AI assistance.",
      id: "Website portofolio pribadi yang dibangun dengan HTML, CSS, JavaScript, dan alur kerja berbasis PRD bersama asisten AI.",
    },
    challenge: {
      en: "Earlier portfolio pages needed clearer structure and a more personal presentation.",
      id: "Halaman portofolio sebelumnya perlu struktur lebih jelas dan penyajian yang lebih personal.",
    },
    architecture: {
      en: "Content planned through short PRDs, then implemented as a static responsive site with structured sections.",
      id: "Konten direncanakan lewat PRD singkat, lalu diimplementasikan sebagai situs statis responsif dengan bagian yang terstruktur.",
    },
    insight: {
      en: "Writing the brief first saves time and keeps the page honest.",
      id: "Menulis brief lebih dulu menghemat waktu dan menjaga halaman tetap jujur.",
    },
    tags: ["HTML5", "CSS3", "JavaScript", "PRD"],
    href: "https://refaldo.my.id",
    year: "2025",
    category: "web",
    previewImage: "/images/certificates/javascript-dom.webp",
  },
  {
    id: "chess-engine",
    num: "No. 04",
    title: { en: "Chess Engine Extension", id: "Ekstensi Mesin Catur" },
    summary: {
      en: "A personal chess engine project. Details are kept general until the final feature scope is confirmed.",
      id: "Proyek mesin catur pribadi. Detail dirangkum umum sampai cakupan fitur akhir dikonfirmasi.",
    },
    challenge: {
      en: "The project needed a usable interface for exploring engine suggestions on a chess board.",
      id: "Proyek memerlukan antarmuka yang nyaman untuk menjelajahi saran mesin pada papan catur.",
    },
    architecture: {
      en: "Browser extension concept with board overlays and engine-assisted move hints.",
      id: "Konsep ekstensi browser dengan overlay papan dan petunjuk langkah berbantuan mesin.",
    },
    insight: {
      en: "Fast feedback matters more than a crowded set of options.",
      id: "Umpan balik cepat lebih penting daripada sekumpulan opsi yang berlebihan.",
    },
    tags: ["JavaScript", "Browser", "Personal Project"],
    year: "2026",
    category: "ai",
    previewImage: "/images/certificates/ai-dasar.webp",
  },
  {
    id: "mochi-pos",
    num: "No. 05",
    title: { en: "Mochi POS App", id: "Aplikasi Kasir Mochi" },
    summary: {
      en: "A cashier and stock application for the Mochi Ayu operation.",
      id: "Aplikasi kasir dan stok untuk operasional Mochi Ayu.",
    },
    challenge: {
      en: "Counter transactions and stock levels had to stay consistent during busy hours.",
      id: "Transaksi kasir dan level stok harus tetap konsisten saat jam sibuk.",
    },
    architecture: {
      en: "A browser-based workflow focused on fast entry, readable records, and simple stock checks.",
      id: "Alur berbasis browser yang fokus pada entri cepat, catatan mudah dibaca, dan pengecekan stok sederhana.",
    },
    insight: {
      en: "The best operations tool is the one staff actually keep using.",
      id: "Alat operasional terbaik adalah yang benar-benar dipakai staf setiap hari.",
    },
    tags: ["JavaScript", "Operations", "Stock"],
    year: "2026",
    category: "ops",
    previewImage: "/images/certificates/keuangan.webp",
  },
  {
    id: "martabak-landing",
    num: "No. 06",
    title: { en: "Martabak Landing Page", id: "Landing Page Martabak" },
    summary: {
      en: "A promotional landing page for a martabak business with a focus on flavour and direct orders.",
      id: "Halaman promosi untuk usaha martabak dengan fokus pada varian rasa dan pemesanan langsung.",
    },
    challenge: {
      en: "The page had to communicate taste and trust quickly to people coming from social media.",
      id: "Halaman harus menyampaikan rasa dan kepercayaan dengan cepat kepada pengunjung dari media sosial.",
    },
    architecture: {
      en: "Responsive frontend with clear product sections, pricing hierarchy, and an ordering call to action.",
      id: "Frontend responsif dengan bagian produk yang jelas, hierarki harga, dan ajakan pemesanan.",
    },
    insight: {
      en: "Good food copy is concrete: flavour, portion, and how to order.",
      id: "Copy kuliner yang baik itu konkret: rasa, porsi, dan cara memesan.",
    },
    tags: ["HTML5", "CSS3", "Bootstrap", "JavaScript"],
    year: "2025",
    category: "web",
    previewImage: "/images/certificates/css-codepolitan.webp",
  },
  {
    id: "coffee-landing",
    num: "No. 07",
    title: { en: "Coffee Shop Landing Page", id: "Landing Page Kedai Kopi" },
    summary: {
      en: "A landing page concept for a coffee shop, centred on menu clarity and store atmosphere.",
      id: "Konsep landing page untuk kedai kopi, berpusat pada kejelasan menu dan suasana tempat.",
    },
    challenge: {
      en: "Visitors need to understand the menu and location before deciding to visit.",
      id: "Pengunjung perlu memahami menu dan lokasi sebelum memutuskan untuk datang.",
    },
    architecture: {
      en: "Responsive single-page layout with menu highlights, location notes, and a clear contact action.",
      id: "Tata letak satu halaman responsif dengan sorotan menu, informasi lokasi, dan aksi kontak yang jelas.",
    },
    insight: {
      en: "Atmosphere can be expressed through typography and spacing, not only photos.",
      id: "Suasana bisa disampaikan lewat tipografi dan ruang, bukan hanya foto.",
    },
    tags: ["HTML5", "CSS3", "Tailwind CSS", "JavaScript"],
    year: "2025",
    category: "web",
    previewImage: "/images/certificates/html-codepolitan.webp",
  },
];
