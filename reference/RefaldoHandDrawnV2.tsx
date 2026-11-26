import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';

/* ============================================================================
   1. OPTIONAL SOFT STUDIO AUDIO SYNTH (PAPER FLIP / PENCIL TICK — DEFAULT OFF)
   ============================================================================ */

let studioAudioCtx = null;

function playStudioSound(enabled, type = 'tap') {
  if (!enabled) return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!studioAudioCtx) studioAudioCtx = new AudioCtx();
    if (studioAudioCtx.state === 'suspended') studioAudioCtx.resume();

    const ctx = studioAudioCtx;
    const now = ctx.currentTime;

    if (type === 'page') {
      // Soft filtered white-noise paper rustle
      const bufferSize = Math.floor(ctx.sampleRate * 0.09);
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.sin((i / bufferSize) * Math.PI);
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1600, now);
      filter.Q.setValueAtTime(1.2, now);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.05, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      noise.start(now);
    } else if (type === 'stamp') {
      // Warm rubber stamp thump
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(170, now);
      osc.frequency.exponentialRampToValueAtTime(62, now + 0.09);
      gain.gain.setValueAtTime(0.09, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.11);
    } else {
      // Gentle wooden pencil tap
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(220, now + 0.032);
      gain.gain.setValueAtTime(0.04, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.036);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.04);
    }
  } catch (e) {
    // Gracefully skip if audio is blocked
  }
}

/* ============================================================================
   2. SAFE CLIPBOARD HELPER & LIVE WIB (CIBINONG) CLOCK
   ============================================================================ */

function copyTextSafe(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).catch(() => {});
      return true;
    }
  } catch (e) {
    // fallback below
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    return true;
  } catch (e) {
    return false;
  }
}

function useWibClock() {
  const [wib, setWib] = useState('--:-- WIB');
  useEffect(() => {
    const tick = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Jakarta',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(new Date());
        setWib(`${formatted} WIB`);
      } catch (e) {
        setWib('WIB');
      }
    };
    tick();
    const id = setInterval(tick, 10000);
    return () => clearInterval(id);
  }, []);
  return wib;
}

/* ============================================================================
   3. BILINGUAL CONTENT DICTIONARY (EN / ID) & AUTHENTIC DATA (MUHAMAD REFALDO)
   ============================================================================ */

const COPY = {
  en: {
    nav: [
      { id: 'cover', num: '01', label: 'Cover' },
      { id: 'story', num: '02', label: 'Story' },
      { id: 'works', num: '03', label: 'Works' },
      { id: 'sketchpad', num: '04', label: 'Sketchpad' },
      { id: 'postcard', num: '05', label: 'Postcard' },
    ],
    themePaper: 'Paper',
    themeChalk: 'Chalk',
    doodleOn: 'Doodling',
    doodleOff: 'Doodle',
    doodleClear: 'Clear Ink',
    doodleBanner: 'Sketch anywhere on the page! Pick an ink color or toggle off to interact normally.',
    soundOn: 'Sound',
    soundOff: 'Muted',
    hero: {
      pageNote: 'Page 01 — Collector’s Pop-Up Edition',
      statusBadge: 'Open for Collaboration · Cibinong',
      headlinePre: 'Hand-crafting',
      headlineHighlight: 'thoughtful',
      headlineMid: 'systems &',
      headlineItalic: 'living 3D web',
      headlineEnd: 'stories.',
      bio:
        "Hi, I'm Muhamad Refaldo — a Fullstack Developer & Cybersecurity Learner with an Accounting foundation, now studying Informatics Engineering at Universitas Pamulang while building Mochi Ayu from scratch.",
      ctaPrimary: 'Explore Studio Works',
      ctaSecondary: 'Send a Postcard',
      marginArrow: 'try opening the pop-up book!',
      popupOpenBtn: 'Open 3D Pop-Up Stage ✦',
      popupCloseBtn: 'Close Book Cover ↺',
      popupFlipBtn: 'Flip Back Notes ↻',
      popupFrontBtn: 'Front Stage ↻',
      popupHint: 'Move cursor for 3D kirigami depth · Open the book to unfold layered paper cutouts',
      popupStageTag: 'KIRIGAMI EDITION // VOL. 26',
      popupBackTitle: 'Studio Margin Notes',
      popupNotes: [
        { k: 'Craft', v: 'Next.js, TypeScript, 3D Motion & Tactile UI' },
        { k: 'Venture', v: 'Founder & Digital Builder of Mochi Ayu' },
        { k: 'Security', v: 'Ethical Hacking Labs, OWASP & Linux Defense' },
        { k: 'AI Tools', v: 'Custom Node.js ESM MCP Agent Workflows' },
      ],
      ribbonWords: [
        'NEXT.JS & TYPESCRIPT',
        '3D PAPER-CRAFT MOTION',
        'CYBERSECURITY LAB',
        'MOCHI AYU STUDIO',
        'CUSTOM MCP AGENTS',
        'UNPAM INFORMATICS',
        'CIBINONG · BOGOR',
      ],
    },
    story: {
      pageNote: 'Page 02 — Origin & Notebook',
      titlePre: 'From accounting ledgers to',
      titleAccent: 'living interfaces.',
      washLabel: 'Watercolor Wash',
      washDraft: '2B Pencil',
      washFull: 'Full Wash',
      polaroidCaption: 'Refaldo — Cibinong Sketch, 2026',
      polaroidHint: 'Drag the brush slider to paint · Hover to lift 3D margin notes',
      calloutRole: 'Fullstack + Security',
      calloutEdu: 'UNPAM Informatics',
      calloutBiz: 'Mochi Ayu Founder',
      bioLead:
        'Analytical precision from Accounting, real-world resilience from Lazada & Shopee logistics, and deep curiosity poured into modern web engineering.',
      bioBody:
        'At Universitas Pamulang, I combine computer science fundamentals with practical building—shipping warm storefronts for Mochi Ayu, multithreaded Chrome extensions, custom Node.js MCP tools, and defensive web security documentation.',
      tabs: [
        { id: 'education', label: 'Education', color: 'var(--cobalt)' },
        { id: 'experience', label: 'Experience & Ops', color: 'var(--vermilion)' },
        { id: 'ethos', label: 'How I Work', color: 'var(--ochre)' },
      ],
      education: [
        {
          tag: 'Active · Bachelor',
          title: 'Universitas Pamulang',
          sub: 'B.Sc. in Informatics Engineering (Teknik Informatika)',
          desc: 'Studying software architecture, algorithms, fullstack web platforms, AI agent tooling, and practical web application security.',
          margin: 'current chapter',
        },
        {
          tag: 'Academic Foundation',
          title: 'Accounting Background',
          sub: 'Structured Verification & Audit Discipline',
          desc: 'Trained to inspect detail-heavy records with zero tolerance for careless slips—turning clean debugging and data modeling into second nature.',
          margin: 'detail first',
        },
      ],
      experience: [
        {
          tag: 'Founder & Builder',
          title: 'Mochi Ayu (Martabak & Mochi)',
          sub: 'Culinary Brand & Digital Storefront · mochi-ayu-v2.vercel.app',
          desc: 'Built the business and online storefront from scratch—uniting warm handmade brand storytelling, flavor showcases, and rapid mobile ordering.',
          margin: 'real venture',
        },
        {
          tag: 'E-Commerce Logistics',
          title: 'Lazada — Operational Assistant',
          sub: 'Inbound Gate Scanning, Packing, Runner & Hub Sorting',
          desc: 'Executed rapid inbound scanning, verification, precision packing, and outbound sorting under strict daily SLA deadlines.',
          margin: 'speed & rigor',
        },
        {
          tag: 'Dispatch Operations',
          title: 'Shopee — Operational Assistant',
          sub: 'Bagging Department & Outbound Logistics',
          desc: 'Managed high-volume parcel scanning and structured outbound shipping consolidation with steady accuracy across peak campaigns.',
          margin: 'zero-error flow',
        },
      ],
      ethos: [
        {
          num: '01',
          title: 'Cleanly Structured',
          desc: 'I sketch system architecture on paper before touching code—keeping folders, types, and modules legible.',
        },
        {
          num: '02',
          title: 'Warm & Clear UX',
          desc: 'Every tilt, highlight, and micro-interaction exists to guide human attention with joy and clarity.',
        },
        {
          num: '03',
          title: 'Always Exploring',
          desc: 'Compounding engineering craft every week across Next.js, defensive security, Linux, and MCP agents.',
        },
      ],
    },
    works: {
      pageNote: 'Page 03 — Pinned Studio Works',
      titlePre: 'Pinned from the',
      titleAccent: 'project corkboard.',
      subtitle:
        'Six real-world builds spanning culinary commerce, cybersecurity labs, multithreaded extensions, and custom AI tooling.',
      filters: [
        { id: 'all', label: 'All Works' },
        { id: 'web', label: 'Web & Business' },
        { id: 'ai', label: 'AI & Systems' },
        { id: 'security', label: 'Cybersecurity' },
      ],
      viewGrid: '3D Pinboard',
      viewDeck: '3D Pop-Up Deck',
      openSpread: 'Open Spread →',
      deckHint: 'Click side sheets, drag horizontally, or use arrows to leaf through the 3D pop-up deck.',
      modal: {
        leftPageTag: 'LEFT PAGE // OVERVIEW & CHALLENGE',
        rightPageTag: 'RIGHT PAGE // ARCHITECTURE & CRAFT',
        challengeTitle: 'The Challenge',
        archTitle: 'Architecture & Solution',
        marginTitle: 'Handwritten Studio Note',
        stackTitle: 'Pinned Tech Stickers',
        visitLink: 'Open Live Reference ↗',
        prevBook: '← Prev Page',
        nextBook: 'Next Page →',
        closeBtn: 'Close Book',
      },
    },
    sketchpad: {
      pageNote: 'Page 04 — Sketchpad, Notes & Seals',
      titlePre: 'Craft gauges,',
      titleAccent: 'field notes & seals.',
      subtitle:
        'Hand-crosshatched discipline meters, ruled notebook reflections, and 3D wax-sealed credential postcards.',
      metersHeading: 'Hand-Crosshatched Craft Gauges',
      notesHeading: 'Ruled Field Notebook — Lab Reflections',
      notesSub: 'Tap any sheet to unfold insights on defensive security, AI agent design, and culinary entrepreneurship.',
      cardsHeading: 'Wax-Sealed 3D Credential Postcards',
      cardsHint: 'Hover to tilt in 3D · Click any postcard to flip 180° for verified highlights',
    },
    postcard: {
      pageNote: 'Page 05 — Send a Postcard',
      titlePre: 'Let’s sketch the',
      titleAccent: 'next chapter together.',
      subtitle:
        'Have an interactive web project, freelance opportunity, or want to exchange notes on cybersecurity and AI tools? Fold a letter and send it over.',
      airmailHeader: 'PAR AVION · AIRMAIL',
      postmarkCity: 'CIBINONG',
      postmarkYear: '2026 · ID',
      postcardFlipHint: 'Hover for 3D tilt · Click postcard to flip 180° for social links ↻',
      postcardBackTitle: 'DIRECT LINES & SOCIALS',
      copyEmail: 'Copy Email',
      copyWa: 'Copy WhatsApp',
      copiedSeal: 'COPIED!',
      letterDateLabel: 'Cibinong, Bogor · Today',
      letterSalutation: 'Dear Muhamad Refaldo,',
      sealPickerLabel: 'Choose a Wax Seal Topic',
      seals: ['Web Project', 'Freelance', 'Collab', 'Say Hello'],
      nameLabel: 'Your Name',
      namePh: 'Maya / Alex',
      emailLabel: 'Your Email',
      emailPh: 'hello@studio.com',
      msgLabel: 'Your Note or Project Idea',
      msgPh: 'Tell me about what you are imagining, your timeline, or just say hi...',
      submitBtn: 'Fold & Launch Paper Plane',
      sendingBtn: 'Folding Origami Plane...',
      launchedTitle: 'Paper Plane Launched!',
      launchedBody:
        'Your letter is gliding straight toward Cibinong (WIB). Thank you for writing—I will reply soon.',
      writeAnother: 'Write Another Letter',
      colophon: 'Hand-crafted with ink, paper & code · © 2026 Muhamad Refaldo · Cibinong, Bogor',
      backTop: 'Back to Page 01 ↑',
    },
  },
  id: {
    nav: [
      { id: 'cover', num: '01', label: 'Sampul' },
      { id: 'story', num: '02', label: 'Kisah' },
      { id: 'works', num: '03', label: 'Karya' },
      { id: 'sketchpad', num: '04', label: 'Catatan' },
      { id: 'postcard', num: '05', label: 'Kartu Pos' },
    ],
    themePaper: 'Kertas',
    themeChalk: 'Kapur',
    doodleOn: 'Menggambar',
    doodleOff: 'Coret-Coret',
    doodleClear: 'Hapus Tinta',
    doodleBanner: 'Coret bebas di atas halaman! Pilih warna tinta atau matikan mode untuk klik normal.',
    soundOn: 'Suara',
    soundOff: 'Senyap',
    hero: {
      pageNote: 'Halaman 01 — Edisi Kolektor Pop-Up',
      statusBadge: 'Terbuka untuk Kolaborasi · Cibinong',
      headlinePre: 'Meracik',
      headlineHighlight: 'sistem web',
      headlineMid: 'hangat &',
      headlineItalic: 'cerita 3D hidup',
      headlineEnd: 'berkarakter.',
      bio:
        'Halo, saya Muhamad Refaldo — Fullstack Developer & Pembelajar Cybersecurity berlatar belakang Akuntansi yang kini menempuh S1 Teknik Informatika di Universitas Pamulang sekaligus merintis Mochi Ayu dari nol.',
      ctaPrimary: 'Jelajahi Karya Studio',
      ctaSecondary: 'Kirim Kartu Pos',
      marginArrow: 'coba buka buku pop-up 3D ini!',
      popupOpenBtn: 'Buka Panggung Pop-Up 3D ✦',
      popupCloseBtn: 'Tutup Sampul Buku ↺',
      popupFlipBtn: 'Balik Catatan Belakang ↻',
      popupFrontBtn: 'Sisi Depan ↻',
      popupHint: 'Gerakkan kursor untuk kedalaman kirigami 3D · Buka buku untuk melihat potongan kertas terangkat',
      popupStageTag: 'EDISI KIRIGAMI // VOL. 26',
      popupBackTitle: 'Catatan Pinggir Studio',
      popupNotes: [
        { k: 'Keahlian', v: 'Next.js, TypeScript, Motion 3D & UI Taktil' },
        { k: 'Usaha', v: 'Pendiri & Digital Builder Mochi Ayu' },
        { k: 'Keamanan', v: 'Lab Ethical Hacking, OWASP & Pertahanan Linux' },
        { k: 'AI Tooling', v: 'Alur Kerja Server MCP Node.js ESM Kustom' },
      ],
      ribbonWords: [
        'NEXT.JS & TYPESCRIPT',
        'ANIMASI 3D KIRIGAMI',
        'LAB CYBERSECURITY',
        'STUDIO MOCHI AYU',
        'AGENT MCP KUSTOM',
        'INFORMATIKA UNPAM',
        'CIBINONG · BOGOR',
      ],
    },
    story: {
      pageNote: 'Halaman 02 — Asal & Buku Catatan',
      titlePre: 'Dari buku besar akuntansi ke',
      titleAccent: 'antarmuka hidup.',
      washLabel: 'Sapuan Cat Air',
      washDraft: 'Pensil 2B',
      washFull: 'Cat Air Penuh',
      polaroidCaption: 'Refaldo — Sketsa Cibinong, 2026',
      polaroidHint: 'Geser kuas untuk mewarnai sketsa · Hover untuk mengangkat catatan 3D',
      calloutRole: 'Fullstack + Security',
      calloutEdu: 'Informatika UNPAM',
      calloutBiz: 'Pendiri Mochi Ayu',
      bioLead:
        'Ketelitian analitis dari Akuntansi, ketangguhan lapangan dari logistik Lazada & Shopee, dan rasa ingin tahu tinggi yang dituangkan ke rekayasa web modern.',
      bioBody:
        'Di Universitas Pamulang, saya memadukan fondasi ilmu komputer dengan eksekusi nyata—merilis storefront hangat untuk Mochi Ayu, ekstensi Chrome multithreaded, tool MCP Node.js kustom, serta dokumentasi keamanan web defensif.',
      tabs: [
        { id: 'education', label: 'Pendidikan', color: 'var(--cobalt)' },
        { id: 'experience', label: 'Pengalaman & Ops', color: 'var(--vermilion)' },
        { id: 'ethos', label: 'Cara Kerja', color: 'var(--ochre)' },
      ],
      education: [
        {
          tag: 'Aktif · Sarjana S1',
          title: 'Universitas Pamulang',
          sub: 'S1 Teknik Informatika',
          desc: 'Mendalami arsitektur perangkat lunak, algoritma, platform web fullstack, pembuatan tool AI agent, serta praktik keamanan aplikasi web.',
          margin: 'babak saat ini',
        },
        {
          tag: 'Fondasi Akademik',
          title: 'Lulusan Akuntansi',
          sub: 'Verifikasi Terstruktur & Disiplin Audit',
          desc: 'Terlatih memeriksa data detail tanpa ceroboh—membuat proses debugging rapi dan pemodelan data terasa alami.',
          margin: 'teliti di detail',
        },
      ],
      experience: [
        {
          tag: 'Pendiri & Builder',
          title: 'Mochi Ayu (Martabak & Mochi)',
          sub: 'Brand Kuliner & Storefront Digital · mochi-ayu-v2.vercel.app',
          desc: 'Membangun bisnis dan storefront online dari nol—menyatukan cerita brand buatan tangan yang hangat, katalog varian, dan pemesanan mobile cepat.',
          margin: 'usaha nyata',
        },
        {
          tag: 'Logistik E-Commerce',
          title: 'Lazada — Operational Assistant',
          sub: 'Inbound Gate Scanning, Packing, Runner & Hub Sorting',
          desc: 'Menangani pemindaian inbound cepat, verifikasi barang, packing presisi, dan sorting outbound di bawah target SLA harian yang ketat.',
          margin: 'cepat & akurat',
        },
        {
          tag: 'Operasional Pengiriman',
          title: 'Shopee — Operational Assistant',
          sub: 'Departemen Bagging & Logistik Outbound',
          desc: 'Mengelola pemindaian paket volume tinggi dan konsolidasi pengiriman outbound dengan akurasi konsisten saat kampanye puncak.',
          margin: 'alur tanpa cacat',
        },
      ],
      ethos: [
        {
          num: '01',
          title: 'Struktur Rapi',
          desc: 'Saya mensketsa arsitektur sistem di kertas sebelum menulis kode—menjaga folder, tipe data, dan modul tetap mudah dipahami.',
        },
        {
          num: '02',
          title: 'UX Hangat & Jelas',
          desc: 'Setiap tilt 3D, sorotan, dan interaksi mikro hadir untuk memandu mata pengguna dengan nyaman dan menyenangkan.',
        },
        {
          num: '03',
          title: 'Terus Bertumbuh',
          desc: 'Konsisten memperdalam keahlian setiap minggu di Next.js, keamanan defensif, Linux, dan agent MCP.',
        },
      ],
    },
    works: {
      pageNote: 'Halaman 03 — Papan Karya Studio',
      titlePre: 'Tertempel di papan',
      titleAccent: 'studio proyek.',
      subtitle:
        'Enam karya nyata lintas e-commerce kuliner, lab cybersecurity, ekstensi multithreaded, dan sistem AI kustom.',
      filters: [
        { id: 'all', label: 'Semua Karya' },
        { id: 'web', label: 'Web & Bisnis' },
        { id: 'ai', label: 'AI & Sistem' },
        { id: 'security', label: 'Cybersecurity' },
      ],
      viewGrid: 'Papan Pin 3D',
      viewDeck: 'Dek Pop-Up 3D',
      openSpread: 'Buka Halaman →',
      deckHint: 'Klik lembar samping, geser horizontal, atau gunakan panah untuk membolak-balik dek pop-up 3D.',
      modal: {
        leftPageTag: 'HALAMAN KIRI // RINGKASAN & TANTANGAN',
        rightPageTag: 'HALAMAN KANAN // ARSITEKTUR & SOLUSI',
        challengeTitle: 'Tantangan Utama',
        archTitle: 'Arsitektur & Solusi',
        marginTitle: 'Catatan Tangan Studio',
        stackTitle: 'Stiker Teknologi',
        visitLink: 'Buka Referensi Langsung ↗',
        prevBook: '← Hal. Sebelumnya',
        nextBook: 'Hal. Berikutnya →',
        closeBtn: 'Tutup Buku',
      },
    },
    sketchpad: {
      pageNote: 'Halaman 04 — Sketsa, Catatan & Segel Lilin',
      titlePre: 'Meteran karya,',
      titleAccent: 'catatan & segel.',
      subtitle:
        'Meteran keahlian berarsir pena, refleksi buku bergaris, dan kartu pos kredensial 3D bersegel lilin merah.',
      metersHeading: 'Meteran Keahlian Arsir Pena',
      notesHeading: 'Buku Catatan Lapangan — Refleksi Lab',
      notesSub: 'Klik lembar catatan untuk membuka wawasan seputar keamanan defensif, desain AI agent, dan merintis bisnis.',
      cardsHeading: 'Kartu Pos Kredensial 3D Bersegel Lilin',
      cardsHint: 'Hover untuk tilt 3D · Klik kartu pos mana saja untuk balik 180° melihat sorotan terverifikasi',
    },
    postcard: {
      pageNote: 'Halaman 05 — Kirim Kartu Pos',
      titlePre: 'Mari sketsa bab',
      titleAccent: 'berikutnya bersama.',
      subtitle:
        'Punya ide web interaktif, peluang freelance, atau ingin bertukar catatan soal cybersecurity dan AI tooling? Lipat surat dan luncurkan kapan saja.',
      airmailHeader: 'PAR AVION · POS UDARA',
      postmarkCity: 'CIBINONG',
      postmarkYear: '2026 · ID',
      postcardFlipHint: 'Hover untuk tilt 3D · Klik kartu pos untuk balik 180° melihat tautan sosial ↻',
      postcardBackTitle: 'KONTAK LANGSUNG & SOSIAL',
      copyEmail: 'Salin Email',
      copyWa: 'Salin WhatsApp',
      copiedSeal: 'TERSALIN!',
      letterDateLabel: 'Cibinong, Bogor · Hari Ini',
      letterSalutation: 'Halo Muhamad Refaldo,',
      sealPickerLabel: 'Pilih Segel Lilin Topik',
      seals: ['Proyek Web', 'Freelance', 'Kolaborasi', 'Sapa Saja'],
      nameLabel: 'Nama Kamu',
      namePh: 'Raka / Sari',
      emailLabel: 'Email Kamu',
      emailPh: 'halo@studio.id',
      msgLabel: 'Catatan atau Ide Proyek',
      msgPh: 'Ceritakan ide yang ingin dibangun, lini masa, atau sekadar menyapa...',
      submitBtn: 'Lipat & Luncurkan Pesawat Kertas',
      sendingBtn: 'Melipat Pesawat Origami...',
      launchedTitle: 'Pesawat Kertas Meluncur!',
      launchedBody:
        'Suratmu sedang melayang lurus menuju Cibinong (WIB). Terima kasih sudah menulis—saya akan segera membalas.',
      writeAnother: 'Tulis Surat Lainnya',
      colophon: 'Diracik dengan tinta, kertas & kode · © 2026 Muhamad Refaldo · Cibinong, Bogor',
      backTop: 'Kembali ke Halaman 01 ↑',
    },
  },
};

const PROJECTS = [
  {
    id: 'mochi-ayu',
    num: 'No. 01',
    category: 'web',
    year: '2025–2026',
    tapeColor: 'ochre',
    stampNote: 'LIVE ★',
    badge: { en: 'Web / Business', id: 'Web / Bisnis' },
    title: 'Mochi Ayu & Business Landing Page System',
    url: 'https://mochi-ayu-v2.vercel.app',
    urlLabel: 'mochi-ayu-v2.vercel.app',
    summary: {
      en: 'Warm culinary brand storefront and modular landing page system built with Next.js, TypeScript, and Tailwind CSS for handmade Japanese mochi & martabak.',
      id: 'Storefront brand kuliner hangat dan sistem landing page modular dengan Next.js, TypeScript, dan Tailwind CSS untuk mochi & martabak Jepang buatan tangan.',
    },
    challenge: {
      en: 'Capturing the softness of handmade Japanese mochi inside a fast mobile storefront that converts hungry social-media visitors into seamless orders.',
      id: 'Menangkap kelembutan mochi buatan tangan dalam storefront mobile cepat yang mengubah pengunjung media sosial menjadi pesanan nyata tanpa hambatan.',
    },
    architecture: {
      en: 'Modular Next.js App Router storefront on Vercel Edge with playful tactile flavor cards, branch guide, clear price hierarchy, and direct WhatsApp checkout.',
      id: 'Storefront Next.js App Router modular di Vercel Edge dengan kartu rasa taktil, panduan cabang, hierarki harga jernih, dan pemesanan WhatsApp langsung.',
    },
    handwrittenInsight: {
      en: 'Warm storytelling and a clear thumb-friendly button always beat flashy clutter.',
      id: 'Cerita brand yang hangat dan tombol pesan yang pas di jempol selalu mengalahkan halaman ramai.',
    },
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Vercel Edge'],
  },
  {
    id: 'cybersec-lab',
    num: 'No. 02',
    category: 'security',
    year: '2026',
    tapeColor: 'vermilion',
    stampNote: 'R&D LAB',
    badge: { en: 'Cybersecurity', id: 'Cybersecurity' },
    title: 'Cybersecurity Learning Lab',
    url: 'https://refaldo.my.id',
    urlLabel: 'refaldo.my.id/lab',
    summary: {
      en: 'Structured ethical hacking notebook & personal research lab documenting OWASP web security, Linux hardening, networking fundamentals, and defensive habits.',
      id: 'Buku catatan ethical hacking terstruktur & lab riset pribadi mendokumentasikan keamanan web OWASP, hardening Linux, dasar jaringan, dan kebiasaan defensif.',
    },
    challenge: {
      en: 'Hands-on security findings and Linux audit steps quickly scatter across folders unless captured in a repeatable, browsable notebook.',
      id: 'Temuan riset keamanan dan langkah audit Linux cepat tercecer jika tidak didokumentasikan dalam buku catatan yang mudah diulang.',
    },
    architecture: {
      en: 'Built a Markdown-driven knowledge garden organized by OWASP Top 10 defenses, CSP/HTTP security headers, Linux permissions, and network troubleshooting.',
      id: 'Membangun taman pengetahuan Markdown terstruktur berdasarkan pertahanan OWASP Top 10, header keamanan CSP/HTTP, izin Linux, dan diagnosa jaringan.',
    },
    handwrittenInsight: {
      en: 'Thinking like a security auditor makes you a calmer, cleaner fullstack builder.',
      id: 'Berpikir layaknya auditor keamanan membuat kita jauh lebih tenang dan cermat saat merancang web.',
    },
    stack: ['Web Security', 'Linux', 'OWASP', 'Markdown'],
  },
  {
    id: 'secure-portfolio',
    num: 'No. 03',
    category: 'web',
    year: '2025–2026',
    tapeColor: 'cobalt',
    stampNote: 'BILINGUAL',
    badge: { en: 'Web Platform', id: 'Platform Web' },
    title: 'Secure Personal Portfolio Platform',
    url: 'https://refaldo.my.id',
    urlLabel: 'refaldo.my.id',
    summary: {
      en: 'Dynamic bilingual EN/ID personal platform with smooth theme switching, an integrated FallTheGreat AI assistant, and admin-ready data models.',
      id: 'Platform personal bilingual EN/ID dinamis dengan pergantian tema mulus, asisten AI FallTheGreat terintegrasi, dan model data siap dashboard admin.',
    },
    challenge: {
      en: 'Static portfolios age fast and rarely let visitors ask contextual questions about engineering craft or experience in real time.',
      id: 'Portofolio statis cepat usang dan jarang memberi ruang pengunjung bertanya langsung seputar proyek maupun pengalaman.',
    },
    architecture: {
      en: 'Engineered with Next.js, TypeScript, bilingual dictionaries, defensive HTTP security headers, and clean API boundaries for the integrated AI helper.',
      id: 'Dibangun dengan Next.js, TypeScript, kamus bilingual, header keamanan HTTP defensif, serta batas API bersih untuk asisten AI terintegrasi.',
    },
    handwrittenInsight: {
      en: 'Your personal website is the best sketchbook to test bold interactions safely.',
      id: 'Website personal adalah buku sketsa terbaik untuk menguji interaksi berani secara nyata.',
    },
    stack: ['Next.js', 'TypeScript', 'AI Assistant', 'CSP Headers'],
  },
  {
    id: 'chess-v20',
    num: 'No. 04',
    category: 'ai',
    year: '2026',
    tapeColor: 'vermilion',
    stampNote: 'v20.0!',
    badge: { en: 'AI / Extension', id: 'AI / Ekstensi' },
    title: 'FallTheGreat Chess Engine Extension v20',
    url: 'https://refaldo.my.id',
    urlLabel: 'Chrome Extension MV3',
    summary: {
      en: 'Real-time Chrome extension combining isolated Web Worker Stockfish search, crisp dynamic SVG tactical arrows, turn awareness, and SEE exchange heuristics.',
      id: 'Ekstensi Chrome real-time memadukan pencarian Stockfish Web Worker terisolasi, panah taktis SVG dinamis, deteksi giliran, dan heuristik pertukaran SEE.',
    },
    challenge: {
      en: 'Running deep chess search on the main browser thread freezes frames, while naive overlays drift whenever the board flips orientation.',
      id: 'Menjalankan pencarian catur mendalam di thread utama membekukan browser, sementara overlay biasa meleset saat papan dibalik.',
    },
    architecture: {
      en: 'Offloaded Stockfish UCI loops to a dedicated Web Worker paired with coordinate-mapped SVG arrows, Static Exchange Evaluation cascades, and back-rank checks.',
      id: 'Memindahkan loop UCI Stockfish ke Web Worker khusus dipadukan panah SVG presisi koordinat, kaskade Static Exchange Evaluation, dan cek baris belakang.',
    },
    handwrittenInsight: {
      en: 'Iterating to v20 proved how much 16ms timing discipline matters in live overlays.',
      id: 'Iterasi sampai v20 membuktikan betapa krusialnya disiplin waktu 16ms pada overlay langsung.',
    },
    stack: ['JavaScript', 'Web Workers', 'Stockfish', 'Dynamic SVG'],
  },
  {
    id: 'mcp-tooling',
    num: 'No. 05',
    category: 'ai',
    year: '2026',
    tapeColor: 'cobalt',
    stampNote: 'AGENT OPS',
    badge: { en: 'AI / Systems', id: 'AI / Sistem' },
    title: 'Custom MCP Agent Tooling Stack',
    url: 'https://refaldo.my.id',
    urlLabel: 'Node.js ESM · MCP',
    summary: {
      en: 'Self-engineered Node.js ESM Model Context Protocol servers and multi-provider routing pipelines powering local AI coding workflows across PC & Termux.',
      id: 'Server Model Context Protocol Node.js ESM buatan sendiri dan pipeline routing multi-provider untuk alur coding AI lokal lintas PC & Termux.',
    },
    challenge: {
      en: 'Connecting local AI assistants reliably to files, documentation, and multiple LLM providers demands strict tool contracts and safe workspace boundaries.',
      id: 'Menghubungkan asisten AI lokal secara andal ke file, dokumentasi, dan berbagai penyedia LLM membutuhkan kontrak tool ketat serta batas direktori aman.',
    },
    architecture: {
      en: 'Crafted dependency-light Node.js ESM MCP servers with deterministic JSON-RPC tool schemas, 9Router provider routing, and Cloudflare Tunnel access.',
      id: 'Merakit server MCP Node.js ESM ringan dengan skema tool JSON-RPC deterministik, routing 9Router, dan akses aman Cloudflare Tunnel.',
    },
    handwrittenInsight: {
      en: 'Small atomic tools with clear schemas always beat one giant fragile script.',
      id: 'Tool kecil yang fokus dengan skema jelas selalu mengalahkan satu skrip raksasa yang rapuh.',
    },
    stack: ['Node.js ESM', 'MCP SDK', 'Multi-Agent', 'Cloudflare'],
  },
  {
    id: 'ecom-ops-brand',
    num: 'No. 06',
    category: 'web',
    year: '2025',
    tapeColor: 'ochre',
    stampNote: 'OPS PLAYBOOK',
    badge: { en: 'Product / Ops', id: 'Produk / Ops' },
    title: 'E-Commerce Ops & Brand System',
    url: 'https://mochi-ayu-v2.vercel.app',
    urlLabel: 'Brand & Fulfillment Kit',
    summary: {
      en: 'Digital workflow and visual branding toolkit uniting hands-on warehouse logistics efficiency with approachable small-business online retail.',
      id: 'Perangkat alur kerja digital dan branding visual yang menyatukan efisiensi logistik gudang dengan tampilan ritel online UMKM yang ramah.',
    },
    challenge: {
      en: 'Growing culinary and retail brands often suffer a gap between their polished online storefront and their real-world packing & delivery speed.',
      id: 'Brand kuliner dan ritel berkembang sering mengalami jarak antara tampilan toko online dengan kecepatan pengemasan & pengiriman nyata.',
    },
    architecture: {
      en: 'Combined fulfillment checklists inspired by Lazada/Shopee hub discipline with reusable social promo layouts, order tracking cards, and storefront guides.',
      id: 'Memadukan checklist pemenuhan pesanan ala disiplin hub Lazada/Shopee dengan tata letak promo, kartu pelacakan pesanan, dan panduan storefront.',
    },
    handwrittenInsight: {
      en: 'Real UX continues until the parcel arrives warm and intact in the customer’s hands.',
      id: 'UX sejati berlanjut sampai paket tiba dengan rapi dan hangat di tangan pelanggan.',
    },
    stack: ['Product Ops', 'Brand System', 'Fulfillment UX', 'Next.js'],
  },
];

const DISCIPLINES = [
  {
    id: 'fe',
    colorVar: 'var(--vermilion)',
    level: 93,
    title: { en: 'Frontend & 3D Craft', id: 'Frontend & Karya 3D' },
    note: { en: 'Next.js, React, TypeScript, Kirigami 3D CSS & Smooth Scroll', id: 'Next.js, React, TypeScript, CSS 3D Kirigami & Scroll Halus' },
  },
  {
    id: 'be',
    colorVar: 'var(--cobalt)',
    level: 86,
    title: { en: 'Backend & Systems', id: 'Backend & Sistem' },
    note: { en: 'Node.js ESM, MCP JSON-RPC, Web Workers & Edge Deploys', id: 'Node.js ESM, MCP JSON-RPC, Web Workers & Deployment Edge' },
  },
  {
    id: 'sec',
    colorVar: 'var(--ochre)',
    level: 79,
    title: { en: 'Cybersecurity Lab', id: 'Lab Cybersecurity' },
    note: { en: 'OWASP Web Security, Linux Hardening & Defensive Audits', id: 'Keamanan Web OWASP, Hardening Linux & Audit Defensif' },
  },
  {
    id: 'ops',
    colorVar: 'var(--vermilion)',
    level: 91,
    title: { en: 'Product & Ops', id: 'Produk & Operasional' },
    note: { en: 'Mochi Ayu Brand Building, Accounting Rigor & Logistics', id: 'Membangun Mochi Ayu, Ketelitian Akuntansi & Logistik' },
  },
];

const FIELD_NOTES = [
  {
    id: 'fn-1',
    date: 'Nov 2026',
    tag: { en: 'Web Security', id: 'Keamanan Web' },
    title: {
      en: 'Why every frontend engineer benefits from a security sketchbook',
      id: 'Mengapa setiap frontend engineer butuh buku sketsa keamanan',
    },
    body: {
      en: 'Jotting down small defensive checks—validating server payloads, tightening Content Security Policies, auditing dependencies, and never trusting client-side state—transforms web security into calm everyday craftsmanship.',
      id: 'Mencatat pemeriksaan defensif kecil—memvalidasi payload di server, mengetatkan Content Security Policy, mengaudit dependensi, dan tidak memercayai state klien—mengubah keamanan web menjadi kebiasaan kerja sehari-hari.',
    },
    marginTip: { en: 'Sketch rule #1: Always validate on the server!', id: 'Aturan #1: Selalu validasi di server!' },
  },
  {
    id: 'fn-2',
    date: 'Oct 2026',
    tag: { en: 'AI Tooling', id: 'Alur AI' },
    title: {
      en: 'Building calm, reliable Node.js MCP tools for everyday coding',
      id: 'Merancang tool MCP Node.js yang tenang dan andal untuk coding harian',
    },
    body: {
      en: 'When building custom Model Context Protocol servers, restraint is everything. One clear purpose per tool, deterministic JSON outputs, and safe workspace guardrails turn local AI agents into trustworthy studio companions.',
      id: 'Saat merakit server Model Context Protocol kustom, kesederhanaan adalah segalanya. Satu tujuan jelas per tool, output JSON deterministik, dan pagar direktori aman menjadikan AI agent teman kerja yang dapat dipercaya.',
    },
    marginTip: { en: 'Focused atomic tools always win.', id: 'Tool kecil & fokus selalu menang.' },
  },
  {
    id: 'fn-3',
    date: 'Sep 2026',
    tag: { en: 'Mochi Ayu', id: 'Mochi Ayu' },
    title: {
      en: 'What crafting handmade Mochi taught me about software UX',
      id: 'Pelajaran merintis Mochi buatan tangan untuk UX perangkat lunak',
    },
    body: {
      en: 'Running a real food brand removes all illusions. Customers instantly feel care, consistency, warmth, and speed. I bring that exact same hospitality to every layout, button press, and page transition I craft.',
      id: 'Menjalankan brand kuliner nyata menghilangkan segala ilusi. Pelanggan langsung merasakan ketulusan, konsistensi, kehangatan, dan kecepatan—keramahan yang sama persis saya bawa ke setiap tata letak dan transisi web.',
    },
    marginTip: { en: 'Craft for real humans first.', id: 'Berkarya untuk manusia nyata dulu.' },
  },
];

const CREDENTIAL_POSTCARDS = [
  {
    id: 'cred-unpam',
    sealCode: 'TI',
    stamp: 'B.SC · TI',
    accentVar: 'var(--cobalt)',
    frontTitle: { en: 'Universitas Pamulang', id: 'Universitas Pamulang' },
    frontSub: { en: 'Informatics Engineering (S1)', id: 'S1 Teknik Informatika' },
    frontPeriod: { en: 'Active Undergraduate', id: 'Mahasiswa Aktif' },
    backHeading: { en: 'Academic Highlights', id: 'Sorotan Akademik' },
    backPoints: {
      en: [
        'Core focus on Software Architecture, Algorithms & Web Systems.',
        'Bridging university fundamentals with real shipped web products.',
        'Active self-directed research in Web Security & AI agent tooling.',
      ],
      id: [
        'Fokus inti pada Arsitektur Perangkat Lunak, Algoritma & Sistem Web.',
        'Menghubungkan teori perkuliahan dengan produk web yang benar-benar dirilis.',
        'Riset mandiri aktif di Keamanan Web & pembuatan tool AI agent.',
      ],
    },
  },
  {
    id: 'cred-ops',
    sealCode: 'OPS',
    stamp: 'OPS · BIZ',
    accentVar: 'var(--ochre)',
    frontTitle: { en: 'Accounting & Business Ops', id: 'Akuntansi & Operasional' },
    frontSub: { en: 'Mochi Ayu · Lazada · Shopee', id: 'Mochi Ayu · Lazada · Shopee' },
    frontPeriod: { en: 'Field Proven', id: 'Teruji di Lapangan' },
    backHeading: { en: 'Operational Rigor', id: 'Ketangguhan Operasional' },
    backPoints: {
      en: [
        'Accounting foundation trained in structured verification & clarity.',
        'Founded Mochi Ayu — managing brand, web storefront & daily ops.',
        'High-speed inbound, packing & bagging accuracy at Lazada & Shopee.',
      ],
      id: [
        'Fondasi Akuntansi terlatih dalam verifikasi terstruktur dan ketelitian.',
        'Pendiri Mochi Ayu — mengelola brand, web storefront & operasional.',
        'Akurasi tinggi pada inbound, packing & bagging di Lazada & Shopee.',
      ],
    },
  },
  {
    id: 'cred-sec',
    sealCode: 'SEC',
    stamp: 'DEV · SEC',
    accentVar: 'var(--vermilion)',
    frontTitle: { en: 'Security & Independent Dev', id: 'Keamanan & Dev Mandiri' },
    frontSub: { en: 'Fullstack · MCP · Ethical Hacking', id: 'Fullstack · MCP · Ethical Hacking' },
    frontPeriod: { en: 'Continuous Craft', id: 'Riset Berkelanjutan' },
    backHeading: { en: 'Shipped Craft', id: 'Karya Mandiri' },
    backPoints: {
      en: [
        'Built FallTheGreat Chess Engine v20 with Web Workers & Stockfish.',
        'Engineered custom Node.js ESM MCP servers for local AI agents.',
        'Consistent lab practice in OWASP Top 10, Linux & defensive headers.',
      ],
      id: [
        'Membangun FallTheGreat Chess Engine v20 dengan Web Workers & Stockfish.',
        'Merakit server MCP Node.js ESM kustom untuk AI agent lokal.',
        'Latihan lab rutin pada OWASP Top 10, Linux & header keamanan defensif.',
      ],
    },
  },
];

/* ============================================================================
   4. LIVE MARGIN DOODLE CANVAS OVERLAY (SKETCH RIGHT ON THE PORTFOLIO!)
   ============================================================================ */

function LiveDoodleOverlay({ active, inkColor, clearSignal, copy }) {
  const canvasRef = useRef(null);
  const drawingRef = useRef(false);
  const lastPosRef = useRef({ x: 0, y: 0 });

  // Keep canvas sized cleanly to viewport
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const prev = document.createElement('canvas');
      prev.width = canvas.width;
      prev.height = canvas.height;
      if (canvas.width > 0 && canvas.height > 0) {
        prev.getContext('2d')?.drawImage(canvas, 0, 0);
      }
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.scale(dpr, dpr);
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        if (prev.width > 0 && prev.height > 0) {
          ctx.drawImage(prev, 0, 0, window.innerWidth, window.innerHeight);
        }
      }
    };
    resize();
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, []);

  // Clear canvas when requested
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
  }, [clearSignal]);

  const startDraw = (e) => {
    if (!active) return;
    drawingRef.current = true;
    lastPosRef.current = { x: e.clientX, y: e.clientY };
  };

  const moveDraw = (e) => {
    if (!active || !drawingRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!ctx) return;
    ctx.strokeStyle = inkColor;
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(lastPosRef.current.x, lastPosRef.current.y);
    ctx.lineTo(e.clientX, e.clientY);
    ctx.stroke();
    lastPosRef.current = { x: e.clientX, y: e.clientY };
  };

  const endDraw = () => {
    drawingRef.current = false;
  };

  return (
    <>
      <canvas
        ref={canvasRef}
        onPointerDown={startDraw}
        onPointerMove={moveDraw}
        onPointerUp={endDraw}
        onPointerLeave={endDraw}
        className={`fixed inset-0 w-screen h-screen z-[60] ${
          active ? 'pointer-events-auto cursor-crosshair touch-none' : 'pointer-events-none'
        }`}
      />
      {active && (
        <div
          className="fixed top-20 left-1/2 -translate-x-1/2 z-[65] px-4 py-2 border-2 rounded-full font-hand text-lg font-bold shadow-[4px_4px_0_var(--shadow-hard)] text-center max-w-[92vw]"
          style={{
            backgroundColor: 'var(--sticky-bg)',
            borderColor: '#1A1817',
            color: '#1A1817',
          }}
        >
          ✎ {copy.doodleBanner}
        </div>
      )}
    </>
  );
}

/* ============================================================================
   5. MULTI-LAYER PARALLAX SKETCHBOOK DESK BACKDROP (60FPS GPU rAF)
   ============================================================================ */

function SketchbookParallaxBackdrop() {
  const gridRef = useRef(null);
  const slowRef = useRef(null);
  const midRef = useRef(null);

  useEffect(() => {
    let raf = 0;
    let targetY = window.scrollY;
    let smoothY = window.scrollY;
    let mx = 0;
    let my = 0;
    let smx = 0;
    let smy = 0;

    const onScroll = () => {
      targetY = window.scrollY;
    };
    const onMove = (e) => {
      mx = (e.clientX / window.innerWidth - 0.5) * 2;
      my = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('mousemove', onMove, { passive: true });

    const loop = () => {
      smoothY += (targetY - smoothY) * 0.075;
      smx += (mx - smx) * 0.055;
      smy += (my - smy) * 0.055;

      if (gridRef.current) {
        gridRef.current.style.transform = `translate3d(${(smx * -8).toFixed(2)}px, ${(-smoothY * 0.05).toFixed(2)}px, 0)`;
      }
      if (slowRef.current) {
        slowRef.current.style.transform = `translate3d(${(smx * 16).toFixed(2)}px, ${(-smoothY * 0.13 + smy * 12).toFixed(2)}px, 0)`;
      }
      if (midRef.current) {
        midRef.current.style.transform = `translate3d(${(smx * -24).toFixed(2)}px, ${(-smoothY * 0.24 + smy * -16).toFixed(2)}px, 0)`;
      }

      raf = requestAnimationFrame(loop);
    };

    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('mousemove', onMove);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
      {/* Hidden SVG Hand-Ink Organic Wobble Filter Definition */}
      <svg className="absolute w-0 h-0">
        <defs>
          <filter id="sketchWobble">
            <feTurbulence type="fractalNoise" baseFrequency="0.025" numOctaves="2" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.6" />
          </filter>
        </defs>
      </svg>

      {/* Layer 1: Cotton Notebook Dot-Grid */}
      <div
        ref={gridRef}
        className="absolute -inset-24 will-change-transform"
        style={{
          backgroundImage: 'radial-gradient(var(--dot-grid) 1.2px, transparent 1.2px)',
          backgroundSize: '26px 26px',
        }}
      />

      {/* Classic Double Red Editorial Margin Rule */}
      <div
        className="hidden md:block fixed inset-y-0 left-9 lg:left-14 w-[1.5px] opacity-30"
        style={{ backgroundColor: 'var(--vermilion)' }}
      />
      <div
        className="hidden md:block fixed inset-y-0 left-[41px] lg:left-[61px] w-[1px] opacity-20"
        style={{ backgroundColor: 'var(--vermilion)' }}
      />

      {/* Subtle Warm Coffee-Cup Watermark Ring */}
      <svg viewBox="0 0 220 220" className="fixed top-[12vh] right-[5vw] w-56 h-56 opacity-[0.075]" fill="none">
        <circle cx="110" cy="110" r="82" stroke="var(--ochre)" strokeWidth="7" strokeDasharray="190 14 82 18 135 9" />
        <circle cx="114" cy="108" r="85" stroke="var(--vermilion)" strokeWidth="2.2" strokeDasharray="72 30 124 22" />
      </svg>

      {/* Layer 2 (Slow Parallax): Floating Hand-Sketched Studio Tools */}
      <div ref={slowRef} className="absolute inset-0 will-change-transform opacity-25">
        {/* Drafting Compass */}
        <svg viewBox="0 0 120 120" className="absolute top-28 left-16 w-24 h-24" fill="none" stroke="var(--ink)" strokeWidth="1.7" strokeLinecap="round">
          <circle cx="60" cy="20" r="7" />
          <path d="M 55 26 L 30 102 M 65 26 L 90 102" />
          <path d="M 42 66 Q 60 76 78 66" strokeDasharray="4 4" stroke="var(--cobalt)" />
          <circle cx="60" cy="60" r="46" strokeDasharray="3 7" strokeOpacity="0.4" />
        </svg>

        {/* Fountain Pen & Ink Trail */}
        <svg viewBox="0 0 190 120" className="absolute top-[50vh] right-8 w-44 h-28" fill="none" stroke="var(--ink)" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M 10 96 C 46 92, 68 68, 98 54" strokeDasharray="5 6" stroke="var(--vermilion)" />
          <path d="M 106 42 L 172 20 L 132 76 L 122 54 Z" />
          <path d="M 172 20 L 122 54 L 118 70 L 132 58" />
        </svg>

        {/* Four-Point Hand-Drawn Starburst */}
        <svg viewBox="0 0 100 100" className="absolute top-[108vh] left-20 w-24 h-24" fill="none" stroke="var(--ochre)" strokeWidth="2.2" strokeLinecap="round">
          <path d="M 50 10 Q 53 45 88 50 Q 53 55 50 90 Q 47 55 12 50 Q 47 45 50 10 Z" />
          <path d="M 80 18 L 80 30 M 74 24 L 86 24" stroke="var(--ink)" strokeWidth="1.6" />
        </svg>
      </div>

      {/* Layer 3 (Mid Parallax): Isometric Paper Cube, Ruler & Origami Crane */}
      <div ref={midRef} className="absolute inset-0 will-change-transform opacity-22">
        <svg viewBox="0 0 120 120" className="absolute top-[86vh] right-[16vw] w-24 h-24" fill="none" stroke="var(--cobalt)" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="60,16 102,38 102,82 60,104 18,82 18,38" />
          <path d="M 18 38 L 60 60 L 102 38 M 60 60 L 60 104" />
          <path d="M 60 16 L 60 60" strokeDasharray="4 4" strokeOpacity="0.6" />
        </svg>

        <svg viewBox="0 0 150 60" className="absolute top-[152vh] left-[10vw] w-36 h-16 -rotate-6" fill="none" stroke="var(--ink)" strokeWidth="1.6">
          <rect x="6" y="10" width="138" height="36" rx="3" />
          {[22, 36, 50, 64, 78, 92, 106, 120, 132].map((x, i) => (
            <line key={x} x1={x} y1="10" x2={x} y2={i % 2 === 0 ? 26 : 20} />
          ))}
        </svg>
      </div>

      {/* Cotton Paper Fiber Grain Overlay */}
      <div
        className="absolute inset-0 opacity-[0.048]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='grain'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23grain)'/%3E%3C/svg%3E")`,
        }}
      />
    </div>
  );
}

/* ============================================================================
   6. TACTILE HAND-DRAWN PRIMITIVES (WASHI TAPE, PUSHPIN, RIBBON, REVEAL)
   ============================================================================ */

function WashiTape({ color = 'ochre', className = '' }) {
  const fillMap = {
    ochre: 'var(--tape-ochre)',
    vermilion: 'var(--tape-vermilion)',
    cobalt: 'var(--tape-cobalt)',
  };
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none h-6 w-24 backdrop-blur-[1px] ${className}`}
      style={{
        backgroundColor: fillMap[color] || fillMap.ochre,
        clipPath: 'polygon(3% 0%, 97% 2%, 100% 35%, 97% 72%, 100% 100%, 2% 98%, 0% 65%, 3% 28%)',
        boxShadow: '0 2px 6px rgba(0,0,0,0.08)',
      }}
    />
  );
}

function BrassPushPin({ color = 'var(--vermilion)', className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none w-5 h-5 rounded-full border-2 flex items-center justify-center shadow-[2px_3px_0_rgba(26,24,23,0.45)] ${className}`}
      style={{ backgroundColor: color, borderColor: '#1A1817' }}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-white/75 -translate-x-0.5 -translate-y-0.5" />
    </div>
  );
}

function WaxSealBadge({ text = '26', color = 'var(--vermilion)', className = '' }) {
  return (
    <div
      className={`relative w-11 h-11 rounded-full flex items-center justify-center font-serif italic font-bold text-xs text-[#FAF6EE] select-none shadow-[2px_3px_0_rgba(26,24,23,0.45)] ${className}`}
      style={{
        backgroundColor: color,
        border: '2px solid #1A1817',
        borderRadius: '48% 52% 46% 54% / 53% 47% 53% 47%',
      }}
    >
      <span className="w-8 h-8 rounded-full border border-dashed border-[#FAF6EE]/65 flex items-center justify-center">
        {text}
      </span>
    </div>
  );
}

function PaperReveal({ children, delay = 0, className = '' }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShown(true);
          obs.disconnect();
        }
      },
      { threshold: 0.06, rootMargin: '0px 0px -24px 0px' }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${className}`}
      style={{
        transitionDelay: `${delay}ms`,
        opacity: shown ? 1 : 0,
        transform: shown
          ? 'translate3d(0, 0, 0) rotate(0deg)'
          : 'translate3d(0, 28px, 0) rotate(-0.6deg)',
      }}
    >
      {children}
    </div>
  );
}

function SquiggleUnderline({ active = false, color = 'var(--vermilion)', className = '' }) {
  return (
    <svg
      viewBox="0 0 120 12"
      preserveAspectRatio="none"
      className={`w-full h-2.5 overflow-visible ${className}`}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M 2 7 Q 16 2, 30 7 T 58 7 T 86 7 T 118 6"
        stroke={color}
        strokeWidth="2.6"
        strokeLinecap="round"
        style={{
          strokeDasharray: 140,
          strokeDashoffset: active ? 0 : 140,
          transition: 'stroke-dashoffset 420ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      />
    </svg>
  );
}

/**
 * Scroll-Velocity Hand-Lettered Paper Tape Marquee Ribbon
 */
function HandDrawnTapeRibbon({ words }) {
  const trackRef = useRef(null);

  useEffect(() => {
    let raf = 0;
    let x = 0;
    let lastY = window.scrollY;
    let boost = 0;

    const onScroll = () => {
      const y = window.scrollY;
      boost = Math.max(-2.6, Math.min(2.6, boost + (y - lastY) * 0.013));
      lastY = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    const loop = () => {
      boost *= 0.92;
      x -= 0.038 + Math.abs(boost) * 0.095;
      if (x <= -50) x += 50;
      if (trackRef.current) {
        trackRef.current.style.transform = `translate3d(${x}%, 0, 0)`;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const repeated = [...words, ...words, ...words, ...words];

  return (
    <div
      className="relative z-20 -rotate-1 scale-[1.03] my-10 py-3 overflow-hidden border-y-2 border-dashed"
      style={{
        backgroundColor: 'var(--ochre-soft)',
        borderColor: 'var(--ink)',
      }}
    >
      <div ref={trackRef} className="flex w-max items-center will-change-transform">
        {repeated.map((word, idx) => (
          <div key={`${word}-${idx}`} className="flex items-center">
            <span className="font-hand text-2xl sm:text-[26px] font-bold tracking-wide px-5" style={{ color: 'var(--ink)' }}>
              {word}
            </span>
            <span style={{ color: 'var(--vermilion)' }} className="text-lg">
              ✦
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ============================================================================
   7. PAGE 01 UPGRADE: INTERACTIVE 3D OPENING KIRIGAMI POP-UP BOOK STAGE
   Users can open/close the book to unfold real 3D standing paper-cut diorama
   layers, tilt with pointer, or flip 180° to read Studio Margin Notes!
   ============================================================================ */

function KirigamiPopUpBook3D({ copy, soundOn }) {
  const stageRef = useRef(null);
  const [opened, setOpened] = useState(true);
  const [flipped, setFlipped] = useState(false);
  const [tilt, setTilt] = useState({ rx: 8, ry: -6, active: false });

  const onMove = (e) => {
    if (!stageRef.current) return;
    const r = stageRef.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    setTilt({
      rx: (0.5 - py) * 20 + (opened ? 8 : 0),
      ry: (px - 0.5) * 22,
      active: true,
    });
  };

  const onLeave = () => {
    setTilt({ rx: opened ? 10 : 0, ry: opened ? -5 : 0, active: false });
  };

  return (
    <div className="flex flex-col items-center">
      <div
        ref={stageRef}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        className="relative w-full max-w-[390px] h-[470px] sm:h-[495px] select-none"
        style={{ perspective: '1350px' }}
      >
        <div
          className="relative w-full h-full will-change-transform"
          style={{
            transformStyle: 'preserve-3d',
            transform: `rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${(tilt.ry + (flipped ? 180 : 0)).toFixed(2)}deg)`,
            transition: tilt.active
              ? 'transform 95ms ease-out'
              : 'transform 700ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          {/* ================= FRONT KIRIGAMI POP-UP STAGE ================= */}
          <div
            className="absolute inset-0 sketch-card p-5 sm:p-6 flex flex-col justify-between overflow-visible"
            style={{
              backfaceVisibility: 'hidden',
              backgroundColor: 'var(--card-bg)',
              transformStyle: 'preserve-3d',
            }}
          >
            {/* Washi Tape Holding Top Edge */}
            <WashiTape color="ochre" className="absolute -top-3 left-1/2 -translate-x-1/2 -rotate-2 z-30" />

            {/* Top Stage Header */}
            <div
              className="flex items-center justify-between border-b-2 border-dashed pb-2.5"
              style={{ borderColor: 'var(--border-soft)', transform: 'translateZ(18px)' }}
            >
              <span className="font-hand text-lg font-bold tracking-wide" style={{ color: 'var(--vermilion)' }}>
                {copy.hero.popupStageTag}
              </span>
              <span
                className="px-2 py-0.5 rounded-full border text-[10px] font-bold"
                style={{ borderColor: 'var(--ink)', backgroundColor: 'var(--paper-alt)' }}
              >
                {opened ? '3D OPEN' : 'FLAT'}
              </span>
            </div>

            {/* CENTER 3D POP-UP KIRIGAMI DIORAMA STAGE */}
            <div
              className="relative my-auto h-[275px] rounded-2xl border-2 border-dashed flex items-center justify-center overflow-visible"
              style={{
                borderColor: 'var(--border-soft)',
                backgroundColor: 'var(--paper-alt)',
                transformStyle: 'preserve-3d',
              }}
            >
              {/* Folded Sketchbook Center Crease */}
              <div
                className="pointer-events-none absolute inset-x-4 top-1/2 h-[2px] border-t-2 border-dashed opacity-40"
                style={{ borderColor: 'var(--ink)' }}
              />

              {/* BACKDROP POP-UP LAYER (Arch & Sun — rises 34px when opened) */}
              <div
                className="pointer-events-none absolute inset-x-8 top-4 flex justify-center transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  transformOrigin: '50% 100%',
                  transform: opened
                    ? 'translateZ(26px) rotateX(-12deg) translateY(-4px)'
                    : 'translateZ(2px) rotateX(0deg) scale(0.95)',
                }}
              >
                <svg viewBox="0 0 240 120" className="w-56 h-28 drop-shadow-[3px_5px_0_rgba(26,24,23,0.2)]" fill="none">
                  {/* Sunburst Halftone Arch */}
                  <path
                    d="M 24 114 A 96 96 0 0 1 216 114 Z"
                    fill="var(--ochre-soft)"
                    stroke="var(--ink)"
                    strokeWidth="2.4"
                  />
                  <path d="M 52 114 A 68 68 0 0 1 188 114" stroke="var(--cobalt)" strokeWidth="1.8" strokeDasharray="5 5" />
                  {/* Drawn Clouds */}
                  <path
                    d="M 30 56 Q 38 42 54 46 Q 64 34 80 46 Q 92 46 92 58 Z"
                    fill="var(--card-bg)"
                    stroke="var(--ink)"
                    strokeWidth="2"
                  />
                  <path
                    d="M 162 42 Q 170 30 184 34 Q 194 26 206 36 Q 214 38 214 46 Z"
                    fill="var(--card-bg)"
                    stroke="var(--ink)"
                    strokeWidth="2"
                  />
                </svg>
              </div>

              {/* MID POP-UP LAYER: Folded Paper Workstation + Mochi Cutout (rises 54px!) */}
              <div
                className="pointer-events-none relative z-20 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  transformOrigin: '50% 85%',
                  transform: opened
                    ? 'translateZ(56px) rotateX(-10deg) translateY(8px)'
                    : 'translateZ(8px) rotateX(0deg)',
                }}
              >
                <svg viewBox="0 0 250 180" className="w-60 h-44 drop-shadow-[5px_8px_0_rgba(26,24,23,0.25)]" fill="none">
                  {/* Paper-cut Laptop Stand */}
                  <rect x="44" y="34" width="144" height="94" rx="10" fill="var(--card-bg)" stroke="var(--ink)" strokeWidth="2.8" />
                  <rect x="54" y="44" width="124" height="74" rx="6" fill="var(--cobalt-soft)" stroke="var(--ink)" strokeWidth="2" />
                  {/* Sketchy Code & Sparkles on Screen */}
                  <text x="66" y="70" fontFamily="Caveat, cursive" fontSize="20" fontWeight="700" fill="var(--ink)">
                    &lt;Refaldo /&gt;
                  </text>
                  <path d="M 66 84 H 146" stroke="var(--vermilion)" strokeWidth="3.5" strokeLinecap="round" />
                  <path d="M 66 96 H 122" stroke="var(--cobalt)" strokeWidth="3" strokeLinecap="round" />
                  <path d="M 66 106 H 104" stroke="var(--ink)" strokeWidth="2.2" strokeLinecap="round" strokeOpacity="0.45" />
                  {/* Keyboard Deck Base */}
                  <polygon points="32,128 200,128 216,154 16,154" fill="var(--paper-alt)" stroke="var(--ink)" strokeWidth="2.8" strokeLinejoin="round" />
                  <line x1="88" y1="142" x2="144" y2="142" stroke="var(--ink)" strokeWidth="2.5" strokeLinecap="round" />

                  {/* Cute Paper-Cut Mochi Ayu Mascot Sitting on Right Corner */}
                  <g transform="translate(164, 92)">
                    <path
                      d="M 6 38 C 6 14, 22 4, 38 4 C 54 4, 70 14, 70 38 C 70 50, 56 54, 38 54 C 20 54, 6 50, 6 38 Z"
                      fill="#F7C7C0"
                      stroke="#1A1817"
                      strokeWidth="2.5"
                    />
                    <circle cx="28" cy="28" r="3" fill="#1A1817" />
                    <circle cx="48" cy="28" r="3" fill="#1A1817" />
                    <path d="M 34 34 Q 38 39 42 34" stroke="#1A1817" strokeWidth="2" strokeLinecap="round" />
                    <ellipse cx="20" cy="34" rx="5" ry="2.8" fill="#D94A2B" fillOpacity="0.42" />
                    <ellipse cx="56" cy="34" rx="5" ry="2.8" fill="#D94A2B" fillOpacity="0.42" />
                  </g>
                </svg>
              </div>

              {/* FOREGROUND POP-UP LAYER: Floating Fountain Pen Nib + Sticky Note (rises 82px!) */}
              <div
                className="pointer-events-none absolute -top-4 -right-3 sm:-right-6 z-30 transition-all duration-700"
                style={{
                  transform: opened
                    ? 'translateZ(84px) rotate(7deg)'
                    : 'translateZ(18px) rotate(2deg)',
                }}
              >
                <div
                  className="px-3.5 py-2 border-2 shadow-[4px_5px_0_var(--shadow-hard)]"
                  style={{
                    backgroundColor: 'var(--sticky-bg)',
                    borderColor: '#1A1817',
                    color: '#1A1817',
                  }}
                >
                  <p className="font-hand text-lg font-bold leading-tight">
                    3D Kirigami
                    <br />
                    Studio ✦
                  </p>
                </div>
              </div>

              {/* Bottom-Left Floating Security Shield Sticker */}
              <div
                className="pointer-events-none absolute -bottom-3 -left-3 z-30 transition-all duration-700"
                style={{
                  transform: opened
                    ? 'translateZ(72px) rotate(-6deg)'
                    : 'translateZ(14px) rotate(-2deg)',
                }}
              >
                <div
                  className="px-3 py-1 rounded-full border-2 font-hand text-base font-bold shadow-[3px_3px_0_var(--shadow-hard)]"
                  style={{
                    backgroundColor: 'var(--cobalt)',
                    borderColor: '#1A1817',
                    color: '#FAF6EE',
                  }}
                >
                  Fullstack + Cybersec
                </div>
              </div>
            </div>

            {/* Interactive Controls Row: Open/Close Pop-Up + Flip 180° */}
            <div
              className="pt-3 border-t-2 border-dashed flex items-center justify-between gap-2"
              style={{ borderColor: 'var(--border-soft)', transform: 'translateZ(28px)' }}
            >
              <button
                type="button"
                onClick={() => {
                  playStudioSound(soundOn, 'page');
                  setOpened((o) => !o);
                }}
                className="sketch-btn px-3.5 py-2 text-xs font-bold"
                style={{
                  backgroundColor: opened ? 'var(--paper-alt)' : 'var(--vermilion)',
                  color: opened ? 'var(--ink)' : '#FAF6EE',
                }}
              >
                {opened ? copy.hero.popupCloseBtn : copy.hero.popupOpenBtn}
              </button>

              <button
                type="button"
                onClick={() => {
                  playStudioSound(soundOn, 'page');
                  setFlipped(true);
                }}
                className="sketch-btn px-3.5 py-2 text-xs font-bold"
                style={{ backgroundColor: 'var(--vermilion)', color: '#FAF6EE' }}
              >
                {copy.hero.popupFlipBtn}
              </button>
            </div>
          </div>

          {/* ================= BACK PAGE: HANDWRITTEN STUDIO NOTES (180°) ================= */}
          <div
            className="absolute inset-0 sketch-card p-6 flex flex-col justify-between"
            style={{
              backfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)',
              backgroundColor: 'var(--card-bg)',
            }}
          >
            <div
              className="pointer-events-none absolute inset-4 rounded-xl opacity-30"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(to bottom, transparent 0px, transparent 27px, var(--border-soft) 27px, var(--border-soft) 28px)',
              }}
            />

            <div className="relative z-10 flex items-center justify-between border-b-2 pb-2.5" style={{ borderColor: 'var(--ink)' }}>
              <h3 className="font-serif italic text-2xl font-bold">{copy.hero.popupBackTitle}</h3>
              <WaxSealBadge text="26" />
            </div>

            <div className="relative z-10 space-y-2.5 my-auto py-2">
              {copy.hero.popupNotes.map((n) => (
                <div
                  key={n.k}
                  className="p-2.5 rounded-lg border border-dashed"
                  style={{ backgroundColor: 'var(--paper-alt)', borderColor: 'var(--border-soft)' }}
                >
                  <div className="font-hand text-base font-bold leading-none" style={{ color: 'var(--vermilion)' }}>
                    {n.k}:
                  </div>
                  <div className="text-xs sm:text-sm font-medium mt-1 leading-snug">{n.v}</div>
                </div>
              ))}
            </div>

            <div className="relative z-10 pt-3 border-t-2 border-dashed flex items-center justify-between" style={{ borderColor: 'var(--border-soft)' }}>
              <span className="font-hand text-base font-bold" style={{ color: 'var(--cobalt)' }}>
                Cibinong, Bogor · ID
              </span>
              <button
                type="button"
                onClick={() => {
                  playStudioSound(soundOn, 'page');
                  setFlipped(false);
                }}
                className="sketch-btn px-3.5 py-1.5 text-xs font-bold"
                style={{ backgroundColor: 'var(--ink)', color: 'var(--bg)' }}
              >
                {copy.hero.popupFrontBtn}
              </button>
            </div>
          </div>
        </div>
      </div>

      <p className="mt-4 font-hand text-base sm:text-lg text-center max-w-sm" style={{ color: 'var(--graphite)' }}>
        {copy.hero.popupHint}
      </p>
    </div>
  );
}

/* ============================================================================
   8. PAGE 02 UPGRADE: 3D POLAROID WITH LIVE WATERCOLOR WASH BRUSH SLIDER (0-100%)
   ============================================================================ */

function HandDrawnPortraitWatercolorSVG({ washAmount = 85 }) {
  const ratio = Math.max(0, Math.min(1, washAmount / 100));

  return (
    <svg
      viewBox="0 0 360 390"
      className="w-full h-full object-cover"
      role="img"
      aria-label="Hand-drawn editorial portrait of Muhamad Refaldo with adjustable watercolor wash"
    >
      <defs>
        <pattern id="v2Hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(38)">
          <line x1="0" y1="0" x2="0" y2="7" stroke="#1A1817" strokeWidth="1" strokeOpacity="0.22" />
        </pattern>
        <radialGradient id="v2PaperWash" cx="50%" cy="38%" r="65%">
          <stop offset="0%" stopColor="#F9E3BE" />
          <stop offset="65%" stopColor="#F1CEB4" />
          <stop offset="100%" stopColor="#E4C1A8" />
        </radialGradient>
      </defs>

      {/* Base 2B Graphite Paper Layer */}
      <rect width="360" height="390" fill="#EFECE4" />

      {/* Adjustable Watercolor Paper Warmth */}
      <rect width="360" height="390" fill="url(#v2PaperWash)" opacity={ratio} />

      {/* Organic Watercolor Wash Blobs */}
      <g opacity={ratio}>
        <circle cx="185" cy="146" r="104" fill="#F2B705" fillOpacity="0.3" />
        <ellipse cx="112" cy="118" rx="70" ry="52" fill="#D94A2B" fillOpacity="0.24" />
        <ellipse cx="268" cy="236" rx="78" ry="62" fill="#2457A7" fillOpacity="0.22" />
      </g>

      {/* 2B Pencil Construction Guide Lines (Fade gently as watercolor increases) */}
      <g fill="none" stroke="#665F58" strokeWidth="1" strokeDasharray="5 5" opacity={0.72 - ratio * 0.48}>
        <circle cx="180" cy="148" r="78" />
        <line x1="180" y1="52" x2="180" y2="274" />
        <line x1="86" y1="154" x2="274" y2="154" />
      </g>

      {/* Jacket Base (Graphite) + Watercolor Cobalt Layer */}
      <path d="M 38 390 C 52 298, 86 266, 134 256 L 226 256 C 274 266, 308 298, 322 390 Z" fill="#DDD7CA" />
      <path
        d="M 38 390 C 52 298, 86 266, 134 256 L 226 256 C 274 266, 308 298, 322 390 Z"
        fill="#2457A7"
        opacity={ratio}
      />
      <path
        d="M 38 390 C 52 298, 86 266, 134 256 L 226 256 C 274 266, 308 298, 322 390 Z"
        fill="none"
        stroke="#1A1817"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M 226 256 C 274 266, 308 298, 322 390 L 210 390 L 204 266 Z" fill="url(#v2Hatch)" />

      {/* Inner Terracotta Collar */}
      <path d="M 140 256 L 180 306 L 220 256 Z" fill="#FAF6EE" />
      <path d="M 140 256 L 180 306 L 220 256 Z" fill="#D94A2B" opacity={ratio} />
      <path d="M 140 256 L 180 306 L 220 256 Z" fill="none" stroke="#1A1817" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M 122 260 L 154 328 M 238 260 L 206 328" stroke="#1A1817" strokeWidth="2.2" strokeLinecap="round" />

      {/* Neck */}
      <path d="M 157 216 L 203 216 L 206 262 C 190 274, 170 274, 154 262 Z" fill="#F3EFE6" />
      <path d="M 157 216 L 203 216 L 206 262 C 190 274, 170 274, 154 262 Z" fill="#D8A37E" opacity={ratio} />
      <path d="M 157 216 L 203 216 L 206 262 C 190 274, 170 274, 154 262 Z" fill="none" stroke="#1A1817" strokeWidth="2.5" />
      <path d="M 158 222 C 172 242, 188 242, 202 222 L 202 238 C 188 250, 172 250, 158 238 Z" fill="url(#v2Hatch)" />

      {/* Ears */}
      <path d="M 122 152 C 110 152, 110 182, 125 186" fill="#FAF6EE" stroke="#1A1817" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M 122 152 C 110 152, 110 182, 125 186" fill="#DFAD8A" opacity={ratio} />
      <path d="M 238 152 C 250 152, 250 182, 235 186" fill="#FAF6EE" stroke="#1A1817" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M 238 152 C 250 152, 250 182, 235 186" fill="#CE9874" opacity={ratio} />

      {/* Head Silhouette */}
      <path
        d="M 124 142 C 122 92, 148 76, 180 76 C 212 76, 238 92, 236 142 C 235 188, 218 218, 193 232 C 184 236, 176 236, 167 232 C 142 218, 125 188, 124 142 Z"
        fill="#FAF6EE"
      />
      <path
        d="M 124 142 C 122 92, 148 76, 180 76 C 212 76, 238 92, 236 142 C 235 188, 218 218, 193 232 C 184 236, 176 236, 167 232 C 142 218, 125 188, 124 142 Z"
        fill="#E9BC9B"
        opacity={ratio}
      />
      <path
        d="M 124 142 C 122 92, 148 76, 180 76 C 212 76, 238 92, 236 142 C 235 188, 218 218, 193 232 C 184 236, 176 236, 167 232 C 142 218, 125 188, 124 142 Z"
        fill="none"
        stroke="#1A1817"
        strokeWidth="2.8"
      />

      {/* Warm Cheek Wash */}
      <g opacity={ratio * 0.34}>
        <ellipse cx="144" cy="176" rx="14" ry="8" fill="#D94A2B" />
        <ellipse cx="216" cy="176" rx="14" ry="8" fill="#D94A2B" />
      </g>
      <path d="M 208 122 C 222 162, 218 202, 192 230 C 218 218, 234 188, 235 142 Z" fill="url(#v2Hatch)" />

      {/* Hand-Inked Expressive Hair */}
      <path
        d="M 116 154 C 108 110, 126 72, 166 64 C 204 56, 240 74, 246 114 C 250 136, 244 158, 236 164 C 234 136, 224 114, 206 106 C 190 120, 166 116, 146 104 C 136 118, 128 134, 124 162 Z"
        fill="#2B2725"
        stroke="#1A1817"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <path d="M 140 94 Q 162 110 184 100 M 182 82 Q 212 92 230 112" fill="none" stroke="#FAF6EE" strokeWidth="1.8" strokeOpacity="0.45" strokeLinecap="round" />

      {/* Eyebrows, Glasses, Eyes, Smile */}
      <path d="M 138 144 Q 154 137 168 143" fill="none" stroke="#1A1817" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M 192 143 Q 206 137 222 144" fill="none" stroke="#1A1817" strokeWidth="3.2" strokeLinecap="round" />
      <g stroke="#1A1817" strokeWidth="2.5" fill="rgba(250,246,238,0.22)">
        <rect x="134" y="150" width="38" height="22" rx="5" />
        <rect x="188" y="150" width="38" height="22" rx="5" />
        <line x1="172" y1="160" x2="188" y2="160" />
      </g>
      <circle cx="153" cy="161" r="3.4" fill="#1A1817" />
      <circle cx="154.2" cy="159.6" r="1.1" fill="#FAF6EE" />
      <circle cx="207" cy="161" r="3.4" fill="#1A1817" />
      <circle cx="208.2" cy="159.6" r="1.1" fill="#FAF6EE" />
      <path d="M 180 162 L 176 184 L 185 186" fill="none" stroke="#1A1817" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 164 203 Q 180 214 198 202" fill="none" stroke="#1A1817" strokeWidth="2.5" strokeLinecap="round" />

      <text x="16" y="376" fontFamily="Caveat, cursive" fontSize="16" fontWeight="700" fill="#1A1817" fillOpacity="0.68">
        {washAmount < 25 ? '2B graphite draft' : washAmount > 75 ? 'ink & full watercolor' : `watercolor wash ${washAmount}%`}
      </text>
    </svg>
  );
}

function PolaroidWatercolorCard3D({ copy }) {
  const ref = useRef(null);
  const [wash, setWash] = useState(85);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, active: false });

  const onMove = (e) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    setTilt({
      rx: (0.5 - (e.clientY - r.top) / r.height) * 16,
      ry: ((e.clientX - r.left) / r.width - 0.5) * 16,
      active: true,
    });
  };

  return (
    <div className="flex flex-col items-center">
      <div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={() => setTilt({ rx: 0, ry: 0, active: false })}
        className="relative w-full max-w-[375px] select-none"
        style={{ perspective: '1300px' }}
      >
        <div
          className="relative rounded-md border-[2.5px] p-3.5 pb-5 will-change-transform"
          style={{
            transformStyle: 'preserve-3d',
            backgroundColor: 'var(--polaroid-bg)',
            borderColor: 'var(--ink)',
            boxShadow: tilt.active ? '11px 15px 0 var(--shadow-hard)' : '6px 8px 0 var(--shadow-hard)',
            transform: `rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg) rotateZ(${
              tilt.active ? '0deg' : '-1.4deg'
            })`,
            transition: tilt.active
              ? 'transform 95ms ease-out, box-shadow 250ms ease'
              : 'transform 560ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 250ms ease',
          }}
        >
          {/* Top Diagonal Washi Tape + Brass PushPin */}
          <WashiTape color="vermilion" className="absolute -top-3 -left-4 -rotate-12 w-24 z-30" />
          <WashiTape color="ochre" className="absolute -top-3 -right-3 rotate-12 w-20 z-30" />
          <BrassPushPin color="var(--cobalt)" className="absolute -top-2.5 left-1/2 -translate-x-1/2 z-40" />

          {/* Portrait Artwork */}
          <div
            className="relative aspect-[12/13] border-2 overflow-hidden"
            style={{ borderColor: '#1A1817', transform: 'translateZ(18px)' }}
          >
            <HandDrawnPortraitWatercolorSVG washAmount={wash} />
          </div>

          {/* Caption + Live Watercolor Brush Slider */}
          <div className="mt-4 space-y-2.5" style={{ transform: 'translateZ(26px)' }}>
            <div className="flex items-center justify-between">
              <span className="font-hand text-xl font-bold text-[#1A1817]">
                {copy.story.polaroidCaption}
              </span>
              <span className="font-hand text-base font-bold text-[#D94A2B]">{wash}%</span>
            </div>

            <div className="p-2.5 rounded-lg border-2 border-[#1A1817] bg-[#FAF6EE]">
              <div className="flex items-center justify-between font-hand text-sm font-bold text-[#1A1817] mb-1">
                <span>✎ {copy.story.washDraft}</span>
                <span className="text-[#D94A2B]">✦ {copy.story.washFull}</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={wash}
                onChange={(e) => setWash(Number(e.target.value))}
                aria-label={copy.story.washLabel}
                className="w-full accent-[#D94A2B] cursor-pointer"
              />
            </div>
          </div>

          {/* 3 Elevated 3D Margin Callout Stickers */}
          <div
            className="pointer-events-none absolute top-10 -left-3 sm:-left-7 z-40 transition-all duration-400"
            style={{
              transform: `translateZ(${tilt.active ? 68 : 18}px) rotate(-5deg)`,
              opacity: tilt.active ? 1 : 0.88,
            }}
          >
            <div className="px-3 py-1 border-2 border-[#1A1817] bg-[#F2B705] text-[#1A1817] shadow-[3px_3px_0_#1A1817] font-hand text-base font-bold">
              {copy.story.calloutRole}
            </div>
          </div>

          <div
            className="pointer-events-none absolute top-32 -right-3 sm:-right-7 z-40 transition-all duration-400"
            style={{
              transform: `translateZ(${tilt.active ? 76 : 16}px) rotate(4deg)`,
              opacity: tilt.active ? 1 : 0.84,
            }}
          >
            <div className="px-3 py-1 border-2 border-[#1A1817] bg-[#FAF6EE] text-[#2457A7] shadow-[3px_3px_0_#1A1817] font-hand text-base font-bold">
              {copy.story.calloutEdu}
            </div>
          </div>

          <div
            className="pointer-events-none absolute bottom-32 -left-2 sm:-left-6 z-40 transition-all duration-400"
            style={{
              transform: `translateZ(${tilt.active ? 62 : 16}px) rotate(-3deg)`,
              opacity: tilt.active ? 1 : 0.84,
            }}
          >
            <div className="px-3 py-1 border-2 border-[#1A1817] bg-[#D94A2B] text-[#FAF6EE] shadow-[3px_3px_0_#1A1817] font-hand text-base font-bold">
              {copy.story.calloutBiz}
            </div>
          </div>
        </div>
      </div>

      <p className="mt-4 font-hand text-lg text-center" style={{ color: 'var(--vermilion)' }}>
        ↑ {copy.story.polaroidHint}
      </p>
    </div>
  );
}

/* ============================================================================
   9. HAND-DRAWN WATERCOLOR SVG SKETCHES FOR ALL 6 PROJECTS
   ============================================================================ */

function ProjectSketchArtwork({ id }) {
  switch (id) {
    case 'mochi-ayu':
      return (
        <svg viewBox="0 0 380 215" className="w-full h-full object-cover">
          <rect width="380" height="215" fill="#FAF6EE" />
          <circle cx="195" cy="108" r="74" fill="#F2B705" fillOpacity="0.28" />
          <ellipse cx="195" cy="160" rx="70" ry="11" fill="#1A1817" fillOpacity="0.12" />
          <path d="M 84 142 C 84 112, 102 100, 122 100 C 142 100, 160 112, 160 142 C 160 154, 144 158, 122 158 C 100 158, 84 154, 84 142 Z" fill="#C7DDA8" stroke="#1A1817" strokeWidth="2.5" />
          <circle cx="112" cy="130" r="2.8" fill="#1A1817" />
          <circle cx="132" cy="130" r="2.8" fill="#1A1817" />
          <path d="M 118 136 Q 122 140 126 136" fill="none" stroke="#1A1817" strokeWidth="2" strokeLinecap="round" />
          <path d="M 146 132 C 146 86, 170 68, 200 68 C 230 68, 254 86, 254 132 C 254 156, 232 162, 200 162 C 168 162, 146 156, 146 132 Z" fill="#F7C7C0" stroke="#1A1817" strokeWidth="2.8" />
          <circle cx="184" cy="118" r="4" fill="#1A1817" />
          <circle cx="216" cy="118" r="4" fill="#1A1817" />
          <path d="M 194 126 Q 200 133 206 126" fill="none" stroke="#1A1817" strokeWidth="2.4" strokeLinecap="round" />
          <ellipse cx="171" cy="126" rx="7" ry="4" fill="#D94A2B" fillOpacity="0.4" />
          <ellipse cx="229" cy="126" rx="7" ry="4" fill="#D94A2B" fillOpacity="0.4" />
          <text x="18" y="32" fontFamily="Caveat, cursive" fontSize="21" fontWeight="700" fill="#D94A2B">Mochi Ayu Storefront ✦</text>
          <path d="M 272 72 Q 294 64 316 86" fill="none" stroke="#2457A7" strokeWidth="2" strokeDasharray="4 4" />
          <text x="274" y="106" fontFamily="Caveat, cursive" fontSize="16" fontWeight="700" fill="#2457A7">soft &amp; fast!</text>
        </svg>
      );

    case 'cybersec-lab':
      return (
        <svg viewBox="0 0 380 215" className="w-full h-full object-cover">
          <rect width="380" height="215" fill="#FAF6EE" />
          <g stroke="#1A1817" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d="M 190 34 L 244 54 V 104 C 244 140, 218 166, 190 178 C 162 166, 136 140, 136 104 V 54 Z" fill="#D8E5F8" />
            <rect x="172" y="96" width="36" height="30" rx="5" fill="#F2B705" />
            <path d="M 179 96 V 84 A 11 11 0 0 1 201 84 V 96" />
            <circle cx="190" cy="111" r="3" fill="#1A1817" />
          </g>
          <path d="M 62 74 Q 98 68 128 84" fill="none" stroke="#D94A2B" strokeWidth="2" strokeDasharray="4 4" />
          <text x="20" y="64" fontFamily="Caveat, cursive" fontSize="18" fontWeight="700" fill="#D94A2B">OWASP Notes</text>
          <path d="M 314 136 Q 282 140 250 122" fill="none" stroke="#2457A7" strokeWidth="2" strokeDasharray="4 4" />
          <text x="266" y="156" fontFamily="Caveat, cursive" fontSize="18" fontWeight="700" fill="#2457A7">Linux Defense</text>
        </svg>
      );

    case 'secure-portfolio':
      return (
        <svg viewBox="0 0 380 215" className="w-full h-full object-cover">
          <rect width="380" height="215" fill="#FAF6EE" />
          <rect x="34" y="26" width="222" height="162" rx="8" fill="#FFFFFF" stroke="#1A1817" strokeWidth="2.5" />
          <line x1="34" y1="54" x2="256" y2="54" stroke="#1A1817" strokeWidth="2" />
          <circle cx="50" cy="40" r="4" fill="#D94A2B" />
          <circle cx="64" cy="40" r="4" fill="#F2B705" />
          <circle cx="78" cy="40" r="4" fill="#2457A7" />
          <text x="50" y="92" fontFamily="Fraunces, serif" fontWeight="700" fontSize="22" fill="#1A1817">Refaldo.</text>
          <path d="M 50 100 Q 92 94 134 101" fill="none" stroke="#F2B705" strokeWidth="5" strokeLinecap="round" />
          <rect x="50" y="116" width="150" height="8" rx="4" fill="#E6E1D5" />
          <rect x="50" y="132" width="112" height="8" rx="4" fill="#E6E1D5" />
          <path d="M 224 72 H 348 V 148 H 264 L 240 166 V 148 H 224 Z" fill="#FDECC8" stroke="#1A1817" strokeWidth="2.4" strokeLinejoin="round" />
          <text x="238" y="102" fontFamily="Caveat, cursive" fontSize="18" fontWeight="700" fill="#1A1817">EN / ID +</text>
          <text x="238" y="124" fontFamily="Caveat, cursive" fontSize="18" fontWeight="700" fill="#D94A2B">AI Helper ✦</text>
        </svg>
      );

    case 'chess-v20':
      return (
        <svg viewBox="0 0 380 215" className="w-full h-full object-cover">
          <rect width="380" height="215" fill="#FAF6EE" />
          <g transform="translate(88, 22)" stroke="#1A1817" strokeWidth="2.2">
            <rect width="170" height="170" rx="4" fill="#FFFFFF" />
            <rect x="2" y="2" width="41.5" height="41.5" fill="#E6E1D5" />
            <rect x="85" y="2" width="41.5" height="41.5" fill="#E6E1D5" />
            <rect x="43.5" y="43.5" width="41.5" height="41.5" fill="#E6E1D5" />
            <rect x="126.5" y="43.5" width="41.5" height="41.5" fill="#E6E1D5" />
            <rect x="2" y="85" width="41.5" height="41.5" fill="#E6E1D5" />
            <rect x="85" y="85" width="41.5" height="41.5" fill="#F2B705" fillOpacity="0.45" />
            <rect x="43.5" y="126.5" width="41.5" height="41.5" fill="#E6E1D5" />
            <rect x="126.5" y="126.5" width="41.5" height="41.5" fill="#E6E1D5" />
            <path d="M 24 146 Q 62 124 102 106" fill="none" stroke="#D94A2B" strokeWidth="4.5" strokeLinecap="round" />
            <polygon points="108,103 95,101 101,113" fill="#D94A2B" stroke="none" />
            <circle cx="24" cy="146" r="11" fill="#2457A7" />
            <text x="17" y="152" fontSize="15" fill="#FAF6EE" stroke="none">♞</text>
          </g>
          <text x="274" y="64" fontFamily="Caveat, cursive" fontSize="22" fontWeight="700" fill="#D94A2B">+4.8!</text>
          <text x="274" y="90" fontFamily="Caveat, cursive" fontSize="16" fontWeight="700" fill="#1A1817">Stockfish</text>
          <text x="274" y="110" fontFamily="Caveat, cursive" fontSize="16" fontWeight="700" fill="#2457A7">Worker v20</text>
        </svg>
      );

    case 'mcp-tooling':
      return (
        <svg viewBox="0 0 380 215" className="w-full h-full object-cover">
          <rect width="380" height="215" fill="#FAF6EE" />
          <g stroke="#1A1817" strokeWidth="2.2" strokeLinecap="round" fill="none">
            <path d="M 190 108 Q 140 82 96 64" strokeDasharray="5 5" stroke="#2457A7" />
            <path d="M 190 108 Q 240 80 286 64" strokeDasharray="5 5" stroke="#D94A2B" />
            <path d="M 190 108 Q 138 138 96 154" strokeDasharray="5 5" stroke="#D94A2B" />
            <path d="M 190 108 Q 242 138 286 154" strokeDasharray="5 5" stroke="#2457A7" />
          </g>
          <circle cx="190" cy="108" r="34" fill="#F2B705" stroke="#1A1817" strokeWidth="2.6" />
          <text x="167" y="115" fontFamily="Fraunces, serif" fontWeight="700" fontSize="18" fill="#1A1817">MCP</text>
          {[
            { x: 36, y: 42, txt: 'Node ESM', bg: '#FFFFFF' },
            { x: 244, y: 42, txt: 'Agents', bg: '#F7C7C0' },
            { x: 36, y: 136, txt: 'Tools', bg: '#D8E5F8' },
            { x: 244, y: 136, txt: 'Router', bg: '#FFFFFF' },
          ].map((n) => (
            <g key={n.txt}>
              <rect x={n.x} y={n.y} width="96" height="36" rx="18" fill={n.bg} stroke="#1A1817" strokeWidth="2.2" />
              <text x={n.x + 18} y={n.y + 24} fontFamily="Caveat, cursive" fontSize="19" fontWeight="700" fill="#1A1817">{n.txt}</text>
            </g>
          ))}
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 380 215" className="w-full h-full object-cover">
          <rect width="380" height="215" fill="#FAF6EE" />
          <g transform="translate(56, 52)" stroke="#1A1817" strokeWidth="2.5" strokeLinejoin="round">
            <polygon points="58,10 116,34 58,58 0,34" fill="#F2B705" fillOpacity="0.6" />
            <polygon points="0,34 58,58 58,116 0,92" fill="#E8C99B" />
            <polygon points="116,34 58,58 58,116 116,92" fill="#D5AE7A" />
            <path d="M 28 22 L 86 46" stroke="#D94A2B" strokeWidth="3.5" />
          </g>
          <rect x="206" y="34" width="128" height="148" rx="8" fill="#FFFFFF" stroke="#1A1817" strokeWidth="2.5" />
          <rect x="246" y="24" width="48" height="18" rx="4" fill="#2457A7" stroke="#1A1817" strokeWidth="2.2" />
          <g fontFamily="Caveat, cursive" fontSize="18" fontWeight="700" fill="#1A1817">
            <text x="222" y="76">✓ Brand Kit</text>
            <text x="222" y="106">✓ Fast Pack</text>
            <text x="222" y="136">✓ Happy Box</text>
          </g>
          <path d="M 222 158 L 312 158" stroke="#D94A2B" strokeWidth="2.2" strokeDasharray="4 4" />
        </svg>
      );
  }
}

/* ============================================================================
   10. PAGE 03: 3D PINBOARD PROJECT SHEET & 3D SWIPEABLE POP-UP DECK
   ============================================================================ */

function PinboardProjectCard3D({ project, lang, copy, onOpen, soundOn }) {
  const ref = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, active: false });

  const onMove = (e) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    setTilt({
      rx: (0.5 - (e.clientY - r.top) / r.height) * 13,
      ry: ((e.clientX - r.left) / r.width - 0.5) * 13,
      active: true,
    });
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0, active: false })}
      onClick={() => {
        playStudioSound(soundOn, 'page');
        onOpen(project);
      }}
      className="h-full cursor-pointer select-none"
      style={{ perspective: '1250px' }}
    >
      <article
        className="relative h-full sketch-card p-5 flex flex-col justify-between will-change-transform group"
        style={{
          transformStyle: 'preserve-3d',
          backgroundColor: 'var(--card-bg)',
          transform: `rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg) translate3d(0, ${
            tilt.active ? '-7px' : '0px'
          }, 0)`,
          boxShadow: tilt.active
            ? '11px 15px 0 var(--shadow-hard)'
            : '5px 6px 0 var(--shadow-hard)',
          transition: tilt.active
            ? 'transform 95ms ease-out, box-shadow 220ms ease'
            : 'transform 520ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 220ms ease',
        }}
      >
        {/* Washi Tape + Brass PushPin */}
        <WashiTape color={project.tapeColor} className="absolute -top-3 left-1/2 -translate-x-1/2 -rotate-2 z-20" />
        <BrassPushPin className="absolute -top-2.5 right-5 z-30" />

        {/* Red-Pencil Corner Stamp (Lifts in 3D on hover!) */}
        <div
          className="pointer-events-none absolute top-11 -right-2.5 z-30 px-2.5 py-0.5 border-2 rounded-md font-hand text-sm font-bold shadow-[2px_2px_0_var(--shadow-hard)] transition-transform duration-300"
          style={{
            backgroundColor: 'var(--sticky-bg)',
            borderColor: '#1A1817',
            color: '#D94A2B',
            transform: `translateZ(${tilt.active ? 54 : 20}px) rotate(${tilt.active ? 7 : 3}deg)`,
          }}
        >
          {project.stampNote}
        </div>

        <div style={{ transformStyle: 'preserve-3d' }}>
          <div className="flex items-center justify-between mb-3" style={{ transform: 'translateZ(18px)' }}>
            <span className="font-hand text-lg font-bold" style={{ color: 'var(--vermilion)' }}>
              {project.num} · {project.year}
            </span>
            <span
              className="px-2.5 py-0.5 rounded-full border text-[11px] font-bold"
              style={{ backgroundColor: 'var(--paper-alt)', borderColor: 'var(--ink)' }}
            >
              {project.badge[lang]}
            </span>
          </div>

          <div
            className="aspect-[16/10] rounded-lg border-2 overflow-hidden mb-4"
            style={{ borderColor: 'var(--ink)', transform: 'translateZ(30px)' }}
          >
            <ProjectSketchArtwork id={project.id} />
          </div>

          <div style={{ transform: 'translateZ(24px)' }}>
            <h3 className="font-serif text-xl sm:text-[22px] font-bold leading-snug group-hover:text-[var(--vermilion)] transition-colors">
              {project.title}
            </h3>
            <p className="text-xs sm:text-sm mt-2 leading-relaxed line-clamp-3" style={{ color: 'var(--graphite)' }}>
              {project.summary[lang]}
            </p>
          </div>
        </div>

        <div
          className="mt-5 pt-4 border-t-2 border-dashed space-y-3"
          style={{ borderColor: 'var(--border-soft)', transform: 'translateZ(34px)' }}
        >
          <div className="flex flex-wrap gap-1.5">
            {project.stack.map((tech, i) => (
              <span
                key={tech}
                className="px-2.5 py-0.5 rounded-md border text-[11px] font-semibold"
                style={{
                  backgroundColor: 'var(--paper-alt)',
                  borderColor: 'var(--ink)',
                  transform: `rotate(${i % 2 === 0 ? '-1deg' : '1deg'})`,
                }}
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="font-hand text-lg font-bold flex items-center justify-between" style={{ color: 'var(--cobalt)' }}>
            <span className="text-xs font-sans" style={{ color: 'var(--graphite)' }}>
              {project.urlLabel}
            </span>
            <span className="group-hover:translate-x-1 transition-transform">
              {copy.works.openSpread}
            </span>
          </div>
        </div>
      </article>
    </div>
  );
}

function PopUpDeck3D({ projects, lang, copy, onOpen, soundOn }) {
  const [idx, setIdx] = useState(0);
  const dragX = useRef(null);

  useEffect(() => {
    setIdx((cur) => (cur >= projects.length ? 0 : cur));
  }, [projects.length]);

  const prev = () => {
    playStudioSound(soundOn, 'page');
    setIdx((i) => (i - 1 + projects.length) % projects.length);
  };
  const next = () => {
    playStudioSound(soundOn, 'page');
    setIdx((i) => (i + 1) % projects.length);
  };

  return (
    <div className="space-y-5">
      <div
        onPointerDown={(e) => {
          dragX.current = e.clientX;
        }}
        onPointerUp={(e) => {
          if (dragX.current === null) return;
          const diff = e.clientX - dragX.current;
          dragX.current = null;
          if (diff > 50) prev();
          else if (diff < -50) next();
        }}
        className="relative h-[485px] sm:h-[515px] w-full flex items-center justify-center overflow-hidden select-none cursor-grab active:cursor-grabbing"
        style={{ perspective: '1380px' }}
      >
        {projects.map((proj, i) => {
          let offset = i - idx;
          const half = projects.length / 2;
          if (offset > half) offset -= projects.length;
          if (offset < -half) offset += projects.length;

          const abs = Math.abs(offset);
          const isCenter = offset === 0;
          const hidden = abs > 2;

          return (
            <div
              key={proj.id}
              onClick={() => {
                playStudioSound(soundOn, 'page');
                if (isCenter) onOpen(proj);
                else setIdx(i);
              }}
              className="absolute w-[305px] sm:w-[395px] sketch-card p-5 cursor-pointer transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
              style={{
                backgroundColor: 'var(--card-bg)',
                transform: `translate3d(${offset * 260}px, ${abs * 12}px, ${-abs * 170}px) rotateY(${offset * -28}deg) rotateZ(${offset * 2.5}deg) scale(${Math.max(
                  0.74,
                  1 - abs * 0.13
                )})`,
                opacity: hidden ? 0 : Math.max(0.35, 1 - abs * 0.34),
                zIndex: 20 - Math.round(abs * 5),
                pointerEvents: hidden ? 'none' : 'auto',
                boxShadow: isCenter ? '11px 15px 0 var(--shadow-hard)' : '5px 6px 0 var(--shadow-hard)',
              }}
            >
              <WashiTape color={proj.tapeColor} className="absolute -top-3 left-1/2 -translate-x-1/2 -rotate-1" />
              <div className="flex items-center justify-between mb-3">
                <span className="font-hand text-lg font-bold" style={{ color: 'var(--vermilion)' }}>
                  {proj.num} · {proj.year}
                </span>
                <span
                  className="px-2.5 py-0.5 rounded-full border text-[11px] font-bold"
                  style={{ borderColor: 'var(--ink)', backgroundColor: 'var(--paper-alt)' }}
                >
                  {proj.badge[lang]}
                </span>
              </div>

              <div className="aspect-[16/10] rounded-lg border-2 overflow-hidden mb-4" style={{ borderColor: 'var(--ink)' }}>
                <ProjectSketchArtwork id={proj.id} />
              </div>

              <h3 className="font-serif text-xl font-bold leading-snug">{proj.title}</h3>
              <p className="text-xs sm:text-sm mt-2 line-clamp-3 leading-relaxed" style={{ color: 'var(--graphite)' }}>
                {proj.summary[lang]}
              </p>

              {isCenter && (
                <div
                  className="mt-4 pt-3 border-t-2 border-dashed font-hand text-lg font-bold flex items-center justify-between"
                  style={{ borderColor: 'var(--border-soft)', color: 'var(--cobalt)' }}
                >
                  <span>{proj.urlLabel}</span>
                  <span>{copy.works.openSpread}</span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-2">
        <p className="font-hand text-lg text-center sm:text-left" style={{ color: 'var(--graphite)' }}>
          {copy.works.deckHint}
        </p>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous project sheet"
            className="sketch-btn px-4 py-2 font-hand text-lg font-bold"
            style={{ backgroundColor: 'var(--card-bg)', color: 'var(--ink)' }}
          >
            ← Prev
          </button>
          <span className="font-hand text-lg font-bold px-2">
            {String(idx + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
          </span>
          <button
            type="button"
            onClick={next}
            aria-label="Next project sheet"
            className="sketch-btn px-4 py-2 font-hand text-lg font-bold"
            style={{ backgroundColor: 'var(--vermilion)', color: '#FAF6EE' }}
          >
            Next →
          </button>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   11. PAGE 04: HAND-CROSSHATCHED METERS & WAX-SEALED 3D CREDENTIAL POSTCARDS
   ============================================================================ */

function HandCrosshatchedMeter({ value, colorVar }) {
  const ref = useRef(null);
  const [filled, setFilled] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setFilled(true);
          obs.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    obs.observe(node);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={ref} className="mt-4">
      <div className="flex items-center justify-between font-hand text-base font-bold mb-1">
        <span style={{ color: 'var(--graphite)' }}>studio gauge</span>
        <span style={{ color: colorVar }}>{value}%</span>
      </div>
      <div
        className="h-4 w-full rounded-full border-2 p-0.5 overflow-hidden"
        style={{ borderColor: 'var(--ink)', backgroundColor: 'var(--paper-alt)' }}
      >
        <div
          className="h-full rounded-full transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            width: filled ? `${value}%` : '0%',
            background: `repeating-linear-gradient(-45deg, ${colorVar}, ${colorVar} 6px, rgba(26,24,23,0.2) 6px, rgba(26,24,23,0.2) 9px)`,
          }}
        />
      </div>
    </div>
  );
}

function WaxSealedPostcard3D({ card, lang, soundOn }) {
  const ref = useRef(null);
  const [flipped, setFlipped] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, active: false });

  const onMove = (e) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    setTilt({
      rx: (0.5 - (e.clientY - r.top) / r.height) * 15,
      ry: ((e.clientX - r.left) / r.width - 0.5) * 15,
      active: true,
    });
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0, active: false })}
      onClick={() => {
        playStudioSound(soundOn, 'page');
        setFlipped((f) => !f);
      }}
      className="h-[285px] cursor-pointer select-none"
      style={{ perspective: '1250px' }}
    >
      <div
        className="relative w-full h-full will-change-transform"
        style={{
          transformStyle: 'preserve-3d',
          transform: `rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${(tilt.ry + (flipped ? 180 : 0)).toFixed(2)}deg)`,
          transition: tilt.active
            ? 'transform 95ms ease-out'
            : 'transform 650ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        {/* FRONT WAX-SEALED POSTCARD */}
        <div
          className="absolute inset-0 sketch-card p-5 flex flex-col justify-between"
          style={{
            backfaceVisibility: 'hidden',
            backgroundColor: 'var(--card-bg)',
            transformStyle: 'preserve-3d',
          }}
        >
          <div className="flex items-start justify-between gap-2" style={{ transform: 'translateZ(22px)' }}>
            <span className="font-hand text-base font-bold" style={{ color: 'var(--graphite)' }}>
              {card.frontPeriod[lang]}
            </span>
            <WaxSealBadge text={card.sealCode} color={card.accentVar} />
          </div>

          <div className="my-auto" style={{ transform: 'translateZ(34px)' }}>
            <h4 className="font-serif text-2xl font-bold leading-tight">{card.frontTitle[lang]}</h4>
            <p className="font-hand text-lg font-bold mt-1.5" style={{ color: card.accentVar }}>
              {card.frontSub[lang]}
            </p>
          </div>

          <div
            className="pt-3 border-t-2 border-dashed flex items-center justify-between font-hand text-base font-bold"
            style={{ borderColor: 'var(--border-soft)', color: 'var(--graphite)', transform: 'translateZ(20px)' }}
          >
            <span>{card.stamp}</span>
            <span style={{ color: 'var(--vermilion)' }}>Flip 180° ↻</span>
          </div>
        </div>

        {/* BACK HIGHLIGHTS */}
        <div
          className="absolute inset-0 sketch-card p-5 flex flex-col justify-between"
          style={{
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
            backgroundColor: 'var(--paper-alt)',
          }}
        >
          <div className="flex items-center justify-between border-b-2 border-dashed pb-2" style={{ borderColor: 'var(--border-soft)' }}>
            <span className="font-serif italic text-lg font-bold">{card.backHeading[lang]}</span>
            <span className="font-hand text-sm font-bold" style={{ color: card.accentVar }}>
              ✦ {card.stamp}
            </span>
          </div>

          <ul className="space-y-2 my-auto py-2 text-xs sm:text-[13px] leading-snug">
            {card.backPoints[lang].map((pt) => (
              <li key={pt} className="flex items-start gap-2">
                <span style={{ color: card.accentVar }} className="font-bold">
                  ✎
                </span>
                <span>{pt}</span>
              </li>
            ))}
          </ul>

          <div className="pt-2 border-t border-dashed font-hand text-sm font-bold text-right" style={{ borderColor: 'var(--border-soft)', color: 'var(--cobalt)' }}>
            Click to flip front ↻
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   12. PAGE 05: INTERACTIVE 3D AIRMAIL POSTCARD (PAR AVION + 180° FLIP)
   ============================================================================ */

function AirmailPostcard3D({ copy, wibTime, onCopy, soundOn }) {
  const ref = useRef(null);
  const [flipped, setFlipped] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, active: false });

  const onMove = (e) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    setTilt({
      rx: (0.5 - (e.clientY - r.top) / r.height) * 16,
      ry: ((e.clientX - r.left) / r.width - 0.5) * 16,
      active: true,
    });
  };

  return (
    <div className="space-y-4">
      <div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={() => setTilt({ rx: 0, ry: 0, active: false })}
        onClick={() => {
          playStudioSound(soundOn, 'page');
          setFlipped((f) => !f);
        }}
        className="w-full h-[275px] sm:h-[290px] cursor-pointer select-none"
        style={{ perspective: '1300px' }}
      >
        <div
          className="relative w-full h-full will-change-transform"
          style={{
            transformStyle: 'preserve-3d',
            transform: `rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${(tilt.ry + (flipped ? 180 : 0)).toFixed(2)}deg)`,
            transition: tilt.active
              ? 'transform 95ms ease-out'
              : 'transform 680ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          {/* FRONT AIRMAIL POSTCARD */}
          <div
            className="absolute inset-0 rounded-xl p-[6px] shadow-[7px_9px_0_var(--shadow-hard)] border-2"
            style={{
              backfaceVisibility: 'hidden',
              borderColor: 'var(--ink)',
              background:
                'repeating-linear-gradient(135deg, #D94A2B 0px, #D94A2B 14px, #FAF6EE 14px, #FAF6EE 22px, #2457A7 22px, #2457A7 36px, #FAF6EE 36px, #FAF6EE 44px)',
              transformStyle: 'preserve-3d',
            }}
          >
            <div
              className="w-full h-full rounded-[8px] border-2 p-5 flex flex-col justify-between relative overflow-hidden"
              style={{
                backgroundColor: 'var(--card-bg)',
                borderColor: 'var(--ink)',
                transformStyle: 'preserve-3d',
              }}
            >
              <div className="flex items-start justify-between gap-2" style={{ transform: 'translateZ(24px)' }}>
                <div>
                  <span
                    className="inline-block px-2.5 py-0.5 border-2 font-bold text-[10px] tracking-[0.18em]"
                    style={{ borderColor: 'var(--cobalt)', color: 'var(--cobalt)' }}
                  >
                    {copy.postcard.airmailHeader}
                  </span>
                  <div className="font-hand text-base mt-1" style={{ color: 'var(--graphite)' }}>
                    {wibTime} · West Java
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <div
                    className="hidden sm:flex w-14 h-14 rounded-full border-2 border-dashed flex-col items-center justify-center text-center -rotate-12 opacity-80"
                    style={{ borderColor: 'var(--vermilion)', color: 'var(--vermilion)' }}
                  >
                    <span className="text-[8px] font-bold tracking-wider">{copy.postcard.postmarkCity}</span>
                    <span className="text-[7px] font-semibold">{copy.postcard.postmarkYear}</span>
                  </div>

                  <div
                    className="w-14 h-16 border-2 border-dashed p-1 flex flex-col items-center justify-center"
                    style={{ borderColor: 'var(--ink)', backgroundColor: 'var(--paper-alt)' }}
                  >
                    <svg viewBox="0 0 40 44" className="w-10 h-11" fill="none">
                      <rect x="2" y="2" width="36" height="40" fill="var(--ochre-soft)" stroke="var(--ink)" strokeWidth="1.4" />
                      <path d="M 8 30 L 20 12 L 32 30 Z" fill="var(--vermilion)" stroke="var(--ink)" strokeWidth="1.5" />
                      <circle cx="26" cy="12" r="4" fill="var(--ochre)" />
                    </svg>
                  </div>
                </div>
              </div>

              <div className="my-auto" style={{ transform: 'translateZ(38px)' }}>
                <div className="font-serif text-2xl sm:text-3xl font-bold leading-tight">
                  Muhamad <span className="italic">Refaldo</span>
                </div>
                <div className="font-hand text-lg font-bold mt-1" style={{ color: 'var(--vermilion)' }}>
                  dodohardcore43@gmail.com
                </div>
                <div className="text-xs mt-0.5" style={{ color: 'var(--graphite)' }}>
                  +62 882-9675-9533 · Cibinong, Bogor, Indonesia
                </div>
              </div>

              <div
                className="pt-2 border-t border-dashed flex items-center justify-between font-hand text-base font-bold"
                style={{ borderColor: 'var(--border-soft)', transform: 'translateZ(20px)' }}
              >
                <span style={{ color: 'var(--graphite)' }}>Special Delivery</span>
                <span style={{ color: 'var(--cobalt)' }}>Flip 180° ↻</span>
              </div>
            </div>
          </div>

          {/* BACK SOCIAL LINKS */}
          <div
            className="absolute inset-0 sketch-card p-5 sm:p-6 flex flex-col justify-between"
            style={{
              backfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)',
              backgroundColor: 'var(--card-bg)',
            }}
          >
            <div className="flex items-center justify-between border-b-2 border-dashed pb-2.5" style={{ borderColor: 'var(--border-soft)' }}>
              <span className="font-serif italic text-xl font-bold">{copy.postcard.postcardBackTitle}</span>
              <WaxSealBadge text="ID" className="w-8 h-8 text-[10px]" />
            </div>

            <div className="grid grid-cols-1 gap-2 my-auto py-2 text-xs sm:text-sm font-semibold">
              {[
                { name: 'GitHub', detail: 'github.com/FallTheGreat', href: 'https://github.com' },
                { name: 'LinkedIn', detail: 'linkedin.com/in/muhamad-refaldo', href: 'https://linkedin.com' },
                { name: 'Instagram', detail: '@refaldo · @mochiayu', href: 'https://instagram.com' },
                { name: 'WhatsApp', detail: '+62 882-9675-9533', href: 'https://wa.me/6288296759533' },
              ].map((soc) => (
                <a
                  key={soc.name}
                  href={soc.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="px-3.5 py-2 rounded-lg border-2 flex items-center justify-between hover:bg-[var(--ochre-soft)] transition-colors"
                  style={{ borderColor: 'var(--ink)', backgroundColor: 'var(--paper-alt)' }}
                >
                  <span className="font-bold">{soc.name}</span>
                  <span className="font-hand text-base truncate ml-2" style={{ color: 'var(--cobalt)' }}>
                    {soc.detail} ↗
                  </span>
                </a>
              ))}
            </div>

            <div className="font-hand text-base font-bold text-right" style={{ color: 'var(--vermilion)' }}>
              Click to turn back ↻
            </div>
          </div>
        </div>
      </div>

      <p className="font-hand text-base" style={{ color: 'var(--graphite)' }}>
        {copy.postcard.postcardFlipHint}
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <button
          type="button"
          onClick={(e) => onCopy('email', 'dodohardcore43@gmail.com', e)}
          className="sketch-btn py-3 px-4 text-sm font-bold flex items-center justify-center gap-2"
          style={{ backgroundColor: 'var(--card-bg)', color: 'var(--ink)' }}
        >
          <span>✉</span>
          <span>{copy.postcard.copyEmail}</span>
        </button>
        <button
          type="button"
          onClick={(e) => onCopy('wa', '+62 882-9675-9533', e)}
          className="sketch-btn py-3 px-4 text-sm font-bold flex items-center justify-center gap-2"
          style={{ backgroundColor: 'var(--vermilion)', color: '#FAF6EE' }}
        >
          <span>☎</span>
          <span>{copy.postcard.copyWa}</span>
        </button>
      </div>
    </div>
  );
}

/* ============================================================================
   13. MAIN APPLICATION COMPONENT (HAND-DRAWN STUDIO V2 — ZERO CLI / ZERO ⌘K)
   ============================================================================ */

export default function App() {
  const [theme, setTheme] = useState('paper'); // 'paper' | 'chalk'
  const [lang, setLang] = useState('en'); // 'en' | 'id'
  const [soundOn, setSoundOn] = useState(false); // Optional subtle paper/pencil audio
  const [doodleActive, setDoodleActive] = useState(false);
  const [doodleColor, setDoodleColor] = useState('#D94A2B');
  const [clearDoodleCount, setClearDoodleCount] = useState(0);

  const [activePage, setActivePage] = useState('cover');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  // Page 02 Spiral Notebook Divider Tabs
  const [storyTab, setStoryTab] = useState('education');

  // Page 03 Works Filter, Dual 3D View & Two-Page Open Book Modal
  const [workFilter, setWorkFilter] = useState('all');
  const [workView, setWorkView] = useState('grid'); // 'grid' | 'deck'
  const [openProject, setOpenProject] = useState(null);

  // Page 04 Field Notes Accordion
  const [openNote, setOpenNote] = useState('fn-1');

  // Page 05 Letter Form + Wax Seal Picker + Paper Airplane Launch + Star Confetti
  const [selectedSeal, setSelectedSeal] = useState(0);
  const [letter, setLetter] = useState({ name: '', email: '', message: '' });
  const [planePhase, setPlanePhase] = useState('idle'); // 'idle' | 'folding' | 'launched'
  const [confetti, setConfetti] = useState([]);
  const [copiedSeal, setCopiedSeal] = useState(null);

  const wibTime = useWibClock();
  const copy = COPY[lang];
  const sealTimer = useRef(null);

  // Smooth Scroll-Spy for Active Page (01–05)
  useEffect(() => {
    const ids = ['cover', 'story', 'works', 'sketchpad', 'postcard'];
    const onScroll = () => {
      const y = window.scrollY + window.innerHeight * 0.36;
      let cur = 'cover';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && y >= el.offsetTop) cur = id;
      }
      setActivePage(cur);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Escape closes Open Book modal / mobile drawer / doodle mode
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpenProject(null);
        setMobileNavOpen(false);
        setDoodleActive(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const scrollToSection = useCallback(
    (id) => {
      playStudioSound(soundOn, 'tap');
      setMobileNavOpen(false);
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    },
    [soundOn]
  );

  // Quick-Copy with Hand-Drawn Star/Sparkle Confetti & Red Ink Stamp
  const handleCopyWithSparkles = useCallback(
    (key, value, e) => {
      copyTextSafe(value);
      playStudioSound(soundOn, 'stamp');
      setCopiedSeal({ label: copy.postcard.copiedSeal, value });
      clearTimeout(sealTimer.current);
      sealTimer.current = setTimeout(() => setCopiedSeal(null), 2400);

      const rect = e?.currentTarget?.getBoundingClientRect();
      const cx = e?.clientX || (rect ? rect.left + rect.width / 2 : window.innerWidth / 2);
      const cy = e?.clientY || (rect ? rect.top + rect.height / 2 : window.innerHeight / 2);
      const batch = Date.now();
      const glyphs = ['✦', '★', '✶', '✎', '✧'];
      const colors = ['#D94A2B', '#F2B705', '#2457A7', '#1A1817'];

      const items = Array.from({ length: 18 }).map((_, i) => {
        const angle = (Math.PI * 2 * i) / 18 + (Math.random() - 0.5) * 0.25;
        const dist = 46 + Math.random() * 72;
        return {
          id: `${batch}-${i}`,
          x: cx,
          y: cy,
          dx: Math.cos(angle) * dist,
          dy: Math.sin(angle) * dist,
          rot: Math.round((Math.random() - 0.5) * 180),
          glyph: glyphs[i % glyphs.length],
          color: colors[i % colors.length],
        };
      });

      setConfetti((prev) => [...prev, ...items]);
      setTimeout(() => {
        setConfetti((prev) => prev.filter((item) => !item.id.startsWith(String(batch))));
      }, 780);
    },
    [copy.postcard.copiedSeal, soundOn]
  );

  const handleLetterSubmit = (e) => {
    e.preventDefault();
    if (!letter.name.trim() || !letter.email.trim() || !letter.message.trim()) return;
    playStudioSound(soundOn, 'page');
    setPlanePhase('folding');
    setTimeout(() => {
      playStudioSound(soundOn, 'stamp');
      setPlanePhase('launched');
    }, 620);
  };

  const filteredProjects = useMemo(() => {
    if (workFilter === 'all') return PROJECTS;
    return PROJECTS.filter((p) => p.category === workFilter);
  }, [workFilter]);

  // Flip between projects directly inside the Open Two-Page Sketchbook Modal
  const stepOpenProject = (dir) => {
    if (!openProject) return;
    playStudioSound(soundOn, 'page');
    const curIdx = PROJECTS.findIndex((p) => p.id === openProject.id);
    const nextIdx = (curIdx + dir + PROJECTS.length) % PROJECTS.length;
    setOpenProject(PROJECTS[nextIdx]);
  };

  const activeIndex = Math.max(1, copy.nav.findIndex((n) => n.id === activePage) + 1);
  const inkSwatches = ['#D94A2B', '#2457A7', '#F2B705', theme === 'paper' ? '#1A1817' : '#F3EFE6'];

  return (
    <div
      data-theme={theme}
      className="min-h-screen relative transition-colors duration-500 antialiased overflow-x-clip"
      style={{
        backgroundColor: 'var(--bg)',
        color: 'var(--ink)',
        fontFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif",
      }}
    >
      {/* Google Fonts & Warm Cotton Paper / Chalkboard Theme Tokens */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Caveat:wght@600;700&family=Fraunces:ital,opsz,wght@0,9..144,600;0,9..144,700;1,9..144,500;1,9..144,700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');

        .font-serif { font-family: 'Fraunces', Georgia, serif; }
        .font-hand { font-family: 'Caveat', cursive; }

        [data-theme="paper"] {
          --bg: #FAF6EE;
          --card-bg: #FFFDF8;
          --paper-alt: #F3EDE0;
          --polaroid-bg: #FFFFFF;
          --sticky-bg: #FBE68A;
          --ink: #1A1817;
          --graphite: #665F58;
          --vermilion: #D94A2B;
          --ochre: #F2B705;
          --cobalt: #2457A7;
          --ochre-soft: rgba(242, 183, 5, 0.28);
          --cobalt-soft: rgba(36, 87, 167, 0.14);
          --tape-ochre: rgba(242, 183, 5, 0.45);
          --tape-vermilion: rgba(217, 74, 43, 0.36);
          --tape-cobalt: rgba(36, 87, 167, 0.32);
          --border-soft: rgba(26, 24, 23, 0.22);
          --dot-grid: rgba(102, 95, 88, 0.24);
          --shadow-hard: rgba(26, 24, 23, 0.88);
          --header-bg: rgba(250, 246, 238, 0.92);
        }

        [data-theme="chalk"] {
          --bg: #16181D;
          --card-bg: #1E2128;
          --paper-alt: #252932;
          --polaroid-bg: #EDE7DA;
          --sticky-bg: #F5C249;
          --ink: #F3EFE6;
          --graphite: #9A968E;
          --vermilion: #F0684D;
          --ochre: #F5C249;
          --cobalt: #68B0F0;
          --ochre-soft: rgba(245, 194, 73, 0.22);
          --cobalt-soft: rgba(104, 176, 240, 0.16);
          --tape-ochre: rgba(245, 194, 73, 0.42);
          --tape-vermilion: rgba(240, 104, 77, 0.40);
          --tape-cobalt: rgba(104, 176, 240, 0.36);
          --border-soft: rgba(243, 239, 230, 0.22);
          --dot-grid: rgba(243, 239, 230, 0.13);
          --shadow-hard: rgba(6, 7, 10, 0.92);
          --header-bg: rgba(22, 24, 29, 0.92);
        }

        ::selection {
          background-color: var(--ochre);
          color: #1A1817;
        }

        .sketch-card {
          border: 2.3px solid var(--ink);
          border-radius: 15px 19px 16px 18px / 18px 15px 19px 16px;
          box-shadow: 5px 6px 0 var(--shadow-hard);
        }

        .sketch-btn {
          border: 2.2px solid var(--ink);
          border-radius: 12px 15px 13px 14px / 14px 12px 15px 13px;
          box-shadow: 4px 4px 0 var(--shadow-hard);
          transition: transform 150ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 150ms ease;
        }
        .sketch-btn:hover {
          transform: translate(-2px, -2px);
          box-shadow: 6px 6px 0 var(--shadow-hard);
        }
        .sketch-btn:active {
          transform: translate(2px, 2px);
          box-shadow: 2px 2px 0 var(--shadow-hard);
        }

        @keyframes brushSwipe {
          0% { transform: scaleX(0); }
          100% { transform: scaleX(1); }
        }
        .animate-brush-swipe {
          transform-origin: left center;
          animation: brushSwipe 0.85s 0.3s cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        @keyframes drawOval {
          from { stroke-dashoffset: 380; }
          to { stroke-dashoffset: 0; }
        }
        .animate-draw-oval {
          stroke-dasharray: 380;
          animation: drawOval 0.52s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }

        @keyframes sparkleOut {
          0% { transform: translate(0, 0) rotate(0deg) scale(1.1); opacity: 1; }
          100% { transform: translate(var(--dx), var(--dy)) rotate(var(--rot)) scale(0.3); opacity: 0; }
        }
        .animate-sparkle-out {
          animation: sparkleOut 0.74s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        @keyframes planeGlide {
          0% { transform: translate(-28px, 18px) rotate(-10deg) scale(0.84); opacity: 0; }
          35% { opacity: 1; }
          100% { transform: translate(22px, -14px) rotate(5deg) scale(1); opacity: 1; }
        }
        .animate-plane-glide {
          animation: planeGlide 0.9s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }

        .ruled-input {
          background: transparent;
          border-bottom: 2px dashed var(--border-soft);
          transition: border-color 250ms ease;
        }
        .ruled-input:focus {
          outline: none;
          border-bottom: 2.5px solid var(--vermilion);
        }
      `}</style>

      {/* MULTI-LAYER PARALLAX SKETCHBOOK BACKDROP */}
      <SketchbookParallaxBackdrop />

      {/* OPTIONAL LIVE MARGIN DOODLE LAYER */}
      <LiveDoodleOverlay
        active={doodleActive}
        inkColor={doodleColor}
        clearSignal={clearDoodleCount}
        copy={copy}
      />

      {/* HAND-DRAWN SPARKLE CONFETTI OVERLAY */}
      <div className="pointer-events-none fixed inset-0 z-[9999]">
        {confetti.map((item) => (
          <span
            key={item.id}
            className="animate-sparkle-out absolute text-lg font-bold"
            style={{
              left: item.x,
              top: item.y,
              color: item.color,
              '--dx': `${item.dx}px`,
              '--dy': `${item.dy}px`,
              '--rot': `${item.rot}deg`,
            }}
          >
            {item.glyph}
          </span>
        ))}
      </div>

      {/* ====================================================================
          1. ORGANIC STICKY PAPER-TAPE HEADER (ZERO CLI / ZERO COMMAND PALETTE)
          ==================================================================== */}
      <header className="sticky top-0 z-[70] px-4 sm:px-8 pt-3">
        <div
          className="max-w-6xl mx-auto px-4 sm:px-5 py-2.5 border-2 rounded-2xl backdrop-blur-md flex items-center justify-between gap-3 relative transition-colors duration-300"
          style={{
            backgroundColor: 'var(--header-bg)',
            borderColor: 'var(--ink)',
            boxShadow: '4px 4px 0 var(--shadow-hard)',
          }}
        >
          <WashiTape color="ochre" className="hidden lg:block absolute -top-2.5 left-12 w-16 h-4 -rotate-3" />

          {/* Handwritten Signature Monogram */}
          <button
            type="button"
            onClick={() => scrollToSection('cover')}
            className="flex items-baseline gap-1 shrink-0"
          >
            <span className="font-serif italic text-2xl sm:text-[26px] font-bold tracking-tight">
              Refaldo<span style={{ color: 'var(--vermilion)' }}>.</span>
            </span>
          </button>

          {/* 5 Organic Section Links with Squiggly Marker Underline */}
          <nav className="hidden lg:flex items-center gap-5 xl:gap-6" aria-label="Sketchbook Pages">
            {copy.nav.map((item) => {
              const active = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className="group relative py-1 text-sm font-semibold transition-colors"
                  style={{ color: active ? 'var(--ink)' : 'var(--graphite)' }}
                >
                  <span className="font-hand text-sm mr-1" style={{ color: 'var(--vermilion)' }}>
                    {item.num}
                  </span>
                  <span className="group-hover:text-[var(--ink)] transition-colors">{item.label}</span>
                  <div className="absolute -bottom-1 left-0 right-0">
                    <SquiggleUnderline active={active} color="var(--vermilion)" />
                  </div>
                </button>
              );
            })}
          </nav>

          {/* Right Studio Tools: Live Doodle Pen, Paper Sound, EN/ID, Paper/Chalk */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Live Doodle Pen Toggle */}
            <button
              type="button"
              onClick={() => {
                playStudioSound(soundOn, 'tap');
                setDoodleActive((d) => !d);
              }}
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full border-2 text-xs font-bold transition-colors"
              style={{
                borderColor: 'var(--ink)',
                backgroundColor: doodleActive ? 'var(--vermilion)' : 'var(--card-bg)',
                color: doodleActive ? '#FAF6EE' : 'var(--ink)',
              }}
              title="Draw freely on the sketchbook margin"
            >
              <span>✎</span>
              <span className="hidden sm:inline">{doodleActive ? copy.doodleOn : copy.doodleOff}</span>
            </button>

            {/* Ink Swatches + Clear (Shown when Doodling is ON) */}
            {doodleActive && (
              <div
                className="hidden sm:flex items-center gap-1 px-2 py-1 rounded-full border-2"
                style={{ borderColor: 'var(--ink)', backgroundColor: 'var(--card-bg)' }}
              >
                {inkSwatches.map((col) => (
                  <button
                    key={col}
                    type="button"
                    onClick={() => setDoodleColor(col)}
                    aria-label="Pick ink color"
                    className="w-4 h-4 rounded-full border border-[#1A1817] transition-transform"
                    style={{
                      backgroundColor: col,
                      transform: doodleColor === col ? 'scale(1.25)' : 'scale(1)',
                    }}
                  />
                ))}
                <button
                  type="button"
                  onClick={() => setClearDoodleCount((c) => c + 1)}
                  className="ml-1 text-[10px] font-bold px-1.5 py-0.5 rounded hover:bg-[var(--paper-alt)]"
                >
                  {copy.doodleClear}
                </button>
              </div>
            )}

            {/* Subtle Studio Paper Sound Toggle */}
            <button
              type="button"
              onClick={() => {
                const next = !soundOn;
                setSoundOn(next);
                if (next) playStudioSound(true, 'page');
              }}
              className="hidden md:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full border-2 text-xs font-bold transition-colors"
              style={{
                borderColor: 'var(--ink)',
                backgroundColor: soundOn ? 'var(--ochre-soft)' : 'var(--card-bg)',
              }}
              title="Toggle subtle paper flip & stamp sound"
            >
              <span>{soundOn ? '♪' : '✕♪'}</span>
              <span className="hidden xl:inline">{soundOn ? copy.soundOn : copy.soundOff}</span>
            </button>

            {/* Bilingual EN / ID Pill */}
            <div
              className="inline-flex p-0.5 rounded-full border-2 text-[11px] font-bold"
              style={{ borderColor: 'var(--ink)', backgroundColor: 'var(--paper-alt)' }}
            >
              {['en', 'id'].map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => {
                    playStudioSound(soundOn, 'tap');
                    setLang(l);
                  }}
                  className="px-2 py-1 rounded-full uppercase transition-colors"
                  style={{
                    backgroundColor: lang === l ? 'var(--vermilion)' : 'transparent',
                    color: lang === l ? '#FAF6EE' : 'var(--graphite)',
                  }}
                >
                  {l}
                </button>
              ))}
            </div>

            {/* PAPER / CHALK Theme Switch */}
            <button
              type="button"
              onClick={() => {
                playStudioSound(soundOn, 'page');
                setTheme((t) => (t === 'paper' ? 'chalk' : 'paper'));
              }}
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full border-2 text-xs font-bold hover:bg-[var(--ochre-soft)] transition-colors"
              style={{ borderColor: 'var(--ink)', backgroundColor: 'var(--card-bg)' }}
              aria-label="Toggle Paper or Chalkboard Theme"
            >
              <span>{theme === 'paper' ? '☀' : '☾'}</span>
              <span className="hidden sm:inline">{theme === 'paper' ? copy.themePaper : copy.themeChalk}</span>
            </button>

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setMobileNavOpen((o) => !o)}
              className="lg:hidden px-2.5 py-1.5 rounded-xl border-2 font-bold text-sm"
              style={{ borderColor: 'var(--ink)', backgroundColor: 'var(--card-bg)' }}
              aria-label="Toggle navigation menu"
            >
              {mobileNavOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>

        {/* Mobile Paper Dropdown */}
        {mobileNavOpen && (
          <div
            className="lg:hidden max-w-6xl mx-auto mt-2 p-3 rounded-2xl border-2 grid grid-cols-2 gap-2"
            style={{
              backgroundColor: 'var(--card-bg)',
              borderColor: 'var(--ink)',
              boxShadow: '4px 4px 0 var(--shadow-hard)',
            }}
          >
            {copy.nav.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className="p-2.5 rounded-xl border-2 text-left text-sm font-bold"
                style={{
                  borderColor: 'var(--ink)',
                  backgroundColor: activePage === item.id ? 'var(--ochre-soft)' : 'var(--paper-alt)',
                }}
              >
                <span className="font-hand text-base mr-1.5" style={{ color: 'var(--vermilion)' }}>
                  {item.num}.
                </span>
                {item.label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* ====================================================================
          MAIN SKETCHBOOK CHAPTERS (PAGES 01 — 05)
          ==================================================================== */}
      <main className="relative z-10 pb-28">
        {/* ==================================================================
            PAGE 01: COLLECTOR'S POP-UP COVER (HERO)
            ================================================================== */}
        <section id="cover" className="scroll-mt-24 pt-10 sm:pt-14 pb-8">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
              {/* Left Editorial Copy */}
              <div className="lg:col-span-7 space-y-6">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-hand text-xl font-bold" style={{ color: 'var(--vermilion)' }}>
                    {copy.hero.pageNote}
                  </span>
                  <span
                    className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border-2 text-xs font-semibold"
                    style={{ borderColor: 'var(--ink)', backgroundColor: 'var(--card-bg)' }}
                  >
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span>
                      {copy.hero.statusBadge} · {wibTime}
                    </span>
                  </span>
                </div>

                {/* Expressive Fraunces Display Headline with Highlighter Brush Swipe */}
                <h1 className="font-serif text-[clamp(2.8rem,6.6vw,5.1rem)] font-bold tracking-[-0.025em] leading-[1.02]">
                  <span>{copy.hero.headlinePre} </span>
                  <span className="relative inline-block px-1">
                    <span
                      aria-hidden="true"
                      className="animate-brush-swipe absolute inset-x-0 bottom-1.5 h-[42%] -rotate-1 rounded-sm -z-10"
                      style={{ backgroundColor: 'var(--ochre)', opacity: theme === 'paper' ? 0.62 : 0.36 }}
                    />
                    <span>{copy.hero.headlineHighlight}</span>
                  </span>{' '}
                  <span>{copy.hero.headlineMid} </span>
                  <span className="italic font-semibold" style={{ color: 'var(--vermilion)' }}>
                    {copy.hero.headlineItalic}
                  </span>{' '}
                  <span>{copy.hero.headlineEnd}</span>
                </h1>

                <p className="text-base sm:text-lg leading-relaxed max-w-2xl" style={{ color: 'var(--graphite)' }}>
                  {copy.hero.bio}
                </p>

                {/* Primary CTAs + Curved Margin Arrow pointing to 3D Pop-Up */}
                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => scrollToSection('works')}
                    className="sketch-btn px-7 py-3.5 text-sm font-bold inline-flex items-center gap-2"
                    style={{ backgroundColor: 'var(--vermilion)', color: '#FAF6EE' }}
                  >
                    <span>{copy.hero.ctaPrimary}</span>
                    <span>→</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => scrollToSection('postcard')}
                    className="sketch-btn px-7 py-3.5 text-sm font-bold inline-flex items-center gap-2"
                    style={{ backgroundColor: 'var(--card-bg)', color: 'var(--ink)' }}
                  >
                    <span>✉</span>
                    <span>{copy.hero.ctaSecondary}</span>
                  </button>

                  <div className="hidden sm:flex items-center gap-1.5 ml-1 rotate-2" style={{ color: 'var(--cobalt)' }}>
                    <span className="font-hand text-xl font-bold">{copy.hero.marginArrow}</span>
                    <svg viewBox="0 0 42 24" className="w-9 h-6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M 4 16 Q 22 2, 36 10" />
                      <path d="M 28 4 L 38 11 L 29 17" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Right Column: Interactive 3D Opening Kirigami Pop-Up Book Stage */}
              <div className="lg:col-span-5 flex justify-center">
                <KirigamiPopUpBook3D copy={copy} soundOn={soundOn} />
              </div>
            </div>
          </div>

          {/* Scroll-Velocity Hand-Lettered Paper Tape Ribbon */}
          <HandDrawnTapeRibbon words={copy.hero.ribbonWords} />
        </section>

        {/* ==================================================================
            PAGE 02: ORIGIN & SPIRAL-BOUND NOTEBOOK (ABOUT)
            ================================================================== */}
        <section id="story" className="scroll-mt-24 py-20 sm:py-28 max-w-6xl mx-auto px-5 sm:px-8">
          <PaperReveal>
            <div className="mb-12">
              <span className="font-hand text-xl font-bold" style={{ color: 'var(--vermilion)' }}>
                {copy.story.pageNote}
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mt-1">
                {copy.story.titlePre}{' '}
                <span className="italic font-semibold" style={{ color: 'var(--cobalt)' }}>
                  {copy.story.titleAccent}
                </span>
              </h2>
            </div>
          </PaperReveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left: 3D Polaroid with Live Watercolor Wash Brush Slider */}
            <PaperReveal delay={60} className="lg:col-span-5">
              <PolaroidWatercolorCard3D copy={copy} />
            </PaperReveal>

            {/* Right: Bio + Physical Spiral-Bound Notebook with Colored Divider Tabs */}
            <PaperReveal delay={130} className="lg:col-span-7 space-y-7">
              <div className="space-y-4">
                <p className="font-serif text-xl sm:text-2xl font-semibold leading-snug">
                  {copy.story.bioLead}
                </p>
                <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--graphite)' }}>
                  {copy.story.bioBody}
                </p>
              </div>

              {/* Spiral-Bound Notebook Container */}
              <div>
                {/* Divider Tab Ears */}
                <div className="flex flex-wrap items-end gap-1.5 pl-6">
                  {copy.story.tabs.map((tab) => {
                    const active = storyTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => {
                          playStudioSound(soundOn, 'page');
                          setStoryTab(tab.id);
                        }}
                        className="relative px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-bold border-2 border-b-0 rounded-t-xl transition-all"
                        style={{
                          borderColor: 'var(--ink)',
                          backgroundColor: active ? 'var(--card-bg)' : 'var(--paper-alt)',
                          color: active ? tab.color : 'var(--graphite)',
                          transform: active ? 'translateY(2px)' : 'translateY(0px)',
                          zIndex: active ? 20 : 10,
                        }}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                {/* Notebook Sheet with Wire-O Spiral Binding Rings on Left Edge */}
                <div
                  className="relative z-10 sketch-card p-5 sm:p-7 sm:pl-11"
                  style={{ backgroundColor: 'var(--card-bg)' }}
                >
                  {/* Decorative Metallic Spiral Wire Rings */}
                  <div
                    aria-hidden="true"
                    className="hidden sm:flex flex-col justify-between py-6 absolute top-0 bottom-0 -left-3.5 z-20"
                  >
                    {[0, 1, 2, 3, 4, 5, 6].map((ring) => (
                      <div key={ring} className="flex items-center">
                        <span
                          className="w-7 h-3 rounded-full border-2"
                          style={{
                            borderColor: 'var(--ink)',
                            backgroundColor: 'var(--paper-alt)',
                            boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.5)',
                          }}
                        />
                        <span
                          className="-ml-2 w-2.5 h-2.5 rounded-full border"
                          style={{ borderColor: 'var(--ink)', backgroundColor: 'var(--bg)' }}
                        />
                      </div>
                    ))}
                  </div>

                  {storyTab === 'education' && (
                    <div className="space-y-4">
                      {copy.story.education.map((item) => (
                        <div
                          key={item.title}
                          className="p-4 rounded-xl border-2 border-dashed"
                          style={{ backgroundColor: 'var(--paper-alt)', borderColor: 'var(--border-soft)' }}
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                            <span
                              className="px-2.5 py-0.5 rounded-full text-[11px] font-bold"
                              style={{ backgroundColor: 'var(--ochre-soft)', color: 'var(--ink)' }}
                            >
                              {item.tag}
                            </span>
                            <span className="font-hand text-base font-bold" style={{ color: 'var(--vermilion)' }}>
                              ✎ {item.margin}
                            </span>
                          </div>
                          <h3 className="font-serif text-xl font-bold">{item.title}</h3>
                          <p className="text-xs font-bold mt-0.5" style={{ color: 'var(--cobalt)' }}>
                            {item.sub}
                          </p>
                          <p className="text-sm mt-2 leading-relaxed" style={{ color: 'var(--graphite)' }}>
                            {item.desc}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}

                  {storyTab === 'experience' && (
                    <div className="space-y-4">
                      {copy.story.experience.map((item) => (
                        <div
                          key={item.title}
                          className="p-4 rounded-xl border-2 border-dashed"
                          style={{ backgroundColor: 'var(--paper-alt)', borderColor: 'var(--border-soft)' }}
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                            <span
                              className="px-2.5 py-0.5 rounded-full text-[11px] font-bold"
                              style={{ backgroundColor: 'var(--cobalt-soft)', color: 'var(--cobalt)' }}
                            >
                              {item.tag}
                            </span>
                            <span className="font-hand text-base font-bold" style={{ color: 'var(--vermilion)' }}>
                              ✦ {item.margin}
                            </span>
                          </div>
                          <h3 className="font-serif text-lg sm:text-xl font-bold">{item.title}</h3>
                          <p className="text-xs font-semibold mt-0.5" style={{ color: 'var(--graphite)' }}>
                            {item.sub}
                          </p>
                          <p className="text-sm mt-2 leading-relaxed" style={{ color: 'var(--graphite)' }}>
                            {item.desc}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}

                  {storyTab === 'ethos' && (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {copy.story.ethos.map((e) => (
                        <div
                          key={e.num}
                          className="p-4 rounded-xl border-2"
                          style={{ backgroundColor: 'var(--paper-alt)', borderColor: 'var(--ink)' }}
                        >
                          <span className="font-hand text-3xl font-bold" style={{ color: 'var(--vermilion)' }}>
                            {e.num}.
                          </span>
                          <h3 className="font-serif text-lg font-bold mt-2">{e.title}</h3>
                          <p className="text-xs sm:text-sm mt-2 leading-relaxed" style={{ color: 'var(--graphite)' }}>
                            {e.desc}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </PaperReveal>
          </div>
        </section>

        {/* ==================================================================
            PAGE 03: PINNED STUDIO WORKS (DUAL 3D PINBOARD & POP-UP DECK)
            ================================================================== */}
        <section id="works" className="scroll-mt-24 py-20 sm:py-28 max-w-6xl mx-auto px-5 sm:px-8">
          <PaperReveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div className="max-w-2xl">
                <span className="font-hand text-xl font-bold" style={{ color: 'var(--vermilion)' }}>
                  {copy.works.pageNote}
                </span>
                <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mt-1">
                  {copy.works.titlePre}{' '}
                  <span className="italic font-semibold" style={{ color: 'var(--vermilion)' }}>
                    {copy.works.titleAccent}
                  </span>
                </h2>
                <p className="text-sm sm:text-base mt-3 leading-relaxed" style={{ color: 'var(--graphite)' }}>
                  {copy.works.subtitle}
                </p>
              </div>

              <div
                className="inline-flex p-1 rounded-xl border-2 self-start"
                style={{ borderColor: 'var(--ink)', backgroundColor: 'var(--paper-alt)' }}
              >
                <button
                  type="button"
                  onClick={() => {
                    playStudioSound(soundOn, 'tap');
                    setWorkView('grid');
                  }}
                  className="px-3.5 py-2 rounded-lg text-xs font-bold transition-colors"
                  style={{
                    backgroundColor: workView === 'grid' ? 'var(--ink)' : 'transparent',
                    color: workView === 'grid' ? 'var(--bg)' : 'var(--graphite)',
                  }}
                >
                  {copy.works.viewGrid}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playStudioSound(soundOn, 'tap');
                    setWorkView('deck');
                  }}
                  className="px-3.5 py-2 rounded-lg text-xs font-bold transition-colors"
                  style={{
                    backgroundColor: workView === 'deck' ? 'var(--ink)' : 'transparent',
                    color: workView === 'deck' ? 'var(--bg)' : 'var(--graphite)',
                  }}
                >
                  {copy.works.viewDeck}
                </button>
              </div>
            </div>

            {/* Category Filters with Hand-Circled Animated Oval */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-5 mb-12">
              {copy.works.filters.map((f) => {
                const active = workFilter === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => {
                      playStudioSound(soundOn, 'tap');
                      setWorkFilter(f.id);
                    }}
                    className="relative px-5 py-2.5 text-sm font-bold transition-colors"
                    style={{ color: active ? 'var(--ink)' : 'var(--graphite)' }}
                  >
                    <span className="relative z-10">{f.label}</span>
                    {active && (
                      <svg
                        key={f.id}
                        viewBox="0 0 150 54"
                        preserveAspectRatio="none"
                        className="pointer-events-none absolute -inset-1 w-[calc(100%+8px)] h-[calc(100%+8px)]"
                        fill="none"
                      >
                        <path
                          d="M 16 14 C 48 2, 118 4, 138 18 C 152 30, 134 48, 86 50 C 36 52, 6 42, 10 24 C 13 13, 38 8, 66 7"
                          stroke="var(--vermilion)"
                          strokeWidth="2.8"
                          strokeLinecap="round"
                          className="animate-draw-oval"
                        />
                      </svg>
                    )}
                  </button>
                );
              })}
            </div>
          </PaperReveal>

          {workView === 'grid' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProjects.map((project, i) => (
                <PaperReveal key={project.id} delay={i * 65}>
                  <PinboardProjectCard3D
                    project={project}
                    lang={lang}
                    copy={copy}
                    onOpen={setOpenProject}
                    soundOn={soundOn}
                  />
                </PaperReveal>
              ))}
            </div>
          ) : (
            <PopUpDeck3D
              projects={filteredProjects}
              lang={lang}
              copy={copy}
              onOpen={setOpenProject}
              soundOn={soundOn}
            />
          )}
        </section>

        {/* ==================================================================
            PAGE 04: SKETCHPAD, FIELD NOTES & WAX-SEALED CREDENTIALS
            ================================================================== */}
        <section id="sketchpad" className="scroll-mt-24 py-20 sm:py-28 max-w-6xl mx-auto px-5 sm:px-8 space-y-16">
          <PaperReveal>
            <div className="max-w-2xl">
              <span className="font-hand text-xl font-bold" style={{ color: 'var(--vermilion)' }}>
                {copy.sketchpad.pageNote}
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mt-1">
                {copy.sketchpad.titlePre}{' '}
                <span className="italic font-semibold" style={{ color: 'var(--cobalt)' }}>
                  {copy.sketchpad.titleAccent}
                </span>
              </h2>
              <p className="text-sm sm:text-base mt-3 leading-relaxed" style={{ color: 'var(--graphite)' }}>
                {copy.sketchpad.subtitle}
              </p>
            </div>
          </PaperReveal>

          {/* 4 Hand-Crosshatched Craft Gauges */}
          <div>
            <h3 className="font-hand text-2xl font-bold mb-5" style={{ color: 'var(--vermilion)' }}>
              ✎ {copy.sketchpad.metersHeading}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {DISCIPLINES.map((d, i) => (
                <PaperReveal key={d.id} delay={i * 65}>
                  <div
                    className="sketch-card p-5 h-full flex flex-col justify-between"
                    style={{ backgroundColor: 'var(--card-bg)' }}
                  >
                    <div>
                      <h4 className="font-serif text-xl font-bold">{d.title[lang]}</h4>
                      <p className="text-xs mt-2 leading-relaxed" style={{ color: 'var(--graphite)' }}>
                        {d.note[lang]}
                      </p>
                    </div>
                    <HandCrosshatchedMeter value={d.level} colorVar={d.colorVar} />
                  </div>
                </PaperReveal>
              ))}
            </div>
          </div>

          {/* Ruled Field Notebook Accordion */}
          <PaperReveal>
            <div
              className="sketch-card p-6 sm:p-8 relative overflow-hidden"
              style={{ backgroundColor: 'var(--card-bg)' }}
            >
              <WashiTape color="cobalt" className="absolute -top-2.5 right-10 rotate-2" />
              <div className="mb-6 pb-4 border-b-2 border-dashed" style={{ borderColor: 'var(--border-soft)' }}>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold">{copy.sketchpad.notesHeading}</h3>
                <p className="text-xs sm:text-sm mt-1" style={{ color: 'var(--graphite)' }}>
                  {copy.sketchpad.notesSub}
                </p>
              </div>

              <div className="space-y-4">
                {FIELD_NOTES.map((note) => {
                  const isOpen = openNote === note.id;
                  return (
                    <div
                      key={note.id}
                      className="rounded-xl border-2 overflow-hidden transition-colors"
                      style={{
                        borderColor: isOpen ? 'var(--vermilion)' : 'var(--ink)',
                        backgroundColor: 'var(--paper-alt)',
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => {
                          playStudioSound(soundOn, 'page');
                          setOpenNote(isOpen ? null : note.id);
                        }}
                        className="w-full p-4 sm:p-5 flex items-center justify-between gap-4 text-left"
                      >
                        <div>
                          <div className="flex flex-wrap items-center gap-2.5 mb-1">
                            <span
                              className="px-2.5 py-0.5 rounded-full text-[11px] font-bold"
                              style={{ backgroundColor: 'var(--ochre-soft)', color: 'var(--ink)' }}
                            >
                              {note.tag[lang]}
                            </span>
                            <span className="font-hand text-base" style={{ color: 'var(--graphite)' }}>
                              {note.date}
                            </span>
                          </div>
                          <h4 className="font-serif text-lg sm:text-xl font-bold leading-snug">
                            {note.title[lang]}
                          </h4>
                        </div>
                        <span className="font-hand text-3xl font-bold shrink-0" style={{ color: 'var(--vermilion)' }}>
                          {isOpen ? '−' : '+'}
                        </span>
                      </button>

                      {isOpen && (
                        <div
                          className="px-5 pb-5 pt-3 border-t-2 border-dashed space-y-3"
                          style={{
                            borderColor: 'var(--border-soft)',
                            backgroundImage:
                              'repeating-linear-gradient(to bottom, transparent 0px, transparent 29px, var(--border-soft) 29px, var(--border-soft) 30px)',
                          }}
                        >
                          <p className="text-sm sm:text-[15px] leading-[30px]" style={{ color: 'var(--ink)' }}>
                            {note.body[lang]}
                          </p>
                          <div
                            className="inline-block px-3 py-1 rounded-md -rotate-1 font-hand text-lg font-bold"
                            style={{ backgroundColor: 'var(--ochre-soft)', color: 'var(--ink)' }}
                          >
                            ✎ {note.marginTip[lang]}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </PaperReveal>

          {/* 3 Wax-Sealed 3D Flip Credential Postcards */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
              <h3 className="font-hand text-2xl font-bold" style={{ color: 'var(--cobalt)' }}>
                ✦ {copy.sketchpad.cardsHeading}
              </h3>
              <span className="font-hand text-base" style={{ color: 'var(--graphite)' }}>
                {copy.sketchpad.cardsHint}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
              {CREDENTIAL_POSTCARDS.map((card, i) => (
                <PaperReveal key={card.id} delay={i * 75}>
                  <WaxSealedPostcard3D card={card} lang={lang} soundOn={soundOn} />
                </PaperReveal>
              ))}
            </div>
          </div>
        </section>

        {/* ==================================================================
            PAGE 05: SEND A POSTCARD (AIRMAIL 3D + WAX-SEALED LETTER FORM)
            ================================================================== */}
        <section id="postcard" className="scroll-mt-24 pt-20 sm:pt-28 pb-10 max-w-6xl mx-auto px-5 sm:px-8">
          <PaperReveal>
            <div className="max-w-2xl mb-12">
              <span className="font-hand text-xl font-bold" style={{ color: 'var(--vermilion)' }}>
                {copy.postcard.pageNote}
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mt-1">
                {copy.postcard.titlePre}{' '}
                <span className="italic font-semibold" style={{ color: 'var(--vermilion)' }}>
                  {copy.postcard.titleAccent}
                </span>
              </h2>
              <p className="text-sm sm:text-base mt-3 leading-relaxed" style={{ color: 'var(--graphite)' }}>
                {copy.postcard.subtitle}
              </p>
            </div>
          </PaperReveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <PaperReveal className="lg:col-span-5">
              <AirmailPostcard3D
                copy={copy}
                wibTime={wibTime}
                onCopy={handleCopyWithSparkles}
                soundOn={soundOn}
              />
            </PaperReveal>

            <PaperReveal delay={90} className="lg:col-span-7">
              <div className="sketch-card p-6 sm:p-8 lg:p-10 relative" style={{ backgroundColor: 'var(--card-bg)' }}>
                <WashiTape color="vermilion" className="absolute -top-3 left-10 -rotate-2" />

                {planePhase !== 'launched' ? (
                  <form onSubmit={handleLetterSubmit} className="space-y-6">
                    <div className="flex items-center justify-between border-b-2 border-dashed pb-3" style={{ borderColor: 'var(--border-soft)' }}>
                      <span className="font-serif italic text-xl font-semibold">
                        {copy.postcard.letterSalutation}
                      </span>
                      <span className="font-hand text-base" style={{ color: 'var(--graphite)' }}>
                        {copy.postcard.letterDateLabel}
                      </span>
                    </div>

                    {/* Wax-Seal Topic Picker */}
                    <div>
                      <div className="font-hand text-lg font-bold mb-2" style={{ color: 'var(--cobalt)' }}>
                        {copy.postcard.sealPickerLabel}
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {copy.postcard.seals.map((seal, idx) => {
                          const active = selectedSeal === idx;
                          return (
                            <button
                              key={seal}
                              type="button"
                              onClick={() => {
                                playStudioSound(soundOn, 'stamp');
                                setSelectedSeal(idx);
                              }}
                              className="px-3.5 py-1.5 rounded-full border-2 text-xs font-bold transition-all"
                              style={{
                                borderColor: 'var(--ink)',
                                backgroundColor: active ? 'var(--vermilion)' : 'var(--paper-alt)',
                                color: active ? '#FAF6EE' : 'var(--ink)',
                                boxShadow: active ? '3px 3px 0 var(--shadow-hard)' : 'none',
                              }}
                            >
                              ✦ {seal}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block font-hand text-lg font-bold mb-1" style={{ color: 'var(--cobalt)' }}>
                          {copy.postcard.nameLabel}
                        </label>
                        <input
                          type="text"
                          required
                          value={letter.name}
                          onChange={(e) => setLetter((l) => ({ ...l, name: e.target.value }))}
                          placeholder={copy.postcard.namePh}
                          className="ruled-input w-full py-2.5 text-sm sm:text-base"
                          style={{ color: 'var(--ink)' }}
                        />
                      </div>

                      <div>
                        <label className="block font-hand text-lg font-bold mb-1" style={{ color: 'var(--cobalt)' }}>
                          {copy.postcard.emailLabel}
                        </label>
                        <input
                          type="email"
                          required
                          value={letter.email}
                          onChange={(e) => setLetter((l) => ({ ...l, email: e.target.value }))}
                          placeholder={copy.postcard.emailPh}
                          className="ruled-input w-full py-2.5 text-sm sm:text-base"
                          style={{ color: 'var(--ink)' }}
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block font-hand text-lg font-bold mb-1" style={{ color: 'var(--cobalt)' }}>
                        {copy.postcard.msgLabel}
                      </label>
                      <textarea
                        rows={4}
                        required
                        value={letter.message}
                        onChange={(e) => setLetter((l) => ({ ...l, message: e.target.value }))}
                        placeholder={copy.postcard.msgPh}
                        className="ruled-input w-full py-2.5 text-sm sm:text-base resize-none leading-relaxed"
                        style={{ color: 'var(--ink)' }}
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={planePhase === 'folding'}
                      className="sketch-btn w-full py-4 px-6 text-sm sm:text-base font-bold inline-flex items-center justify-center gap-3 disabled:opacity-75"
                      style={{ backgroundColor: 'var(--vermilion)', color: '#FAF6EE' }}
                    >
                      <span>
                        {planePhase === 'folding' ? copy.postcard.sendingBtn : copy.postcard.submitBtn}
                      </span>
                      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M22 2L11 13" />
                        <path d="M22 2L15 22L11 13L2 9L22 2Z" />
                      </svg>
                    </button>
                  </form>
                ) : (
                  <div className="py-10 px-4 text-center flex flex-col items-center justify-center space-y-4">
                    <div className="relative w-36 h-24 flex items-center justify-center">
                      <svg viewBox="0 0 150 90" className="w-full h-full overflow-visible" fill="none">
                        <path
                          d="M 8 78 C 38 74, 54 54, 78 44"
                          stroke="var(--vermilion)"
                          strokeWidth="2.4"
                          strokeDasharray="5 5"
                          strokeLinecap="round"
                        />
                        <g className="animate-plane-glide">
                          <path
                            d="M 56 38 L 126 12 L 90 64 L 78 44 Z"
                            fill="var(--ochre)"
                            stroke="var(--ink)"
                            strokeWidth="2.4"
                            strokeLinejoin="round"
                          />
                          <path d="M 126 12 L 78 44 L 74 58 L 88 48" stroke="var(--ink)" strokeWidth="2.2" strokeLinejoin="round" />
                        </g>
                      </svg>
                    </div>
                    <h3 className="font-serif text-3xl font-bold">{copy.postcard.launchedTitle}</h3>
                    <div
                      className="px-3.5 py-1 rounded-full border-2 font-hand text-base font-bold"
                      style={{ borderColor: 'var(--ink)', backgroundColor: 'var(--ochre-soft)' }}
                    >
                      ✦ {copy.postcard.seals[selectedSeal]}
                    </div>
                    <p className="text-sm max-w-md leading-relaxed" style={{ color: 'var(--graphite)' }}>
                      {copy.postcard.launchedBody}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        playStudioSound(soundOn, 'tap');
                        setPlanePhase('idle');
                        setLetter({ name: '', email: '', message: '' });
                      }}
                      className="sketch-btn mt-2 px-5 py-2.5 text-sm font-bold"
                      style={{ backgroundColor: 'var(--card-bg)', color: 'var(--ink)' }}
                    >
                      {copy.postcard.writeAnother}
                    </button>
                  </div>
                )}
              </div>
            </PaperReveal>
          </div>

          <footer
            className="mt-20 pt-8 border-t-2 border-dashed flex flex-col sm:flex-row items-center justify-between gap-4"
            style={{ borderColor: 'var(--border-soft)' }}
          >
            <p className="font-hand text-xl font-bold text-center sm:text-left" style={{ color: 'var(--graphite)' }}>
              {copy.postcard.colophon}
            </p>
            <button
              type="button"
              onClick={() => scrollToSection('cover')}
              className="sketch-btn px-4 py-2 text-xs font-bold"
              style={{ backgroundColor: 'var(--card-bg)', color: 'var(--ink)' }}
            >
              {copy.postcard.backTop}
            </button>
          </footer>
        </section>
      </main>

      {/* ====================================================================
          FLOATING PAPER BOOKMARK DOCK (CURRENT PAGE 01–05)
          ==================================================================== */}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 px-3 max-w-full">
        <nav
          aria-label="Paper Bookmark Page Switcher"
          className="flex items-center gap-1 sm:gap-1.5 px-2.5 py-2 rounded-full border-2 backdrop-blur-md"
          style={{
            backgroundColor: 'var(--header-bg)',
            borderColor: 'var(--ink)',
            boxShadow: '4px 4px 0 var(--shadow-hard)',
          }}
        >
          <span
            className="hidden sm:inline font-hand text-base font-bold px-2.5 border-r-2 border-dashed"
            style={{ borderColor: 'var(--border-soft)', color: 'var(--vermilion)' }}
          >
            p.0{activeIndex}/05
          </span>
          {copy.nav.map((item) => {
            const active = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className="px-3 py-1.5 rounded-full text-xs font-bold transition-all"
                style={{
                  backgroundColor: active ? 'var(--vermilion)' : 'transparent',
                  color: active ? '#FAF6EE' : 'var(--graphite)',
                }}
              >
                <span className="sm:hidden">{item.num}</span>
                <span className="hidden sm:inline">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* ====================================================================
          TWO-PAGE OPEN SKETCHBOOK MODAL WITH IN-BOOK PAGE TURNING
          ==================================================================== */}
      {openProject && (
        <div
          onClick={() => setOpenProject(null)}
          className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto sketch-card"
            style={{ backgroundColor: 'var(--card-bg)' }}
          >
            {/* Open Book Spine Center Shadow */}
            <div
              aria-hidden="true"
              className="hidden lg:block pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-8 z-10"
              style={{
                background:
                  'linear-gradient(90deg, transparent, rgba(26,24,23,0.14) 48%, rgba(26,24,23,0.22) 50%, rgba(26,24,23,0.12) 52%, transparent)',
              }}
            />

            <button
              type="button"
              onClick={() => {
                playStudioSound(soundOn, 'page');
                setOpenProject(null);
              }}
              aria-label="Close sketchbook modal"
              className="absolute top-4 right-4 z-30 sketch-btn px-3 py-1 text-xs font-bold"
              style={{ backgroundColor: 'var(--paper-alt)', color: 'var(--ink)' }}
            >
              ✕ {copy.works.modal.closeBtn}
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-2">
              {/* LEFT PAGE */}
              <div
                className="p-6 sm:p-8 lg:pr-10 space-y-5 border-b-2 lg:border-b-0 lg:border-r-2 border-dashed"
                style={{ borderColor: 'var(--border-soft)' }}
              >
                <div className="font-hand text-lg font-bold" style={{ color: 'var(--vermilion)' }}>
                  {copy.works.modal.leftPageTag}
                </div>

                <div>
                  <span className="font-hand text-base font-bold" style={{ color: 'var(--cobalt)' }}>
                    {openProject.num} · {openProject.year} · {openProject.badge[lang]}
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold leading-tight mt-1">
                    {openProject.title}
                  </h3>
                </div>

                <div className="aspect-[16/10] rounded-xl border-2 overflow-hidden" style={{ borderColor: 'var(--ink)' }}>
                  <ProjectSketchArtwork id={openProject.id} />
                </div>

                <div>
                  <h4 className="font-serif italic text-xl font-bold mb-1.5">
                    {copy.works.modal.challengeTitle}
                  </h4>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--graphite)' }}>
                    {openProject.challenge[lang]}
                  </p>
                </div>
              </div>

              {/* RIGHT PAGE */}
              <div className="p-6 sm:p-8 lg:pl-10 flex flex-col justify-between space-y-6">
                <div className="space-y-5">
                  <div className="font-hand text-lg font-bold" style={{ color: 'var(--cobalt)' }}>
                    {copy.works.modal.rightPageTag}
                  </div>

                  <div>
                    <h4 className="font-serif italic text-xl font-bold mb-1.5">
                      {copy.works.modal.archTitle}
                    </h4>
                    <p className="text-sm leading-relaxed" style={{ color: 'var(--graphite)' }}>
                      {openProject.architecture[lang]}
                    </p>
                  </div>

                  <div
                    className="p-4 border-2 -rotate-1 shadow-[4px_4px_0_var(--shadow-hard)]"
                    style={{
                      backgroundColor: 'var(--sticky-bg)',
                      borderColor: '#1A1817',
                      color: '#1A1817',
                    }}
                  >
                    <div className="font-hand text-base font-bold uppercase tracking-wider text-[#D94A2B]">
                      ✎ {copy.works.modal.marginTitle}
                    </div>
                    <p className="font-hand text-xl font-bold leading-snug mt-1">
                      “{openProject.handwrittenInsight[lang]}”
                    </p>
                  </div>

                  <div>
                    <div className="font-hand text-lg font-bold mb-2" style={{ color: 'var(--graphite)' }}>
                      {copy.works.modal.stackTitle}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {openProject.stack.map((tech, idx) => (
                        <span
                          key={tech}
                          className="px-3 py-1 rounded-lg border-2 text-xs font-bold"
                          style={{
                            borderColor: 'var(--ink)',
                            backgroundColor: 'var(--paper-alt)',
                            transform: `rotate(${idx % 2 === 0 ? '-1.5deg' : '1.5deg'})`,
                          }}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* In-Book Page Turn + Visit Live Link */}
                <div className="pt-4 border-t-2 border-dashed flex flex-wrap items-center justify-between gap-3" style={{ borderColor: 'var(--border-soft)' }}>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => stepOpenProject(-1)}
                      className="sketch-btn px-3 py-1.5 font-hand text-base font-bold"
                      style={{ backgroundColor: 'var(--paper-alt)', color: 'var(--ink)' }}
                    >
                      {copy.works.modal.prevBook}
                    </button>
                    <button
                      type="button"
                      onClick={() => stepOpenProject(1)}
                      className="sketch-btn px-3 py-1.5 font-hand text-base font-bold"
                      style={{ backgroundColor: 'var(--paper-alt)', color: 'var(--ink)' }}
                    >
                      {copy.works.modal.nextBook}
                    </button>
                  </div>

                  <a
                    href={openProject.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="sketch-btn px-4 py-2 text-xs font-bold inline-flex items-center gap-1.5"
                    style={{ backgroundColor: 'var(--vermilion)', color: '#FAF6EE' }}
                  >
                    <span>{copy.works.modal.visitLink}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          RED INK "COPIED!" RUBBER STAMP SEAL TOAST
          ==================================================================== */}
      {copiedSeal && (
        <div
          className="fixed bottom-20 right-5 z-[110] px-4 py-2.5 border-[2.5px] rounded-xl -rotate-2 shadow-[4px_5px_0_var(--shadow-hard)] flex items-center gap-2.5"
          style={{
            backgroundColor: 'var(--card-bg)',
            borderColor: 'var(--vermilion)',
            color: 'var(--vermilion)',
          }}
        >
          <span className="font-hand text-2xl font-bold leading-none">
            ✦ {copiedSeal.label}
          </span>
          <span className="text-xs font-semibold" style={{ color: 'var(--ink)' }}>
            {copiedSeal.value}
          </span>
        </div>
      )}
    </div>
  );
}