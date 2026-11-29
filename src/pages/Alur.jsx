import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import {
  Sparkles,
  ClipboardList,
  ShieldCheck,
  GraduationCap,
  Users,
  PlaneTakeoff,
  ArrowRight,
} from "lucide-react";
import "./Alur.css";

const TIMELINE_STEPS = [
  {
    step: "01",
    category: "pendaftaran",
    label: "Step 01",
    icon: ClipboardList,
    title: "Pendaftaran Online",
    desc: "Calon peserta melakukan pendaftaran dan konsultasi awal terkait program Engineer Jepang.",
  },
  {
    step: "02",
    category: "pendaftaran",
    label: "Step 02",
    icon: ShieldCheck,
    title: "Seleksi Awal",
    desc: "Peserta mengikuti pengecekan persyaratan, kesehatan, usia, pendidikan, dan kesiapan mengikuti pelatihan dan selanjutnya siap mengikuti ujian/tes offline maupun online.",
  },
  {
    step: "03",
    category: "pelatihan",
    label: "Step 03",
    icon: GraduationCap,
    title: "Pelatihan Bahasa Jepang",
    desc: "Pembelajaran bahasa Jepang, budaya kerja, manner, dan kedisiplinan.",
  },
  {
    step: "04",
    category: "keberangkatan",
    label: "Step 04",
    icon: Users,
    title: "Interview Perusahaan Jepang",
    desc: "Setelah mengikuti pelatihan bahasa Jepang dan dinilai siap, peserta akan masuk ke tahap persiapan interview perusahaan Jepang. Pada tahap ini, peserta akan mendapatkan latihan interview terlebih dahulu agar lebih percaya diri saat menghadapi perusahaan. Peserta akan dibimbing mulai dari cara memperkenalkan diri dalam bahasa Jepang, menjawab pertanyaan interview, menjelaskan latar belakang pendidikan atau pengalaman kerja, serta memahami etika saat interview dengan pihak perusahaan Jepang.",
  },
  {
    step: "05",
    category: "keberangkatan",
    label: "Step 05",
    icon: PlaneTakeoff,
    title: "Persiapan Keberangkatan",
    desc: "Setelah peserta dinyatakan lolos interview perusahaan Jepang, peserta akan masuk ke tahap persiapan keberangkatan. Pada tahap ini, peserta akan dibimbing dalam proses kelengkapan dokumen, pengurusan visa, serta persiapan akhir sebelum berangkat ke Jepang. Peserta juga akan mendapatkan arahan mengenai aturan keberangkatan, barang yang perlu disiapkan, etika selama perjalanan, serta gambaran kehidupan awal saat tiba di Jepang. Tahap ini bertujuan agar peserta benar-benar siap secara administrasi, mental, dan sikap sebelum memulai pekerjaan di Jepang.",
    isFinal: true,
  },
];

const FILTERS = [
  { id: "semua", label: "Semua Tahap" },
  { id: "pendaftaran", label: "Pendaftaran & Seleksi" },
  { id: "pelatihan", label: "Pelatihan" },
  { id: "keberangkatan", label: "Interview & Keberangkatan" },
];

export default function Alur() {
  const [filter, setFilter] = useState("semua");
  const [activeStepsMap, setActiveStepsMap] = useState({});
  const [scrollProgress, setScrollProgress] = useState(0);

  const timelineRef = useRef(null);
  const spineRef = useRef(null);

  const visibleSteps =
    filter === "semua"
      ? TIMELINE_STEPS
      : TIMELINE_STEPS.filter((item) => item.category === filter);

  const handleFilterChange = (id) => {
    setActiveStepsMap({});
    setFilter(id);
  };

  useEffect(() => {
    const checkLineTouch = () => {
      if (!timelineRef.current || !spineRef.current) return;

      const spineRect = spineRef.current.getBoundingClientRect();
      if (spineRect.height <= 0) return;

      // Jika sudah mentok paling bawah halaman, pastikan garis penuh 100%
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 12;

      const triggerY = window.innerHeight * 0.66;
      const rawTipY = atBottom ? spineRect.bottom : triggerY;
      const clampedTipY = Math.max(
        spineRect.top,
        Math.min(spineRect.bottom, rawTipY),
      );

      const progressPx = clampedTipY - spineRect.top;
      setScrollProgress((progressPx / spineRect.height) * 100);

      // Cek tiap angka (.alur-marker): muncul jika ujung garis sudah menyentuhnya
      const items = timelineRef.current.querySelectorAll("[data-step]");
      const nextActive = {};

      items.forEach((item) => {
        const stepId = item.getAttribute("data-step");
        const marker = item.querySelector(".alur-marker");
        if (!marker) return;

        const markerRect = marker.getBoundingClientRect();
        const touchPointY = markerRect.top + markerRect.height * 0.3;
        nextActive[stepId] = clampedTipY >= touchPointY;
      });

      setActiveStepsMap((prev) => {
        const prevKeys = Object.keys(prev);
        const nextKeys = Object.keys(nextActive);
        if (
          prevKeys.length === nextKeys.length &&
          nextKeys.every((k) => prev[k] === nextActive[k])
        ) {
          return prev;
        }
        return nextActive;
      });
    };

    const rafId = requestAnimationFrame(checkLineTouch);
    window.addEventListener("scroll", checkLineTouch, { passive: true });
    window.addEventListener("resize", checkLineTouch);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", checkLineTouch);
      window.removeEventListener("resize", checkLineTouch);
    };
  }, [filter]);

  return (
    <main className="alur-wrapper">
      <div className="alur-glow alur-glow--blue" aria-hidden="true" />
      <div className="alur-glow alur-glow--pink" aria-hidden="true" />

      {/* Header */}
      <header className="alur-header">
        <div className="alur-pill">
          <Sparkles size={13} />
          <span>ALUR RESMI</span>
        </div>

        <h1 className="alur-title">
          Timeline Pendaftaran &amp;{" "}
          <span className="highlight">Keberangkatan</span>
        </h1>

        <p className="alur-subtitle">
          Panduan lengkap langkah demi langkah bersama Kizuku International
          Academy, mulai dari pendaftaran online hingga persiapan keberangkatan
          ke Jepang.
        </p>
      </header>

      {/* Filter Tahap */}
      <div className="alur-filters">
        {FILTERS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => handleFilterChange(tab.id)}
            className={`alur-filter-btn ${filter === tab.id ? "active" : ""}`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Timeline Zig-Zag Tersinkron dengan Garis Scroll */}
      <section ref={timelineRef} className="alur-timeline">
        <div ref={spineRef} className="alur-spine" aria-hidden="true">
          <div
            className="alur-spine-progress"
            style={{ height: `${scrollProgress}%` }}
          />
        </div>

        {visibleSteps.map((item, idx) => {
          const Icon = item.icon;
          const sideClass =
            idx % 2 === 0 ? "alur-item--left" : "alur-item--right";
          const isVisible = Boolean(activeStepsMap[item.step]);

          return (
            <div
              key={`${filter}-${item.step}`}
              data-step={item.step}
              className={`alur-item ${sideClass} ${
                item.isFinal ? "alur-item--final" : ""
              } ${isVisible ? "is-visible" : ""}`}
            >
              <div className="alur-marker">{item.step}</div>

              <article className="alur-card">
                <span className="alur-watermark" aria-hidden="true">
                  {item.step}
                </span>

                <div className="alur-card-top">
                  <span className="alur-phase-tag">{item.label}</span>
                  <div className="alur-card-icon">
                    <Icon size={19} strokeWidth={1.9} />
                  </div>
                </div>

                <h2 className="alur-card-title">{item.title}</h2>
                <p className="alur-card-desc">{item.desc}</p>
              </article>
            </div>
          );
        })}
      </section>

      {/* CTA Bawah */}
      <section className="alur-cta-box">
        <h3>Siap Memulai Pendaftaran?</h3>
        <p>
          Konsultasikan kelengkapan syarat dan jadwal kelas terdekat bersama tim
          Kizuku International Academy.
        </p>
        <div className="alur-cta-actions">
          <a
            href="https://wa.me/6281234567890"
            target="_blank"
            rel="noreferrer"
            className="alur-btn-primary"
          >
            Daftar &amp; Konsultasi <ArrowRight size={15} />
          </a>

          <Link to="/Profile" className="alur-btn-secondary">
            Lihat Profil &amp; Keunggulan
          </Link>
        </div>
      </section>
    </main>
  );
}
