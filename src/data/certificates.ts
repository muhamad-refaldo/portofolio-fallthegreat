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
  },
  {
    id: "certified-frontend-alibaba",
    title: { en: "Certified Frontend Developer", id: "Certified Frontend Developer" },
    issuer: { en: "Alibaba Cloud", id: "Alibaba Cloud" },
    date: "—",
    image: "/images/certificates/certified-frontend-alibaba-cloud-muhamad-refaldo.webp",
    alt: { en: "Alibaba Cloud frontend developer certificate", id: "Sertifikat developer frontend Alibaba Cloud" },
    points: [
      { en: "Frontend developer credential listed on the CV.", id: "Kredensial developer frontend yang tercantum di CV." },
      { en: "Issue date not legible on the supplied scan.", id: "Tanggal terbit tidak terbaca pada scan yang diberikan." },
    ],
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
  },
];
