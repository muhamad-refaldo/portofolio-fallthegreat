import type { Localized } from "./site";

export type Certificate = {
  id: string;
  title: Localized;
  issuer: Localized;
  date: string;
  credentialId?: string;
  verifyUrl?: string;
  image: string;
  alt: Localized;
  points: Localized[];
  duration?: Localized;
  summary: Localized;
  highlights: { en: string[]; id: string[] };
  skills: string[];
};

export const certificates: Certificate[] = [
  {
    id: "ai-dasar",
    title: { en: "Basic AI", id: "Belajar Dasar AI" },
    issuer: { en: "Dicoding", id: "Dicoding" },
    date: "22 Nov 2025",
    credentialId: "98XWOQN9LZM3",
    verifyUrl: "https://dicoding.com/certificates/98XWOQN9LZM3",
    image: "/images/certificates/ai-dasar.webp",
    alt: { en: "Basic AI certificate from Dicoding", id: "Sertifikat Belajar Dasar AI dari Dicoding" },
    points: [
      { en: "Completed the Basic AI learning track.", id: "Menyelesaikan kelas Belajar Dasar AI." },
      { en: "Issued 22 November 2025, valid until 2028.", id: "Diterbitkan 22 November 2025, berlaku sampai 2028." },
    ],
    duration: { en: "10 Hours", id: "10 Jam" },
    summary: { en: "Comprehensive introductory Artificial Intelligence course for beginners covering AI foundations, machine learning, and deep learning through final assessment.", id: "Kelas pengantar menyeluruh kecerdasan buatan (Artificial Intelligence) untuk pemula hingga ujian akhir kompetensi dasar AI." },
    highlights: {
      en: [
            "Core Artificial Intelligence concepts and the role of data in AI systems",
            "Introduction to machine learning with real-world application examples",
            "Key deep learning concepts and practical implementation cases",
            "Completed full curriculum and passed the final competency exam",
      ],
      id: [
            "Konsep dasar Artificial Intelligence serta peran dan pemanfaatan data dalam pengembangan AI",
            "Pengantar machine learning lengkap dengan contoh penerapannya di dunia nyata",
            "Konsep penting deep learning beserta implementasi contoh penerapannya",
            "Menyelesaikan seluruh modul dan lulus ujian akhir evaluasi kelas",
      ],
    },
    skills: ["Artificial Intelligence", "Data Fundamentals", "Machine Learning", "Deep Learning"],
  },
  {
    id: "bootstrap-codepolitan",
    title: { en: "Bootstrap CSS Framework", id: "Belajar Bootstrap CSS Framework" },
    issuer: { en: "Codepolitan", id: "Codepolitan" },
    date: "22 Nov 2025",
    credentialId: "WBB0SMH",
    verifyUrl: "https://codepolitan.com/c/WBB0SMH",
    image: "/images/certificates/boostrap-codepolitan.webp",
    alt: { en: "Bootstrap CSS Framework certificate from Codepolitan", id: "Sertifikat Bootstrap CSS Framework dari Codepolitan" },
    points: [
      { en: "Completed the Bootstrap CSS Framework online class.", id: "Menyelesaikan kelas online Bootstrap CSS Framework." },
      { en: "Verification code WBB0SMH.", id: "Kode verifikasi WBB0SMH." },
    ],
    duration: { en: "Course", id: "Kelas Online" },
    summary: { en: "Responsive web interface development course using Bootstrap to rapidly build clean, consistent, and mobile-friendly websites.", id: "Kelas pengembangan antarmuka web responsif menggunakan framework Bootstrap untuk membangun tampilan website yang rapi dan konsisten secara cepat." },
    highlights: {
      en: [
            "Responsive grid system implementation across screen sizes",
            "Ready-to-use UI components (navbar, card, form, and button)",
            "Utility class and visual customization for fast UI building",
      ],
      id: [
            "Penerapan sistem grid responsif di berbagai ukuran layar",
            "Implementasi komponen UI siap pakai (navbar, card, form, dan button)",
            "Kustomisasi kelas utilitas dan tampilan antarmuka web",
      ],
    },
    skills: ["Bootstrap", "Responsive Grid", "UI Components", "CSS Customization"],
  },
  {
    id: "certified-frontend-alibaba",
    title: { en: "Alibaba Cloud Certified Developer", id: "Alibaba Cloud Certified Developer" },
    issuer: { en: "Alibaba Cloud", id: "Alibaba Cloud" },
    date: "—",
    image: "/images/certificates/certified-frontend-alibaba-cloud-muhamad-refaldo.webp",
    alt: { en: "Alibaba Cloud certified developer certificate", id: "Sertifikat Alibaba Cloud Certified Developer" },
    points: [
      { en: "Alibaba Cloud developer credential listed on the CV.", id: "Kredensial developer Alibaba Cloud yang tercantum di CV." },
      { en: "Issue date not legible on the supplied scan.", id: "Tanggal terbit tidak terbaca pada scan yang diberikan." },
    ],
    duration: { en: "Official Certification", id: "Sertifikasi Resmi" },
    summary: { en: "Official Alibaba Cloud certification demonstrating the ability to build, deploy, and manage applications using Alibaba Cloud services.", id: "Sertifikasi resmi Alibaba Cloud atas kompetensi membangun, men-deploy, dan mengelola aplikasi di atas layanan cloud computing Alibaba Cloud." },
    highlights: {
      en: [
            "Developing cloud-native applications with Alibaba Cloud services",
            "Deploying and managing application workloads in cloud computing environments",
            "Official developer competency validation from Alibaba Cloud",
      ],
      id: [
            "Pengembangan aplikasi terintegrasi menggunakan layanan inti Alibaba Cloud",
            "Deployment dan pengelolaan siklus hidup aplikasi di lingkungan cloud computing",
            "Validasi standar kompetensi developer resmi dari Alibaba Cloud",
      ],
    },
    skills: ["Alibaba Cloud", "Cloud Deployment", "Application Management", "Cloud Computing"],
  },
  {
    id: "certified-generative-ai-alibaba",
    title: { en: "Generative AI Developer", id: "Generative AI Developer" },
    issuer: { en: "Alibaba Cloud", id: "Alibaba Cloud" },
    date: "2026",
    image: "/images/certificates/certified-generatif-ai-muhamad-refaldo.webp",
    alt: { en: "Alibaba Cloud generative AI developer certificate", id: "Sertifikat developer generative AI Alibaba Cloud" },
    points: [
      { en: "Generative AI developer credential listed on the CV.", id: "Kredensial developer generative AI yang tercantum di CV." },
      { en: "Year taken from CV; exact date not legible on scan.", id: "Tahun diambil dari CV; tanggal pasti tidak terbaca pada scan." },
    ],
    duration: { en: "Official Certification", id: "Sertifikasi Resmi" },
    summary: { en: "Official Alibaba Cloud certification validating hands-on competence in developing Generative AI applications using Alibaba Cloud services.", id: "Sertifikasi resmi Alibaba Cloud atas kompetensi merancang dan mengembangkan aplikasi berbasis Generative AI menggunakan ekosistem layanan Alibaba Cloud." },
    highlights: {
      en: [
            "Integrating Generative AI models into production application workflows",
            "Leveraging managed AI services on the Alibaba Cloud platform",
            "Official credential validating cloud-based AI application development",
      ],
      id: [
            "Integrasi model Generative AI ke dalam arsitektur aplikasi produksi",
            "Pemanfaatan layanan AI terkelola pada platform Alibaba Cloud",
            "Validasi kompetensi resmi pengembangan aplikasi berbasis AI di lingkungan cloud",
      ],
    },
    skills: ["Alibaba Cloud", "Generative AI", "AI Integration", "Cloud AI Services"],
  },
  {
    id: "cloud-ai-dicoding",
    title: { en: "Cloud & Gen AI on AWS", id: "Belajar Dasar Cloud dan Gen AI di AWS" },
    issuer: { en: "Dicoding", id: "Dicoding" },
    date: "11 May 2025",
    credentialId: "1RXYE95NKZVM",
    verifyUrl: "https://dicoding.com/certificates/1RXYE95NKZVM",
    image: "/images/certificates/cloud-ai-dicoding-muhamad-refaldo.webp",
    alt: { en: "AWS cloud and generative AI certificate from Dicoding", id: "Sertifikat cloud AWS dan generative AI dari Dicoding" },
    points: [
      { en: "Completed the basic cloud and generative AI track.", id: "Menyelesaikan kelas dasar cloud dan generative AI." },
      { en: "Credential ID 1RXYE95NKZVM.", id: "ID kredensial 1RXYE95NKZVM." },
    ],
    duration: { en: "13 Hours", id: "13 Jam" },
    summary: { en: "AWS-aligned cloud computing course spanning core compute, networking, storage, security, cloud architecture, and Generative AI foundations on AWS.", id: "Kelas cloud computing berstandar kompetensi AWS yang mencakup arsitektur komputasi, jaringan, penyimpanan, keamanan, optimasi biaya, hingga dasar Gen AI di AWS." },
    highlights: {
      en: [
            "Cloud compute & global infrastructure (Amazon EC2, Load Balancing, SNS, SQS, Availability Zones)",
            "Networking, storage & databases (VPN, Direct Connect, Amazon S3, EBS, EFS, DynamoDB)",
            "Security & monitoring (Shared Responsibility Model, IAM, MFA, CloudWatch, CloudTrail, Trusted Advisor)",
            "AWS pricing, migration strategy, Well-Architected Framework, and AI/ML/Gen AI basics on AWS",
      ],
      id: [
            "Komputasi & infrastruktur global AWS (Amazon EC2, Load Balancing, SNS, SQS, Availability Zone)",
            "Jaringan, penyimpanan & database (VPN, Direct Connect, Amazon S3, EBS, EFS, DynamoDB)",
            "Keamanan & pemantauan (Shared Responsibility Model, IAM, MFA, CloudWatch, CloudTrail, Trusted Advisor)",
            "Skema harga AWS, strategi migrasi, AWS Well-Architected Framework, serta dasar AI, ML & Generative AI di AWS",
      ],
    },
    skills: ["AWS", "EC2 & S3", "IAM & Security", "Well-Architected", "Cloud & Gen AI"],
  },
  {
    id: "css-codepolitan",
    title: { en: "Basic CSS", id: "Belajar Dasar CSS" },
    issuer: { en: "Codepolitan", id: "Codepolitan" },
    date: "22 Nov 2025",
    credentialId: "AKPE21V",
    verifyUrl: "https://codepolitan.com/c/AKPE21V",
    image: "/images/certificates/css-codepolitan.webp",
    alt: { en: "Basic CSS certificate from Codepolitan", id: "Sertifikat Belajar Dasar CSS dari Codepolitan" },
    points: [
      { en: "Completed the Basic CSS online class.", id: "Menyelesaikan kelas online Belajar Dasar CSS." },
      { en: "Verification code AKPE21V.", id: "Kode verifikasi AKPE21V." },
    ],
    duration: { en: "Course", id: "Kelas Online" },
    summary: { en: "Foundational CSS styling course focused on visual presentation, layout fundamentals, and basic responsive web design.", id: "Kelas dasar styling halaman web dengan CSS untuk mengatur tata letak, visual, dan responsivitas dasar antarmuka website." },
    highlights: {
      en: [
            "CSS selectors, styling properties, color systems, and typography",
            "Mastering the CSS box model for spacing and element sizing",
            "Page layout fundamentals and basic cross-device responsiveness",
      ],
      id: [
            "Penggunaan selector, properti styling, warna, dan tipografi",
            "Penerapan CSS box model untuk presisi jarak dan dimensi elemen",
            "Penyusunan layout halaman serta responsivitas dasar lintas perangkat",
      ],
    },
    skills: ["CSS3", "Box Model", "Typography", "Responsive Layout"],
  },
  {
    id: "html-codepolitan",
    title: { en: "Basic HTML", id: "Belajar Dasar HTML" },
    issuer: { en: "Codepolitan", id: "Codepolitan" },
    date: "1 Nov 2023",
    credentialId: "HRL3GPS",
    verifyUrl: "https://codepolitan.com/c/HRL3GPS",
    image: "/images/certificates/html-codepolitan.webp",
    alt: { en: "Basic HTML certificate from Codepolitan", id: "Sertifikat Belajar Dasar HTML dari Codepolitan" },
    points: [
      { en: "Completed the Basic HTML online class.", id: "Menyelesaikan kelas online Belajar Dasar HTML." },
      { en: "Verification code HRL3GPS.", id: "Kode verifikasi HRL3GPS." },
    ],
    duration: { en: "Course", id: "Kelas Online" },
    summary: { en: "Foundational HTML course covering document structure and core web page content authoring.", id: "Kelas dasar pembuatan struktur halaman web dengan HTML sebagai fondasi semantik penyusunan konten website." },
    highlights: {
      en: [
            "HTML document structure, semantic elements, and core tags",
            "Authoring structured content with links, images, and tables",
            "Building organized user input forms",
      ],
      id: [
            "Penyusunan struktur dokumen HTML serta elemen dan tag dasar",
            "Pembuatan konten halaman berupa teks, tautan, gambar, dan tabel",
            "Perancangan form input pengguna yang terstruktur",
      ],
    },
    skills: ["HTML5", "Semantic Markup", "Tables & Media", "Web Forms"],
  },
  {
    id: "javascript-codepolitan",
    title: { en: "JavaScript", id: "Belajar JavaScript" },
    issuer: { en: "Codepolitan", id: "Codepolitan" },
    date: "22 Nov 2025",
    credentialId: "RBRNLBO",
    verifyUrl: "https://codepolitan.com/c/RBRNLBO",
    image: "/images/certificates/java-script-codepolitan.webp",
    alt: { en: "JavaScript certificate from Codepolitan", id: "Sertifikat Belajar JavaScript dari Codepolitan" },
    points: [
      { en: "Completed the JavaScript online class.", id: "Menyelesaikan kelas online Belajar JavaScript." },
      { en: "Verification code RBRNLBO.", id: "Kode verifikasi RBRNLBO." },
    ],
    duration: { en: "Course", id: "Kelas Online" },
    summary: { en: "Foundational JavaScript programming course for the web covering core programming logic and essential data structures.", id: "Kelas dasar pemrograman JavaScript untuk pengembangan web yang membangun fondasi logika pemrograman dan struktur data inti." },
    highlights: {
      en: [
            "Variables, data types, and core JavaScript operators",
            "Control flow using conditionals and loops",
            "Writing reusable functions and managing arrays and objects",
      ],
      id: [
            "Penggunaan variabel, tipe data, dan operator dasar JavaScript",
            "Kontrol alur program menggunakan percabangan dan perulangan",
            "Pembuatan function serta pengelolaan struktur data array dan object",
      ],
    },
    skills: ["JavaScript", "Control Flow", "Functions", "Arrays & Objects"],
  },
  {
    id: "javascript-dom",
    title: { en: "JavaScript DOM", id: "Belajar JavaScript DOM" },
    issuer: { en: "Codepolitan", id: "Codepolitan" },
    date: "23 Nov 2025",
    credentialId: "PURHFVA",
    verifyUrl: "https://codepolitan.com/c/PURHFVA",
    image: "/images/certificates/javascript-dom.webp",
    alt: { en: "JavaScript DOM certificate from Codepolitan", id: "Sertifikat Belajar JavaScript DOM dari Codepolitan" },
    points: [
      { en: "Completed the JavaScript DOM online class.", id: "Menyelesaikan kelas online Belajar JavaScript DOM." },
      { en: "Verification code PURHFVA.", id: "Kode verifikasi PURHFVA." },
    ],
    duration: { en: "Course", id: "Kelas Online" },
    summary: { en: "Hands-on Document Object Model (DOM) manipulation course with JavaScript for building dynamic, interactive web pages.", id: "Kelas manipulasi Document Object Model (DOM) dengan JavaScript untuk membangun interaksi halaman web yang dinamis dan responsif terhadap aksi pengguna." },
    highlights: {
      en: [
            "Selecting and traversing HTML elements via the DOM API",
            "Dynamically updating page content, elements, and attributes",
            "Event handling for interactive user-driven web experiences",
      ],
      id: [
            "Seleksi dan penelusuran elemen HTML via DOM API",
            "Manipulasi konten teks, struktur elemen, dan atribut secara dinamis",
            "Penanganan event (event handling) untuk interaksi halaman web",
      ],
    },
    skills: ["JavaScript", "DOM API", "Event Handling", "Web Interactivity"],
  },
  {
    id: "financial-literacy",
    title: { en: "Introduction to Financial Literacy", id: "Introduction to Financial Literacy" },
    issuer: { en: "Dicoding", id: "Dicoding" },
    date: "25 Nov 2025",
    credentialId: "4EXG3861QZRL",
    verifyUrl: "https://dicoding.com/certificates/4EXG3861QZRL",
    image: "/images/certificates/keuangan.webp",
    alt: { en: "Financial literacy certificate from Dicoding", id: "Sertifikat literasi keuangan dari Dicoding" },
    points: [
      { en: "Completed the financial literacy learning track.", id: "Menyelesaikan kelas literasi keuangan." },
      { en: "Credential ID 4EXG3861QZRL.", id: "ID kredensial 4EXG3861QZRL." },
    ],
    duration: { en: "6 Hours · DBS Coding Camp 2026", id: "6 Jam · Coding Camp DBS 2026" },
    summary: { en: "Financial literacy course under Coding Camp powered by DBS Foundation 2026 focused on disciplined daily finances and long-term financial decision-making.", id: "Kelas literasi finansial dalam program Coding Camp powered by DBS Foundation 2026 untuk membangun kebiasaan dan keputusan keuangan jangka panjang yang sehat." },
    highlights: {
      en: [
            "Core principles of daily cash flow and personal budgeting",
            "Long-term financial planning and goal setting",
            "Investment fundamentals toward financial independence",
            "Responsible credit and smart borrowing management",
      ],
      id: [
            "Prinsip dasar pengelolaan arus kas dan keuangan sehari-hari",
            "Strategi perencanaan keuangan masa depan dan dana tujuan",
            "Konsep investasi bertahap untuk mencapai kebebasan finansial",
            "Manajemen pinjaman bijak (smart borrowing) untuk keputusan jangka panjang",
      ],
    },
    skills: ["Financial Planning", "Budgeting", "Investing Basics", "Smart Borrowing"],
  },
  {
    id: "ms-azure",
    title: { en: "Gen AI Apps with Microsoft Azure", id: "Membangun Aplikasi Gen AI dengan Microsoft Azure" },
    issuer: { en: "Dicoding", id: "Dicoding" },
    date: "27 Nov 2025",
    credentialId: "MEPJ23Y1WP3V",
    verifyUrl: "https://dicoding.com/certificates/MEPJ23Y1WP3V",
    image: "/images/certificates/ms-azure.webp",
    alt: { en: "Microsoft Azure generative AI certificate from Dicoding", id: "Sertifikat generative AI Microsoft Azure dari Dicoding" },
    points: [
      { en: "Completed the Microsoft Azure generative AI track.", id: "Menyelesaikan kelas generative AI Microsoft Azure." },
      { en: "Credential ID MEPJ23Y1WP3V.", id: "ID kredensial MEPJ23Y1WP3V." },
    ],
    duration: { en: "8 Hours", id: "8 Jam" },
    summary: { en: "End-to-end Generative AI application development course on Azure AI Foundry, from LLM selection and RAG pipelines to Responsible AI evaluation.", id: "Kelas pengembangan aplikasi Generative AI end-to-end menggunakan Azure AI Foundry, mulai dari pemilihan LLM hingga evaluasi dan mitigasi risiko Responsible AI." },
    highlights: {
      en: [
            "AI project planning, Responsible AI principles, and LLM selection & deployment",
            "Building AI chat apps with Azure AI Foundry SDK and Prompt Flow",
            "Implementing Retrieval-Augmented Generation (RAG) with Azure AI Search and custom data",
            "Fine-tuning open-source models for chat completion, risk mitigation, and Gen AI evaluation",
      ],
      id: [
            "Perencanaan proyek AI, prinsip Responsible AI, serta pemilihan & deployment LLM",
            "Pengembangan aplikasi chat AI dengan Azure AI Foundry SDK dan alur Prompt Flow",
            "Pembangunan solusi RAG (Retrieval-Augmented Generation) dengan Azure AI Search & data kustom",
            "Fine-tuning model open-source untuk chat-completion, mitigasi risiko, dan evaluasi performa Gen AI",
      ],
    },
    skills: ["Azure AI Foundry", "RAG", "Prompt Flow", "LLM Fine-Tuning", "Responsible AI"],
  },
  {
    id: "ms-fabric",
    title: { en: "Data Science with Microsoft Fabric", id: "Belajar Penerapan Data Science dengan Microsoft Fabric" },
    issuer: { en: "Dicoding", id: "Dicoding" },
    date: "26 Nov 2025",
    credentialId: "RVZKG5O5OXD5",
    verifyUrl: "https://dicoding.com/certificates/RVZKG5O5OXD5",
    image: "/images/certificates/ms-fabric.webp",
    alt: { en: "Microsoft Fabric data science certificate from Dicoding", id: "Sertifikat data science Microsoft Fabric dari Dicoding" },
    points: [
      { en: "Completed the Microsoft Fabric data science track.", id: "Menyelesaikan kelas data science Microsoft Fabric." },
      { en: "Credential ID RVZKG5O5OXD5.", id: "ID kredensial RVZKG5O5OXD5." },
    ],
    duration: { en: "6 Hours", id: "6 Jam" },
    summary: { en: "End-to-end data science course on Microsoft Fabric covering unified analytics, data preparation, model tracking, and batch prediction.", id: "Kelas data science end-to-end di platform analitik terpadu Microsoft Fabric, mencakup eksplorasi data, preprocessing, pelatihan model, hingga batch prediction." },
    highlights: {
      en: [
            "Unified analytics workflow managing data, notebooks, experiments, and models",
            "Data exploration with notebooks and preprocessing in Data Wrangler (cleaning, missing values, feature transforms)",
            "Training and tracking machine learning models with MLflow",
            "Running batch predictions using deployed machine learning models",
      ],
      id: [
            "Analitik end-to-end serta pengelolaan data, notebook, experiment, dan model terpadu",
            "Eksplorasi data menggunakan notebook dan preprocessing dengan Data Wrangler (pembersihan data, penanganan nilai hilang, transformasi fitur)",
            "Pelatihan dan pelacakan eksperimen machine learning menggunakan MLflow",
            "Eksekusi batch prediction menggunakan model machine learning yang telah di-deploy",
      ],
    },
    skills: ["Microsoft Fabric", "Data Wrangler", "MLflow", "Machine Learning", "Batch Prediction"],
  },
];
