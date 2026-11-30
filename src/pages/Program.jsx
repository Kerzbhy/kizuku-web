import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import {
  Sparkles,
  Briefcase,
  Award,
  CheckCircle2,
  ArrowRight,
  BookOpen,
  Users,
  GraduationCap,
  FileText,
  Calendar,
  Clock,
  X,
} from "lucide-react";
import "./Program.css";

// Otomatis memuat gambar program dari src/assest atau src/assets jika tersedia
const programImages = import.meta.glob(
  ["../assest/**/*.{png,jpg,jpeg,webp}", "../assets/**/*.{png,jpg,jpeg,webp}"],
  { eager: true, import: "default" },
);

const getProgramImage = (keywords, fallbackUrl) => {
  const match = Object.entries(programImages).find(([path]) => {
    const fileName = path.split("/").pop().toLowerCase();
    return keywords.some((kw) => fileName.includes(kw));
  });
  return match ? match[1] : fallbackUrl;
};

const PROGRAMS = [
  {
    id: "engineer",
    filterKey: "engineer",
    revealDir: "program-reveal--left",
    badge: "Jalur Profesional • D3 / S1",
    highlightBadge: "Gaji 20–35 Jt/bln",
    statusLabel: "Pendaftaran Dibuka",
    batch: "Batch 3",
    openFrom: "16 Nov 2026",
    openUntil: "03 Des 2026",
    duration: "Pelatihan 6 Bulan",
    icon: Briefcase,
    title: "Program Engineer Jepang",
    banner: getProgramImage(
      ["engineer", "gijinkoku", "teknik"],
      "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&q=80",
    ),
    desc: "Program persiapan kerja profesional di perusahaan Jepang bagi lulusan D3, D4, maupun S1 jurusan Teknik yang ingin mengembangkan karier sebagai Engineer resmi (Visa Gijinkoku).",
    points: [
      "Terbuka untuk lulusan D3 / D4 / S1 Teknik & IT",
      "Usia maksimal 28 tahun dan sehat jasmani rohani",
      "Pembinaan bahasa Jepang + latihan interview user Jepang",
      "Status karyawan profesional dengan peluang kontrak panjang",
    ],
    tagsLabel: "Bidang Teknik yang Dibutuhkan",
    tags: [
      "Teknik Sipil",
      "Arsitektur",
      "Teknik Mesin",
      "Teknik Elektro",
      "Informatika / IT",
    ],
    requirements: [
      "Lulusan minimal D3 / D4 / S1 bidang Teknik / Sains / IT",
      "Usia maksimal 28 tahun saat mendaftar",
      "Memiliki motivasi tinggi belajar bahasa & budaya kerja Jepang",
      "Siap mengikuti seleksi administrasi, kesehatan (MCU), dan interview",
    ],
    benefits: [
      "Pendampingan penyusunan CV Jepang (Rirekisho) & simulasi Mensetsu",
      "Akses matching langsung dengan perusahaan teknik di Jepang",
      "Pengurusan dokumen CoE hingga visa kerja Engineer resmi",
    ],
  },
  {
    id: "tg",
    filterKey: "tg",
    revealDir: "program-reveal--right",
    badge: "Jalur Keterampilan • SMA / SMK",
    highlightBadge: "Specified Skilled Worker",
    statusLabel: "Pendaftaran Dibuka",
    batch: "Batch 3",
    openFrom: "16 Nov 2026",
    openUntil: "03 Des 2026",
    duration: "Pelatihan 5 Bulan",
    icon: Award,
    title: "Program Tokutei Ginou (TG)",
    banner: getProgramImage(
      ["tokutei", "tg", "ssw"],
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=800&q=80",
    ),
    desc: "Program resmi pemerintah Jepang (Visa SSW / Tokutei Ginou) bagi lulusan SMA/SMK/Sederajat yang dibimbing dari nol mulai bahasa Jepang, persiapan ujian skill, hingga siap kerja di Jepang.",
    points: [
      "Pendidikan minimal SMA / SMK / Sederajat",
      "Belajar bahasa Jepang dari nol hingga target JFT-Basic A2 / N4",
      "Simulasi ujian sertifikasi skill SSW sesuai sektor pilihan",
      "Pendampingan interview perusahaan, CoE, visa & keberangkatan",
    ],
    tagsLabel: "Pilihan Sektor Kerja Populer",
    tags: [
      "Manufaktur",
      "Kaigo (Caregiver)",
      "Konstruksi",
      "Pengolahan Makanan",
      "Pertanian",
      "Perhotelan",
    ],
    requirements: [
      "Pendidikan minimal SMA / SMK / MA / Sederajat (atau D3/S1 semua jurusan)",
      "Usia minimal 18 tahun (sehat fisik, tidak bertato/tindik, bebas buta warna)",
      "Bersedia mengikuti pelatihan intensif bahasa Jepang & manner kerja",
      "Terbuka bagi pemula maupun eks-peserta magang Jepang",
    ],
    benefits: [
      "Bimbingan intensif lulus JFT-Basic A2 / JLPT N4 dan ujian skill SSW",
      "Pembinaan kedisiplinan, mental kerja, dan etika budaya Jepang",
      "Gaji & fasilitas kerja setara tenaga kerja lokal Jepang sesuai sektor",
    ],
  },
];

const PREP_PILLARS = [
  {
    icon: GraduationCap,
    title: "Pembelajaran Bahasa Jepang",
    desc: "Dibimbing bertahap dari pengenalan huruf hingga percakapan aktif & kesiapan ujian resmi.",
  },
  {
    icon: FileText,
    title: "Pelatihan Interview & Dokumen",
    desc: "Latihan tanya jawab interview perusahaan Jepang serta pendampingan lengkap berkas visa.",
  },
  {
    icon: Users,
    title: "Pembinaan Budaya Kerja Jepang",
    desc: "Pembentukan kedisiplinan, etos kerja, dan manner kehidupan sehari-hari di Jepang.",
  },
];

const COMPARE_ROWS = [
  {
    label: "Pendidikan Minimal",
    engineer: "D3 / D4 / S1 Teknik",
    tg: "SMA / SMK / Sederajat",
  },
  {
    label: "Batas Usia",
    engineer: "Maksimal 28 tahun",
    tg: "Minimal 18 tahun",
  },
  {
    label: "Jenis Visa Resmi",
    engineer: "Engineer / Gijinkoku",
    tg: "Tokutei Ginou (SSW)",
  },
  {
    label: "Fokus Pelatihan",
    engineer: "Bahasa (N3) + Interview Teknik",
    tg: "Bahasa (JFT/N4) + Ujian Skill",
  },
  {
    label: "Cocok Untuk",
    engineer: "Lulusan Teknik & IT",
    tg: "Pemula & Berbagai Sektor",
  },
];

export default function Program() {
  const [filter, setFilter] = useState("semua");
  const [visibleMap, setVisibleMap] = useState({});
  const [activeProgram, setActiveProgram] = useState(null);
  const pageRef = useRef(null);

  const visiblePrograms =
    filter === "semua"
      ? PROGRAMS
      : PROGRAMS.filter((p) => p.filterKey === filter);

  // Scroll Reveal Animation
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
  }, [filter]);

  // Kunci scroll & tombol Esc saat modal terbuka
  useEffect(() => {
    document.body.style.overflow = activeProgram ? "hidden" : "";
    const handleEsc = (e) => {
      if (e.key === "Escape") setActiveProgram(null);
    };
    if (activeProgram) window.addEventListener("keydown", handleEsc);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleEsc);
    };
  }, [activeProgram]);

  const isVisible = (id) => (visibleMap[id] ? "is-visible" : "");

  return (
    <main ref={pageRef} className="program-wrapper">
      {/* ================= 1. HEADER & 2 KARTU PROGRAM TERPISAH ================= */}
      <section className="program-hero-section">
        <div className="program-container">
          <header
            data-reveal-id="prog-head"
            className={`program-header program-reveal program-reveal--up ${isVisible(
              "prog-head",
            )}`}
          >
            <div className="program-pill">
              <Sparkles size={13} />
              <span>PROGRAM PELATIHAN</span>
            </div>

            <h1 className="program-title">
              Pilih Program{" "}
              <span className="program-highlight">
                Yang Tepat Untuk Kariermu
              </span>
            </h1>

            <p className="program-subtitle">
              Dari pemula hingga profesional, kami siapkan jalur pelatihan
              terstruktur yang mengantarkan kamu ke Jepang.
            </p>
          </header>

          {/* Filter Cepat */}
          <div className="program-filters">
            <button
              type="button"
              onClick={() => setFilter("semua")}
              className={`program-filter-btn ${
                filter === "semua" ? "active" : ""
              }`}
            >
              Semua Program (2)
            </button>
            <button
              type="button"
              onClick={() => setFilter("engineer")}
              className={`program-filter-btn ${
                filter === "engineer" ? "active" : ""
              }`}
            >
              Program Engineer
            </button>
            <button
              type="button"
              onClick={() => setFilter("tg")}
              className={`program-filter-btn ${filter === "tg" ? "active" : ""}`}
            >
              Tokutei Ginou (TG)
            </button>
          </div>

          {/* 2 Kartu Program Terpisah */}
          <div
            className={`program-grid ${
              visiblePrograms.length === 1 ? "program-grid--single" : ""
            }`}
          >
            {visiblePrograms.map((prog) => {
              const Icon = prog.icon;
              const revealId = `prog-card-${prog.id}`;

              return (
                <article
                  key={prog.id}
                  data-reveal-id={revealId}
                  className={`program-card program-reveal ${prog.revealDir} ${isVisible(
                    revealId,
                  )}`}
                >
                  <div className="program-banner">
                    <img src={prog.banner} alt={prog.title} />
                    <div className="program-banner-overlay" />
                    <div className="program-banner-badges">
                      <span className="program-type-badge">
                        <Icon size={12} />
                        <span>{prog.badge}</span>
                      </span>
                      <span className="program-salary-badge">
                        {prog.highlightBadge}
                      </span>
                    </div>
                  </div>

                  <div className="program-body">
                    <h2 className="program-card-title">{prog.title}</h2>
                    <p className="program-card-desc">{prog.desc}</p>

                    <ul className="program-points">
                      {prog.points.map((pt, idx) => (
                        <li key={idx}>
                          <CheckCircle2
                            size={16}
                            className="program-point-icon"
                          />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>

                    <p className="program-tags-label">{prog.tagsLabel}</p>
                    <div className="program-tags">
                      {prog.tags.map((tag, idx) => (
                        <span key={idx} className="program-tag">
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Status Pendaftaran (Buka Dari & Sampai) */}
                    <div className="program-status-box">
                      <div className="program-status-top">
                        <span className="program-status-live">
                          <span className="status-pulse-dot" />
                          <span>{prog.statusLabel}</span>
                        </span>
                        <span className="program-status-batch">
                          {prog.batch}
                        </span>
                      </div>

                      <div className="program-status-dates">
                        <span>
                          <Calendar size={13} />
                          <span>
                            Buka: <strong>{prog.openFrom}</strong> –{" "}
                            <strong>{prog.openUntil}</strong>
                          </span>
                        </span>
                        <span>
                          <Clock size={13} />
                          <span>{prog.duration}</span>
                        </span>
                      </div>
                    </div>

                    <div className="program-actions">
                      <Link
                        to={`/daftar/${prog.id}`}
                        className="program-btn-primary"
                      >
                        <span>Daftar Program Ini</span>
                        <ArrowRight size={15} />
                      </Link>

                      <button
                        type="button"
                        onClick={() => setActiveProgram(prog)}
                        className="program-btn-detail"
                      >
                        <BookOpen size={15} />
                        <span>Lihat Syarat</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= 2. PERSIAPAN BERSAMA KIZUKU ================= */}
      <section className="prep-section">
        <div
          data-reveal-id="prep-head"
          className={`prep-header program-reveal program-reveal--up ${isVisible(
            "prep-head",
          )}`}
        >
          <div className="program-pill">
            <Sparkles size={13} />
            <span>PERSIAPAN BERSAMA KIZUKU</span>
          </div>
          <h2 className="prep-title">Pembinaan Terstruktur dari Nol</h2>
          <p className="prep-subtitle">
            Baik jalur Engineer maupun Tokutei Ginou akan mendapatkan 3 pilar
            pembinaan utama sebelum berangkat ke Jepang.
          </p>
        </div>

        <div className="prep-grid">
          {PREP_PILLARS.map((item, idx) => {
            const Icon = item.icon;
            const revealId = `prep-${idx}`;
            return (
              <div
                key={idx}
                data-reveal-id={revealId}
                style={{ transitionDelay: `${idx * 85}ms` }}
                className={`prep-card program-reveal program-reveal--up ${isVisible(
                  revealId,
                )}`}
              >
                <div className="prep-icon">
                  <Icon size={24} strokeWidth={1.8} />
                </div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ================= 3. PERBANDINGAN SINGKAT ================= */}
      <section
        data-reveal-id="compare-box"
        className={`compare-section program-reveal program-reveal--up ${isVisible(
          "compare-box",
        )}`}
      >
        <div className="compare-header">
          <h2>Perbandingan Engineer vs Tokutei Ginou (TG)</h2>
          <p>
            Cek perbedaan jalur agar kamu lebih mudah memilih program sesuai
            latar belakang pendidikan.
          </p>
        </div>

        <div className="compare-table-wrap">
          <table className="compare-table">
            <thead>
              <tr>
                <th>Aspek</th>
                <th>Engineer</th>
                <th>Tokutei Ginou (TG)</th>
              </tr>
            </thead>
            <tbody>
              {COMPARE_ROWS.map((row, idx) => (
                <tr key={idx}>
                  <td className="compare-label">{row.label}</td>
                  <td>{row.engineer}</td>
                  <td>{row.tg}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ================= MODAL DETAIL SYARAT PROGRAM ================= */}
      {activeProgram && (
        <div
          className="program-modal-backdrop"
          onClick={() => setActiveProgram(null)}
        >
          <div
            className="program-modal"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
          >
            <button
              type="button"
              onClick={() => setActiveProgram(null)}
              aria-label="Tutup detail"
              className="program-modal-close"
            >
              <X size={18} />
            </button>

            <span className="program-pill">{activeProgram.badge}</span>
            <h3>{activeProgram.title}</h3>
            <p className="program-modal-intro">{activeProgram.desc}</p>

            <p className="program-modal-sub">Persyaratan Umum</p>
            <ul className="program-modal-list">
              {activeProgram.requirements.map((req, idx) => (
                <li key={idx}>{req}</li>
              ))}
            </ul>

            <p className="program-modal-sub">Fasilitas &amp; Pendampingan</p>
            <ul className="program-modal-list">
              {activeProgram.benefits.map((ben, idx) => (
                <li key={idx}>{ben}</li>
              ))}
            </ul>

            <div className="program-actions">
              <Link
                to={`/daftar?program=${activeProgram.id}`}
                onClick={() => setActiveProgram(null)}
                className="program-btn-primary"
              >
                <span>Daftar Program Ini</span>
                <ArrowRight size={15} />
              </Link>

              <Link
                to="/alur"
                onClick={() => setActiveProgram(null)}
                className="program-btn-detail"
              >
                <span>Lihat Alur Pendaftaran</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
