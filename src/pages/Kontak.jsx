import { useEffect, useRef, useState } from "react";
import {
  Sparkles,
  Newspaper,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Calendar,
  X,
  MapPin,
  Mail,
  Clock,
  MessageCircle,
  ExternalLink,
  Copy,
  Check,
  ChevronDown,
  Star,
} from "lucide-react";
import "./Kontak.css";

// Otomatis memuat foto berita dari src/assest atau src/assets jika ada
const beritaImages = import.meta.glob(
  ["../assest/**/*.{png,jpg,jpeg,webp}", "../assets/**/*.{png,jpg,jpeg,webp}"],
  { eager: true, import: "default" },
);

const getNewsImage = (keywords, fallbackUrl) => {
  const match = Object.entries(beritaImages).find(([path]) => {
    const fileName = path.split("/").pop().toLowerCase();
    return keywords.some((kw) => fileName.includes(kw));
  });
  return match ? match[1] : fallbackUrl;
};

// Ikon media sosial inline
function FacebookIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function TikTokIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>
  );
}

const NEWS_LIST = [
  {
    id: "batch-2b",
    tag: "INFO PROGRAM",
    date: "30 Sep 2026",
    title:
      "Penerimaan Peserta Batch 2B LPK Kizuku International Academy Telah Dilaksanakan",
    image: getNewsImage(
      ["batch", "2b"],
      "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=700&q=80",
    ),
    content:
      "Gowa — LPK Kizuku International Academy telah melaksanakan penerimaan peserta baru Batch 2B sebagai bagian dari program persiapan SDM yang ingin berkarier di Jepang melalui jalur Tokutei Ginou dan Program Engineering. Peserta mulai mengikuti pembelajaran bahasa Jepang, kedisiplinan, budaya dan etos kerja Jepang, hingga persiapan menuju proses job matching bersama perusahaan Jepang.",
  },
  {
    id: "tsk-kiss",
    tag: "INFO PROGRAM",
    date: "30 Sep 2026",
    title:
      "Kunjungan TSK Asia Partners dan KISS Japan Indonesia ke LPK Kizuku International Academy",
    image: getNewsImage(
      ["tsk", "kiss"],
      "https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=700&q=80",
    ),
    content:
      "Gowa — LPK Kizuku International Academy menerima kunjungan dari TSK Asia Partners bersama PT KISS Japan Indonesia untuk memperkuat kerja sama dalam pengembangan dan penyaluran SDM Indonesia ke Jepang. Pertemuan ini membahas kesiapan peserta, kebutuhan industri Jepang, serta peluang kerja bagi kandidat Indonesia.",
  },
  {
    id: "macca-nihongo",
    tag: "INFO PROGRAM",
    date: "28 Jul 2026",
    title:
      "LPK Kizuku International Academy Jalin Kerja Sama Strategis dengan LPK MACCA NIHONGO INSPIRASI NUSANTARA",
    image: getNewsImage(
      ["macca"],
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=700&q=80",
    ),
    content:
      "LPK Kizuku International Academy resmi menjalin kerja sama strategis bersama LPK MACCA NIHONGO INSPIRASI NUSANTARA untuk memperluas jaringan pembinaan bahasa Jepang, pertukaran metode pembelajaran, dan penyiapan tenaga kerja Indonesia menuju industri Jepang.",
  },
  {
    id: "mirai-butta",
    tag: "INFO PROGRAM",
    date: "26 Jul 2026",
    title:
      "LPK Kizuku International Academy dan LPK Mirai Butta Toa Perkuat Sinergi dalam Pengembangan SDM",
    image: getNewsImage(
      ["mirai"],
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=700&q=80",
    ),
    content:
      "LPK Kizuku International Academy dan LPK Mirai Butta Toa memperkuat sinergi pengembangan sumber daya manusia berorientasi Jepang guna mencetak kandidat pekerja yang unggul secara bahasa, mental, dan kedisiplinan kerja.",
  },
  {
    id: "putra-sulawesi",
    tag: "INFO PROGRAM",
    date: "26 Jul 2026",
    title:
      "LPK Kizuku International Academy dan LPK Putra Sulawesi Resmi Menjalin Kerja Sama Strategis",
    image: getNewsImage(
      ["putra"],
      "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=700&q=80",
    ),
    content:
      "LPK Kizuku International Academy bersama LPK Putra Sulawesi menjalin kemitraan strategis untuk membuka akses pelatihan bahasa Jepang dan penempatan kerja ke Jepang yang lebih luas bagi generasi muda di wilayah Sulawesi.",
  },
  {
    id: "lpk-aichi",
    tag: "INFO PROGRAM",
    date: "2026",
    title:
      "LPK Kizuku International Academy dan LPK Aichi Jalin Kerja Sama Strategis untuk Perluas Peluang Kerja ke Jepang",
    image: getNewsImage(
      ["aichi"],
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=700&q=80",
    ),
    content:
      "Gowa — LPK Kizuku International Academy resmi menandatangani Nota Kesepahaman (MoU) dengan LPK Aichi dalam upaya memperluas peluang kerja ke Jepang bagi peserta pelatihan melalui sinergi pembinaan yang terarah.",
  },
];

const CONTACT_ITEMS = [
  {
    id: "alamat",
    label: "Alamat",
    value:
      "Jl. Bontotangnga No.47, Paccinongang, Kec. Somba Opu, Kabupaten Gowa, Sulawesi Selatan 90233",
    icon: MapPin,
    copyText:
      "Jl. Bontotangnga No.47, Paccinongang, Kec. Somba Opu, Kabupaten Gowa, Sulawesi Selatan 90233",
  },
  {
    id: "email",
    label: "Email",
    value: "info@kizukuacademy.id",
    href: "mailto:info@kizukuacademy.id",
    icon: Mail,
    copyText: "info@kizukuacademy.id",
  },
  {
    id: "facebook",
    label: "Facebook",
    value: "Kizuku International Academy",
    href: "https://www.facebook.com/search/top?q=Kizuku%20International%20Academy",
    icon: FacebookIcon,
  },
  {
    id: "instagram",
    label: "Instagram",
    value: "@kizuku.academy",
    href: "https://www.instagram.com/kizuku.academy/",
    icon: InstagramIcon,
  },
  {
    id: "tiktok",
    label: "TikTok",
    value: "@kizuku.academy",
    href: "https://www.tiktok.com/@kizuku.academy",
    icon: TikTokIcon,
  },
  {
    id: "jam",
    label: "Jam Operasional",
    value: "Senin – Sabtu, 08.00 – 17.00 WITA",
    icon: Clock,
  },
];

const FAQ_LIST = [
  {
    q: "Apakah harus bisa bahasa Jepang sebelum mendaftar?",
    a: "Tidak harus. Peserta akan dibimbing mulai dari nol (dasar bahasa Jepang, huruf, tata bahasa, hingga percakapan aktif) selama masa pelatihan di LPK Kizuku International Academy.",
  },
  {
    q: "Apakah lulusan baru (fresh graduate) bisa mendaftar?",
    a: "Bisa. Fresh graduate dapat mendaftar selama memenuhi persyaratan usia, jurusan/pendidikan, kesehatan, serta bersedia mengikuti seluruh proses pelatihan dan seleksi.",
  },
  {
    q: "Program apa saja yang tersedia di Kizuku?",
    a: "Kizuku menyediakan persiapan kerja ke Jepang melalui jalur Program Engineer Jepang (untuk lulusan D3/D4/S1 teknik) dan Program Tokutei Ginou / SSW (minimal SMA/SMK), lengkap dengan pelatihan bahasa dan budaya kerja Jepang.",
  },
  {
    q: "Bagaimana cara mendaftar atau berkonsultasi langsung?",
    a: "Kamu bisa klik tombol Chat WhatsApp di halaman ini untuk konsultasi gratis bersama admin, atau datang langsung ke kantor LPK Kizuku International Academy pada jam operasional.",
  },
];

const MAPS_EMBED_URL =
  "https://www.google.com/maps?q=LPK+Kizuku+International+Academy,+Jl.+Bontotangnga+No.47,+Paccinongang,+Somba+Opu,+Gowa&output=embed";

const MAPS_DIRECT_URL =
  "https://www.google.com/maps/search/?api=1&query=LPK+Kizuku+International+Academy+Jl.+Bontotangnga+No.47+Gowa";

export default function Kontak() {
  const [visibleMap, setVisibleMap] = useState({});
  const [copiedId, setCopiedId] = useState(null);
  const [openFaq, setOpenFaq] = useState(0);
  const [activeNews, setActiveNews] = useState(null);

  const pageRef = useRef(null);
  const newsTrackRef = useRef(null);

  // Animasi scroll reveal
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const id = entry.target.getAttribute("data-reveal-id");
          if (!id) return;

          setVisibleMap((prev) => {
            if (prev[id] === entry.isIntersecting) return prev;
            return { ...prev, [id]: entry.isIntersecting };
          });
        });
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -25px 0px",
      },
    );

    const elements = pageRef.current?.querySelectorAll("[data-reveal-id]");
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  // Kunci scroll & tombol Esc saat modal berita terbuka
  useEffect(() => {
    document.body.style.overflow = activeNews ? "hidden" : "";
    const handleEsc = (e) => {
      if (e.key === "Escape") setActiveNews(null);
    };
    if (activeNews) window.addEventListener("keydown", handleEsc);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleEsc);
    };
  }, [activeNews]);

  const scrollNews = (direction) => {
    if (!newsTrackRef.current) return;
    newsTrackRef.current.scrollBy({
      left: direction * 300,
      behavior: "smooth",
    });
  };

  const handleCopy = (e, id, text) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard?.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const isVisible = (id) => (visibleMap[id] ? "is-visible" : "");

  return (
    <main ref={pageRef} className="kontak-wrapper">
      {/* ================= 1. BAGIAN ATAS: UPDATE & INFORMASI TERBARU ================= */}
      <section className="berita-section">
        <div className="berita-container">
          <div
            data-reveal-id="berita-head"
            className={`berita-header kontak-reveal kontak-reveal--up ${isVisible(
              "berita-head",
            )}`}
          >
            <div className="kontak-pill">
              <Newspaper size={13} />
              <span>BERITA TERKINI</span>
            </div>

            <h1 className="berita-title">
              Update &amp; Informasi{" "}
              <span className="kontak-highlight">Terbaru</span>
            </h1>

            <p className="berita-subtitle">
              Tetap update dengan berita, info program, dan kegiatan terbaru LPK
              Kizuku International Academy.
            </p>
          </div>

          <div className="berita-carousel">
            <button
              type="button"
              onClick={() => scrollNews(-1)}
              aria-label="Berita sebelumnya"
              className="berita-nav-btn berita-nav-btn--prev"
            >
              <ChevronLeft size={19} />
            </button>

            <div ref={newsTrackRef} className="berita-track">
              {NEWS_LIST.map((news, idx) => {
                const revealId = `news-${idx}`;
                return (
                  <article
                    key={news.id}
                    data-reveal-id={revealId}
                    style={{ transitionDelay: `${(idx % 4) * 75}ms` }}
                    className={`berita-card kontak-reveal kontak-reveal--up ${isVisible(
                      revealId,
                    )}`}
                  >
                    <div className="berita-thumb">
                      <img src={news.image} alt={news.title} />
                      <span className="berita-date-badge">{news.date}</span>
                    </div>

                    <div className="berita-body">
                      <span className="berita-tag">{news.tag}</span>
                      <h2 className="berita-card-title">{news.title}</h2>

                      <button
                        type="button"
                        onClick={() => setActiveNews(news)}
                        className="berita-read-btn"
                      >
                        <span>Baca Selengkapnya</span>
                        <ArrowRight size={14} />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => scrollNews(1)}
              aria-label="Berita berikutnya"
              className="berita-nav-btn berita-nav-btn--next"
            >
              <ChevronRight size={19} />
            </button>
          </div>
        </div>
      </section>

      {/* ================= 2. HUBUNGI KAMI & GOOGLE MAPS ================= */}
      <section className="kontak-hero-section">
        <div className="kontak-grid">
          {/* Kolom Kiri: Info Kontak */}
          <div>
            <div
              data-reveal-id="kontak-head"
              className={`kontak-reveal kontak-reveal--up ${isVisible(
                "kontak-head",
              )}`}
            >
              <div className="kontak-pill">
                <Sparkles size={13} />
                <span>HUBUNGI KAMI</span>
              </div>

              <h2 className="kontak-title">
                Siap Mulai{" "}
                <span className="kontak-highlight">Perjalananmu?</span>
              </h2>

              <p className="kontak-subtitle">
                Tim kami siap membantu kamu memilih program terbaik, menjawab
                pertanyaan, dan memandu proses pendaftaran dari awal hingga
                akhir.
              </p>
            </div>

            <div className="kontak-list">
              {CONTACT_ITEMS.map((item, idx) => {
                const Icon = item.icon;
                const revealId = `kontak-item-${idx}`;
                const Tag = item.href ? "a" : "div";
                const linkProps = item.href
                  ? {
                      href: item.href,
                      target: item.href.startsWith("http")
                        ? "_blank"
                        : undefined,
                      rel: item.href.startsWith("http")
                        ? "noreferrer"
                        : undefined,
                    }
                  : {};

                return (
                  <Tag
                    key={item.id}
                    {...linkProps}
                    data-reveal-id={revealId}
                    style={{ transitionDelay: `${idx * 65}ms` }}
                    className={`kontak-item kontak-reveal kontak-reveal--left ${isVisible(
                      revealId,
                    )}`}
                  >
                    <div
                      className={`kontak-item-icon kontak-item-icon--${item.id}`}
                    >
                      <Icon size={18} strokeWidth={1.9} />
                    </div>

                    <div className="kontak-item-body">
                      <span className="kontak-item-label">{item.label}</span>
                      <span className="kontak-item-value">{item.value}</span>
                    </div>

                    {item.copyText && (
                      <button
                        type="button"
                        onClick={(e) => handleCopy(e, item.id, item.copyText)}
                        className={`kontak-copy-btn ${
                          copiedId === item.id ? "copied" : ""
                        }`}
                        title="Salin"
                      >
                        {copiedId === item.id ? (
                          <>
                            <Check size={12} />
                            <span>Tersalin</span>
                          </>
                        ) : (
                          <>
                            <Copy size={12} />
                            <span>Salin</span>
                          </>
                        )}
                      </button>
                    )}
                  </Tag>
                );
              })}
            </div>

            <div
              data-reveal-id="kontak-wa"
              className={`kontak-reveal kontak-reveal--up ${isVisible(
                "kontak-wa",
              )}`}
            >
              <a
                href="https://wa.me/6282261888851"
                target="_blank"
                rel="noreferrer"
                className="kontak-wa-btn"
              >
                <MessageCircle size={17} />
                <span>Chat WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Kolom Kanan: Lokasi Kami (Google Maps) */}
          <aside
            data-reveal-id="kontak-map"
            className={`map-card kontak-reveal kontak-reveal--right ${isVisible(
              "kontak-map",
            )}`}
          >
            <div className="map-card-header">
              <div>
                <h2 className="map-card-title">
                  <MapPin size={18} className="map-card-pin" />
                  <span>Lokasi Kami</span>
                </h2>
                <p className="map-card-subtitle">
                  Kunjungi kantor LPK Kizuku International Academy langsung.
                </p>
              </div>

              <span className="map-rating-badge">
                <Star size={12} fill="currentColor" />
                <span>5.0 Maps</span>
              </span>
            </div>

            <div className="map-frame-wrap">
              <iframe
                title="Lokasi LPK Kizuku International Academy"
                src={MAPS_EMBED_URL}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="map-frame"
              />
            </div>

            <div className="map-card-footer">
              <a
                href={MAPS_DIRECT_URL}
                target="_blank"
                rel="noreferrer"
                className="map-open-btn"
              >
                <ExternalLink size={16} />
                <span>Buka di Google Maps</span>
              </a>
            </div>
          </aside>
        </div>
      </section>

      {/* ================= 3. INFORMASI UMUM / FAQ ================= */}
      <section className="faq-section">
        <div
          data-reveal-id="faq-head"
          className={`faq-header kontak-reveal kontak-reveal--up ${isVisible(
            "faq-head",
          )}`}
        >
          <div className="kontak-pill">
            <Sparkles size={13} />
            <span>PUSAT INFORMASI</span>
          </div>
          <h2 className="faq-title">Pertanyaan Umum (FAQ)</h2>
          <p className="faq-subtitle">
            Informasi singkat yang paling sering ditanyakan calon peserta
            seputar pelatihan dan keberangkatan ke Jepang.
          </p>
        </div>

        <div className="faq-list">
          {FAQ_LIST.map((item, idx) => {
            const isOpen = openFaq === idx;
            const revealId = `faq-${idx}`;
            return (
              <div
                key={idx}
                data-reveal-id={revealId}
                style={{ transitionDelay: `${idx * 75}ms` }}
                className={`faq-item kontak-reveal kontak-reveal--up ${isVisible(
                  revealId,
                )} ${isOpen ? "open" : ""}`}
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  className="faq-trigger"
                >
                  <span>{item.q}</span>
                  <ChevronDown size={18} className="faq-chevron" />
                </button>

                <div className="faq-answer-wrap">
                  <div className="faq-answer-inner">
                    <p>{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ================= MODAL DETAIL BERITA ================= */}
      {activeNews && (
        <div
          className="berita-modal-backdrop"
          onClick={() => setActiveNews(null)}
        >
          <div
            className="berita-modal"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
          >
            <button
              type="button"
              onClick={() => setActiveNews(null)}
              aria-label="Tutup berita"
              className="berita-modal-close"
            >
              <X size={18} />
            </button>

            <img
              src={activeNews.image}
              alt={activeNews.title}
              className="berita-modal-img"
            />

            <div className="berita-modal-content">
              <div className="berita-modal-meta">
                <span className="berita-tag">{activeNews.tag}</span>
                <span className="berita-modal-date">
                  <Calendar size={13} />
                  <span>{activeNews.date}</span>
                </span>
              </div>

              <h3 className="berita-modal-title">{activeNews.title}</h3>
              <p className="berita-modal-text">{activeNews.content}</p>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
