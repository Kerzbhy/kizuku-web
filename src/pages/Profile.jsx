import { useEffect, useRef, useState } from "react";
import {
  Sparkles,
  ShieldCheck,
  Globe,
  GraduationCap,
  Briefcase,
  Users,
  PlaneTakeoff,
  ArrowRight,
} from "lucide-react";
import "./Profile.css";

// Otomatis memuat gambar dari folder src/assest atau src/assets
const logoModules = import.meta.glob(
  [
    "../assest/**/*.{png,jpg,jpeg,webp,svg}",
    "../assets/**/*.{png,jpg,jpeg,webp,svg}",
  ],
  { eager: true, import: "default" },
);

const getPartnerLogo = (keywords) => {
  const match = Object.entries(logoModules).find(([path]) => {
    const fileName = path.split("/").pop().toLowerCase();
    return keywords.some((kw) => fileName.includes(kw));
  });
  return match ? match[1] : "";
};

const KEUNGGULAN_LIST = [
  {
    icon: ShieldCheck,
    title: "Program Terarah Menuju Jepang",
    desc: "Kizuku menyediakan program persiapan kerja ke Jepang yang terstruktur dan terarah sesuai kebutuhan industri.",
  },
  {
    icon: Globe,
    title: "Pembelajaran Bahasa Jepang dari Dasar",
    desc: "Peserta dibimbing mulai dari dasar bahasa Jepang Level N5 hingga siap berkomunikasi secara aktif.",
  },
  {
    icon: GraduationCap,
    title: "Dibimbing oleh Sensei Berpengalaman",
    desc: "Proses belajar didampingi langsung oleh pengajar berpengalaman yang memahami budaya dan etos kerja Jepang.",
  },
  {
    icon: Briefcase,
    title: "Persiapan Interview Perusahaan Jepang",
    desc: "Peserta mendapatkan latihan interview, simulasi tanya jawab, hingga pendampingan proses pemberangkatan.",
  },
  {
    icon: Users,
    title: "Pembinaan Budaya dan Manner Jepang",
    desc: "Tidak hanya belajar bahasa, peserta juga dibekali pemahaman tentang budaya kerja, etika, kedisiplinan, dan kebiasaan kehidupan di Jepang.",
  },
  {
    icon: ShieldCheck,
    title: "Lingkungan Belajar yang Mendukung",
    desc: "Dengan suasana belajar yang aktif dan terarah, peserta didorong untuk lebih percaya diri dalam menggunakan bahasa Jepang serta siap menghadapi proses kerja ke Jepang.",
  },
  {
    icon: PlaneTakeoff,
    title: "Fokus pada Kesiapan Peserta",
    desc: "Kizuku tidak hanya menyiapkan peserta untuk lulus ujian, tetapi juga membentuk mental, kedisiplinan, dan kesiapan kerja agar mampu bersaing di dunia kerja Jepang.",
  },
];

const PARTNERSHIP_LIST = [
  {
    name: "Universitas Hasanuddin",
    short: "UNHAS",
    color: "#b91c1c",
    logo: getPartnerLogo(["unhas", "hasanuddin"]),
  },
  {
    name: "Universitas Halu Oleo",
    short: "UHO",
    color: "#1d4ed8",
    logo: getPartnerLogo(["uho", "halu"]),
  },
  {
    name: "Universitas Muslim Indonesia (UMI)",
    short: "UMI",
    color: "#15803d",
    logo: getPartnerLogo(["umi", "muslim"]),
  },
  {
    name: "Universitas Islam Negeri Alauddin Makassar",
    short: "UINAM",
    color: "#047857",
    logo: getPartnerLogo(["uin", "alauddin"]),
  },
  {
    name: "Politeknik Negeri Ujung Pandang",
    short: "PNUP",
    color: "#0284c7",
    logo: getPartnerLogo(["pnup", "ujung"]),
  },
  {
    name: "Universitas Negeri Makassar",
    short: "UNM",
    color: "#d97706",
    logo: getPartnerLogo(["unm", "negeri_makassar", "negeri-makassar"]),
  },
];

// Duplikasi 2x agar looping sambung tanpa putus
const MARQUEE_ITEMS = [...PARTNERSHIP_LIST, ...PARTNERSHIP_LIST];

export default function Profile({ onBackHome }) {
  const [visibleMap, setVisibleMap] = useState({});
  const [failedLogos, setFailedLogos] = useState({});
  const [isDragging, setIsDragging] = useState(false);

  const pageRef = useRef(null);
  const marqueeRef = useRef(null);
  const isPausedRef = useRef(false);
  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const startScrollRef = useRef(0);
  const scrollPosRef = useRef(0);

  // Scroll Reveal Animation untuk section & kartu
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
        threshold: 0.1,
        rootMargin: "0px 0px -30px 0px",
      },
    );

    const elements = pageRef.current?.querySelectorAll("[data-reveal-id]");
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  // Auto-scroll lambat + Drag kiri/kanan pakai mouse
  useEffect(() => {
    let rafId;
    let lastTime = performance.now();
    const speedPxPerSec = 32; // makin kecil = makin lambat

    const tick = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const el = marqueeRef.current;
      if (el && !isPausedRef.current && !isDraggingRef.current) {
        const half = el.scrollWidth / 2;
        if (half > 0) {
          scrollPosRef.current += speedPxPerSec * dt;
          if (scrollPosRef.current >= half) {
            scrollPosRef.current -= half;
          }
          el.scrollLeft = scrollPosRef.current;
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    const handleMouseMove = (e) => {
      if (!isDraggingRef.current || !marqueeRef.current) return;
      e.preventDefault();

      const el = marqueeRef.current;
      const half = el.scrollWidth / 2;
      if (half <= 0) return;

      const walk = e.pageX - startXRef.current;
      let next = startScrollRef.current - walk;

      // Wrap mulus jika digeser jauh ke kiri atau ke kanan
      while (next < 0) {
        next += half;
        startScrollRef.current += half;
      }
      while (next >= half) {
        next -= half;
        startScrollRef.current -= half;
      }

      scrollPosRef.current = next;
      el.scrollLeft = next;
    };

    const handleMouseUp = () => {
      if (!isDraggingRef.current) return;
      isDraggingRef.current = false;
      setIsDragging(false);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, []);

  const handleMouseDown = (e) => {
    if (!marqueeRef.current) return;
    isDraggingRef.current = true;
    setIsDragging(true);
    startXRef.current = e.pageX;
    startScrollRef.current = marqueeRef.current.scrollLeft;
    scrollPosRef.current = marqueeRef.current.scrollLeft;
  };

  const handleTouchStart = () => {
    isPausedRef.current = true;
    if (marqueeRef.current) {
      scrollPosRef.current = marqueeRef.current.scrollLeft;
    }
  };

  const handleTouchEnd = () => {
    if (marqueeRef.current) {
      scrollPosRef.current = marqueeRef.current.scrollLeft;
    }
    isPausedRef.current = false;
  };

  const handleMarqueeScroll = () => {
    if (!marqueeRef.current) return;
    // Sinkronkan posisi saat user geser via touchpad / sentuhan jari
    if (isPausedRef.current && !isDraggingRef.current) {
      scrollPosRef.current = marqueeRef.current.scrollLeft;
    }
  };

  const isVisible = (id) => (visibleMap[id] ? "is-visible" : "");

  return (
    <main ref={pageRef} className="profil-wrapper">
      {/* ================= 1. PROFIL LEMBAGA + VISI & MISI ================= */}
      <section className="profil-hero">
        <div
          data-reveal-id="hero-text"
          className={`reveal reveal-up ${isVisible("hero-text")}`}
        >
          <p className="profil-eyebrow">PROFIL LPK</p>
          <h1 className="profil-heading">
            Tentang <span>Kizuku International Academy</span>
          </h1>
          <p className="profil-lead">
            LPK Kizuku International Academy adalah lembaga pelatihan kerja dan
            pendidikan bahasa Jepang yang berfokus mempersiapkan generasi muda
            Indonesia agar memiliki kompetensi bahasa, keterampilan kerja, serta
            karakter disiplin untuk berkarier secara profesional di Jepang.
          </p>
        </div>

        <div className="visi-misi-grid">
          <div
            data-reveal-id="visi-card"
            className={`visi-misi-card reveal reveal-left ${isVisible(
              "visi-card",
            )}`}
          >
            <h3>Visi Kami</h3>
            <p>
              Menjadi lembaga pelatihan kerja berstandar internasional yang
              melahirkan tenaga kerja terampil, beretika, dan siap bersaing di
              dunia industri Jepang.
            </p>
          </div>

          <div
            data-reveal-id="misi-card"
            className={`visi-misi-card reveal reveal-right ${isVisible(
              "misi-card",
            )}`}
          >
            <h3>Misi Kami</h3>
            <ul>
              <li>
                Menyelenggarakan pembelajaran bahasa Jepang yang intensif dari
                nol.
              </li>
              <li>
                Membentuk mental kerja, kedisiplinan, dan pemahaman budaya
                Jepang.
              </li>
              <li>
                Mendampingi peserta secara transparan dari pelatihan hingga
                penempatan kerja.
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* ================= 2. KENAPA MEMILIH KAMI? ================= */}
      <section className="keunggulan-section">
        <div
          data-reveal-id="keunggulan-head"
          className={`keunggulan-header reveal reveal-up ${isVisible(
            "keunggulan-head",
          )}`}
        >
          <div className="keunggulan-pill">
            <Sparkles size={13} />
            <span>KENAPA MEMILIH KAMI?</span>
          </div>

          <h2 className="keunggulan-title">
            Keunggulan{" "}
            <span className="highlight-blue">Kizuku International Academy</span>
          </h2>

          <p className="keunggulan-subtitle">
            Kami memberikan standar pelatihan dan pelayanan terbaik untuk
            memastikan setiap langkah Anda menuju Jepang berjalan lancar dan
            terjamin.
          </p>
        </div>

        <div className="keunggulan-grid">
          {KEUNGGULAN_LIST.map((item, idx) => {
            const Icon = item.icon;
            const revealId = `keunggulan-${idx}`;
            return (
              <article
                key={idx}
                data-reveal-id={revealId}
                style={{ transitionDelay: `${(idx % 4) * 85}ms` }}
                className={`keunggulan-card reveal reveal-up ${isVisible(
                  revealId,
                )}`}
              >
                <div className="keunggulan-icon-box">
                  <Icon size={24} strokeWidth={1.8} />
                </div>
                <h3 className="keunggulan-card-title">{item.title}</h3>
                <p className="keunggulan-card-desc">{item.desc}</p>
              </article>
            );
          })}
        </div>
      </section>

      {/* ================= 3. PARTNERSHIP (GESER LAMBAT + BISA DI-DRAG) ================= */}
      <section className="partnership-section">
        <div
          data-reveal-id="partner-head"
          className={`partnership-header reveal reveal-up ${isVisible(
            "partner-head",
          )}`}
        >
          <div className="keunggulan-pill">
            <Sparkles size={13} />
            <span>MITRA PENDIDIKAN</span>
          </div>

          <h2 className="partnership-title">
            Partnership <span>Kami</span>
          </h2>

          <p className="partnership-subtitle">
            Kami bekerja sama dengan berbagai institusi pendidikan terkemuka
            untuk memberikan pendidikan terbaik.
          </p>
        </div>

        <div
          ref={marqueeRef}
          data-reveal-id="partner-marquee"
          onMouseDown={handleMouseDown}
          onMouseEnter={() => {
            isPausedRef.current = true;
          }}
          onMouseLeave={() => {
            isPausedRef.current = false;
          }}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onScroll={handleMarqueeScroll}
          className={`partnership-marquee reveal reveal-up ${isVisible(
            "partner-marquee",
          )} ${isDragging ? "is-dragging" : ""}`}
        >
          <div className="partnership-marquee-track">
            {MARQUEE_ITEMS.map((partner, idx) => {
              const showImageLogo = partner.logo && !failedLogos[idx];

              return (
                <div
                  key={idx}
                  title={partner.name}
                  className="partner-logo-card"
                >
                  {showImageLogo ? (
                    <img
                      src={partner.logo}
                      alt={partner.name}
                      draggable={false}
                      onError={() =>
                        setFailedLogos((prev) => ({ ...prev, [idx]: true }))
                      }
                    />
                  ) : (
                    <div
                      className="partner-logo-fallback"
                      style={{ backgroundColor: partner.color }}
                    >
                      {partner.short}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= 4. AJAKAN KONSULTASI ================= */}
      <section
        data-reveal-id="profil-cta"
        className={`profil-cta reveal reveal-scale ${isVisible("profil-cta")}`}
      >
        <p>Siap memulai langkah karier kamu menuju Jepang bersama Kizuku?</p>
        <div className="profil-cta-actions">
          <a
            href="https://wa.me/6281234567890"
            target="_blank"
            rel="noreferrer"
            className="btn-primary-blue"
          >
            Konsultasi Gratis <ArrowRight size={15} />
          </a>

          <button
            type="button"
            onClick={onBackHome}
            className="btn-outline-back"
          >
            Kembali ke Beranda
          </button>
        </div>
      </section>
    </main>
  );
}
