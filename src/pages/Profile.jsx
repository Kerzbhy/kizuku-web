import { useEffect, useRef, useState } from "react";
import {
  Sparkles,
  ShieldCheck,
  Globe,
  GraduationCap,
  Briefcase,
  Users,
  PlaneTakeoff,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
} from "lucide-react";
import "./Profile.css";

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
    banner:
      "https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=700&q=80",
    logo: "", // contoh: "/images/partners/unhas.png"
    desc: "Universitas Hasanuddin merupakan salah satu perguruan tinggi negeri terkemuka di Indonesia Timur yang berlokasi di Makassar dan memiliki berbagai bidang keilmuan.",
  },
  {
    name: "Universitas Halu Oleo",
    short: "UHO",
    color: "#1d4ed8",
    banner:
      "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=700&q=80",
    logo: "", // contoh: "/images/partners/uho.png"
    desc: "Universitas Halu Oleo merupakan salah satu perguruan tinggi negeri terkemuka di Sulawesi Tenggara yang berkomitmen dalam mencetak lulusan berkualitas dan kompeten.",
  },
  {
    name: "Universitas Muslim Indonesia (UMI)",
    short: "UMI",
    color: "#15803d",
    banner:
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=700&q=80",
    logo: "", // contoh: "/images/partners/umi.png"
    desc: "Universitas Muslim Indonesia merupakan salah satu perguruan tinggi swasta terkemuka di Makassar yang memiliki berbagai program studi dan pengembangan karier mahasiswa.",
  },
  {
    name: "Universitas Islam Negeri Alauddin Makassar",
    short: "UINAM",
    color: "#047857",
    banner:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=700&q=80",
    logo: "",
    desc: "Universitas Islam Negeri Alauddin Makassar merupakan perguruan tinggi negeri di Makassar yang aktif mengembangkan pendidikan serta kompetensi lulusan berdaya saing.",
  },
  {
    name: "Politeknik Negeri Ujung Pandang",
    short: "PNUP",
    color: "#0284c7",
    banner:
      "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=700&q=80",
    logo: "",
    desc: "Politeknik Negeri Ujung Pandang merupakan perguruan tinggi vokasi negeri di Makassar yang fokus pada pengembangan keterampilan teknis sesuai kebutuhan industri.",
  },
  {
    name: "Universitas Negeri Makassar",
    short: "UNM",
    color: "#d97706",
    banner:
      "https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=700&q=80",
    logo: "",
    desc: "Universitas Negeri Makassar merupakan salah satu perguruan tinggi negeri di Sulawesi Selatan dengan berbagai program studi dan pembinaan SDM unggul.",
  },
];

export default function Profile({ onBackHome }) {
  const [visibleMap, setVisibleMap] = useState({});
  const [failedLogos, setFailedLogos] = useState({});
  const pageRef = useRef(null);
  const partnerTrackRef = useRef(null);

  // Scroll Reveal Animation untuk semua elemen [data-reveal-id]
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
      }
    );

    const elements = pageRef.current?.querySelectorAll("[data-reveal-id]");
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const scrollPartners = (direction) => {
    if (!partnerTrackRef.current) return;
    partnerTrackRef.current.scrollBy({
      left: direction * 362,
      behavior: "smooth",
    });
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
              "visi-card"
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
              "misi-card"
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
            "keunggulan-head"
          )}`}
        >
          <div className="keunggulan-pill">
            <Sparkles size={13} />
            <span>KENAPA MEMILIH KAMI?</span>
          </div>

          <h2 className="keunggulan-title">
            Keunggulan{" "}
            <span className="highlight-blue">
              Kizuku International Academy
            </span>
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
                  revealId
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

      {/* ================= 3. PARTNERSHIP CAROUSEL ================= */}
      <section className="partnership-section">
        <div
          data-reveal-id="partner-head"
          className={`partnership-header reveal reveal-up ${isVisible(
            "partner-head"
          )}`}
        >
          <h2 className="partnership-title">Partnership</h2>
          <p className="partnership-subtitle">
            Kami bekerja sama dengan berbagai institusi pendidikan terkemuka
            untuk memberikan pendidikan terbaik.
          </p>
        </div>

        <div className="partnership-carousel">
          <button
            type="button"
            onClick={() => scrollPartners(-1)}
            aria-label="Geser partner ke kiri"
            className="partner-nav-btn partner-nav-btn--prev"
          >
            <ChevronLeft size={20} />
          </button>

          <div ref={partnerTrackRef} className="partnership-track">
            {PARTNERSHIP_LIST.map((partner, idx) => {
              const revealId = `partner-${idx}`;
              const showImageLogo = partner.logo && !failedLogos[idx];

              return (
                <article
                  key={idx}
                  data-reveal-id={revealId}
                  style={{ transitionDelay: `${(idx % 3) * 90}ms` }}
                  className={`partner-card reveal reveal-up ${isVisible(
                    revealId
                  )}`}
                >
                  <div className="partner-banner">
                    <img src={partner.banner} alt={partner.name} />
                  </div>

                  <div className="partner-logo-box">
                    {showImageLogo ? (
                      <img
                        src={partner.logo}
                        alt={`Logo ${partner.name}`}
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

                  <div className="partner-body">
                    <h3 className="partner-name">{partner.name}</h3>
                    <div className="partner-accent-line" />
                    <p className="partner-desc">{partner.desc}</p>
                  </div>
                </article>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => scrollPartners(1)}
            aria-label="Geser partner ke kanan"
            className="partner-nav-btn partner-nav-btn--next"
          >
            <ChevronRight size={20} />
          </button>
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