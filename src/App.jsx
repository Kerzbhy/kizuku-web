import { useEffect, useRef, useState } from "react";
import { Routes, Route, Link, useNavigate, useLocation } from "react-router";
import {
  ChevronDown,
  Moon,
  Sun,
  Menu,
  X,
  BookOpen,
  Compass,
  Building2,
  Image,
  Phone,
  ArrowRight,
} from "lucide-react";
import Profile from "./pages/Profile";
import Alur from "./pages/Alur";
import Kontak from "./pages/Kontak";
import Program from "./pages/Program";
import Daftar from "./pages/Daftar";
import "./App.css";

const HOME_STATS = [
  { value: "100", accent: "+", label: "Alumni Ditempatkan" },
  { value: "87", accent: "%", label: "Tingkat Keberhasilan" },
  { value: "1", accent: "+", label: "Tahun Pengalaman" },
  { value: "2", accent: "", label: "Program Tersedia" },
];

const LANG_OPTIONS = [
  { code: "id", label: "ID", title: "Bahasa Indonesia" },
  { code: "en", label: "EN", title: "English" },
  { code: "jp", label: "JP", title: "日本語" },
];

const COLLAGE_SLOTS = [
  // Slot 1: Kiri Atas
  [
    {
      src: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&q=80",
      alt: "Pelatihan Kelas Bahasa Jepang",
    },
    {
      src: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=600&q=80",
      alt: "Pembelajaran di Kizuku Academy",
    },
    {
      src: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=600&q=80",
      alt: "Diskusi Persiapan Kerja Jepang",
    },
  ],
  // Slot 2: Kanan Atas
  [
    {
      src: "https://images.unsplash.com/photo-1528164344705-47542687000d?w=600&q=80",
      alt: "Gunung Fuji Jepang",
    },
    {
      src: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=600&q=80",
      alt: "Suasana Jepang",
    },
    {
      src: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=600&q=80",
      alt: "Kota Tokyo Jepang",
    },
  ],
  // Slot 3: Bawah Lebar
  [
    {
      src: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=900&q=80",
      alt: "Siswa Kizuku International Academy",
    },
    {
      src: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=900&q=80",
      alt: "Kerja Tim & Budaya Kerja",
    },
    {
      src: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=900&q=80",
      alt: "Orientasi Peserta Kizuku",
    },
  ],
];

function HomeCollage() {
  const [indices, setIndices] = useState([0, 0, 0]);
  const hoveredSlotRef = useRef(null);

  useEffect(() => {
    const intervals = [4200, 5400, 6600];
    const timers = intervals.map((ms, slotIdx) =>
      setInterval(() => {
        if (hoveredSlotRef.current === slotIdx) return;
        setIndices((prev) => {
          const next = [...prev];
          next[slotIdx] = (next[slotIdx] + 1) % COLLAGE_SLOTS[slotIdx].length;
          return next;
        });
      }, ms),
    );

    return () => timers.forEach(clearInterval);
  }, []);

  const handleNext = (slotIdx) => {
    setIndices((prev) => {
      const next = [...prev];
      next[slotIdx] = (next[slotIdx] + 1) % COLLAGE_SLOTS[slotIdx].length;
      return next;
    });
  };

  return (
    <section className="home-collage">
      <div className="collage-grid">
        {COLLAGE_SLOTS.map((photos, slotIdx) => {
          const isWide = slotIdx === 2;
          return (
            <div
              key={slotIdx}
              onClick={() => handleNext(slotIdx)}
              onMouseEnter={() => {
                hoveredSlotRef.current = slotIdx;
              }}
              onMouseLeave={() => {
                hoveredSlotRef.current = null;
              }}
              title="Klik untuk ganti foto"
              className={`collage-item ${
                isWide ? "collage-item--wide" : "collage-item--portrait"
              }`}
            >
              {photos.map((photo, photoIdx) => (
                <img
                  key={photo.src}
                  src={photo.src}
                  alt={photo.alt}
                  className={indices[slotIdx] === photoIdx ? "is-active" : ""}
                />
              ))}
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default function App() {
  const [lang, setLang] = useState(
    () => localStorage.getItem("kizuku-lang") || "id",
  );
  const [isDark, setIsDark] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [showNavbar, setShowNavbar] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showIntro, setShowIntro] = useState(true);
  const [introClosing, setIntroClosing] = useState(false);
  const [now, setNow] = useState(new Date());

  const lastScrollY = useRef(0);
  const navigate = useNavigate();
  const location = useLocation();

  // Terjemahkan seluruh halaman otomatis tanpa refresh browser
  const handleLangChange = (code) => {
    if (code === lang) return;

    setLang(code);
    localStorage.setItem("kizuku-lang", code);

    const host = window.location.hostname;

    if (code === "id") {
      document.cookie =
        "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
      if (host !== "localhost") {
        document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=${host};`;
        document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=.${host};`;
      }

      let restoreBtn = document.querySelector('[id$=".restore"]');
      if (!restoreBtn) {
        try {
          const bannerFrame = document.querySelector(
            "iframe.goog-te-banner-frame, iframe.VIpgJd-ZVi9od-ORHb-OEVmcd",
          );
          restoreBtn =
            bannerFrame?.contentDocument?.querySelector('[id$=".restore"]') ||
            null;
        } catch {
          restoreBtn = null;
        }
      }

      if (restoreBtn) {
        restoreBtn.click();
        return;
      }

      const combo = document.querySelector(".goog-te-combo");
      if (combo) {
        const hasIdOption = Array.from(combo.options).some(
          (opt) => opt.value === "id",
        );
        combo.value = hasIdOption ? "id" : "";
        combo.dispatchEvent(new Event("change"));
      }
      return;
    }

    const googleCode = code === "jp" ? "ja" : code;
    const cookieVal = `/id/${googleCode}`;
    document.cookie = `googtrans=${cookieVal}; path=/;`;
    if (host !== "localhost") {
      document.cookie = `googtrans=${cookieVal}; path=/; domain=${host};`;
      document.cookie = `googtrans=${cookieVal}; path=/; domain=.${host};`;
    }

    const triggerCombo = (attempt = 0) => {
      const combo = document.querySelector(".goog-te-combo");
      if (combo) {
        combo.value = googleCode;
        combo.dispatchEvent(new Event("change"));
      } else if (attempt < 15) {
        setTimeout(() => triggerCombo(attempt + 1), 150);
      }
    };

    triggerCombo();
  };

  // Jalankan animasi intro logo setiap kali website dibuka/refresh
  useEffect(() => {
    const closeTimer = setTimeout(() => setIntroClosing(true), 1450);
    const hideTimer = setTimeout(() => setShowIntro(false), 1950);
    return () => {
      clearTimeout(closeTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  // Otomatis tutup dropdown/drawer & reset navbar saat pindah halaman
  useEffect(() => {
    setOpenDropdown(false);
    setMobileMenu(false);
    setShowNavbar(true);
    lastScrollY.current = 0;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.pathname]);

  // Deteksi arah scroll: ke bawah sembunyi, ke atas sedikit langsung muncul
  useEffect(() => {
    const handleScroll = () => {
      const currentY = Math.max(0, window.scrollY);
      setIsScrolled(currentY > 16);

      if (mobileMenu || openDropdown || currentY <= 80) {
        setShowNavbar(true);
        lastScrollY.current = currentY;
        return;
      }

      const diff = currentY - lastScrollY.current;

      if (diff > 6) {
        setShowNavbar(false);
        lastScrollY.current = currentY;
      } else if (diff < -3) {
        setShowNavbar(true);
        lastScrollY.current = currentY;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [mobileMenu, openDropdown]);

  // Kunci scroll body saat intro tampil atau side drawer mobile terbuka
  useEffect(() => {
    document.body.style.overflow = mobileMenu || showIntro ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenu, showIntro]);

  // Update jam setiap detik
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const dateStr = now
    .toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    })
    .toUpperCase();

  const timeStr = now.toLocaleTimeString("en-GB", {
    hour12: false,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  return (
    <div
      className={`${isDark ? "page dark" : "page"} ${
        showIntro && !introClosing ? "intro-active" : ""
      }`}
    >
      {/* ================= INTRO SPLASH LOGO ================= */}
      {showIntro && (
        <div
          className={`intro-screen ${introClosing ? "is-closing" : ""}`}
          aria-hidden="true"
        >
          <div className="intro-glow" />
          <div className="intro-logo-wrap">
            <img
              src="/images/logo-kizuku.png"
              alt="Kizuku International Academy"
              className="intro-logo"
            />
          </div>
        </div>
      )}

      {/* ================= NAVBAR ================= */}
      <header
        className={`navbar ${!showNavbar ? "navbar--hidden" : ""} ${
          isScrolled ? "navbar--scrolled" : ""
        }`}
      >
        <Link to="/" title="Kembali ke Beranda" className="brand-link">
          <img
            src="/images/logo-kizuku.png"
            alt="Kizuku International Academy"
            className="brand-logo"
          />
        </Link>

        {/* Menu Tengah Desktop */}
        <nav className="nav-center">
          <Link to="/program" className="nav-link">
            Program
          </Link>
          <Link to="/alur" className="nav-link">
            Alur Pendaftaran
          </Link>

          <div className="dropdown">
            <button
              type="button"
              onClick={() => setOpenDropdown(!openDropdown)}
              className="dropdown-trigger"
            >
              Tentang <ChevronDown size={14} />
            </button>

            {openDropdown && (
              <div className="dropdown-menu">
                <Link to="/Profile" className="dropdown-item">
                  Profil LPK
                </Link>
                <Link to="/galeri" className="dropdown-item">
                  Galeri Kegiatan
                </Link>
                <Link to="/kontak" className="dropdown-item">
                  Informasi &amp; Kontak
                </Link>
              </div>
            )}
          </div>
        </nav>

        {/* Tombol Kanan: Konsultasi | ID/EN/JP | Mode Malam */}
        <div className="nav-actions">
          <a
            href="https://wa.me/6282261888851"
            target="_blank"
            rel="noreferrer"
            className="btn-pill"
          >
            Konsultasi
          </a>

          <div
            className="lang-switcher notranslate"
            translate="no"
            role="group"
            aria-label="Pilih Bahasa"
          >
            {LANG_OPTIONS.map((item) => (
              <button
                key={item.code}
                type="button"
                title={item.title}
                onClick={() => handleLangChange(item.code)}
                className={`lang-btn ${lang === item.code ? "active" : ""}`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setIsDark(!isDark)}
            aria-label="Toggle theme"
            className="btn-circle"
          >
            {isDark ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenu(true)}
            aria-label="Buka menu"
            className="btn-mobile-menu"
          >
            <Menu size={16} />
          </button>
        </div>
      </header>

      {/* ================= SIDE DRAWER MOBILE BERANIMASI ================= */}
      <div
        className={`mobile-backdrop ${mobileMenu ? "open" : ""}`}
        onClick={() => setMobileMenu(false)}
        aria-hidden="true"
      />

      <aside
        className={`mobile-drawer ${mobileMenu ? "open" : ""}`}
        aria-label="Menu Mobile"
      >
        <div className="mobile-drawer-header">
          <Link
            to="/"
            onClick={() => setMobileMenu(false)}
            className="mobile-drawer-brand"
          >
            <img
              src="/images/logo-kizuku.png"
              alt="Kizuku International Academy"
              className="mobile-drawer-logo"
            />
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenu(false)}
            aria-label="Tutup menu"
            className="btn-circle"
          >
            <X size={16} />
          </button>
        </div>

        <nav className="mobile-drawer-nav">
          <Link
            to="/program"
            className={`mobile-drawer-link ${
              location.pathname === "/program" ? "active" : ""
            }`}
          >
            <BookOpen size={17} />
            <span>Program</span>
          </Link>

          <Link
            to="/alur"
            className={`mobile-drawer-link ${
              location.pathname === "/alur" ? "active" : ""
            }`}
          >
            <Compass size={17} />
            <span>Alur Pendaftaran</span>
          </Link>

          <Link
            to="/Profile"
            className={`mobile-drawer-link ${
              location.pathname === "/Profile" ? "active" : ""
            }`}
          >
            <Building2 size={17} />
            <span>Profil LPK</span>
          </Link>

          <Link
            to="/galeri"
            className={`mobile-drawer-link ${
              location.pathname === "/galeri" ? "active" : ""
            }`}
          >
            <Image size={17} />
            <span>Galeri Kegiatan</span>
          </Link>

          <Link
            to="/kontak"
            className={`mobile-drawer-link ${
              location.pathname === "/kontak" ? "active" : ""
            }`}
          >
            <Phone size={17} />
            <span>Informasi &amp; Kontak</span>
          </Link>
        </nav>

        <div className="mobile-drawer-footer">
          <a
            href="https://wa.me/6282261888851"
            target="_blank"
            rel="noreferrer"
            className="mobile-drawer-cta"
          >
            <span>Konsultasi WhatsApp</span>
            <ArrowRight size={16} />
          </a>

          <p className="mobile-drawer-copy notranslate" translate="no">
            © {now.getFullYear()} KIZUKU INTERNATIONAL ACADEMY
          </p>
        </div>
      </aside>

      {/* ================= ROUTING HALAMAN ================= */}
      <Routes>
        <Route
          path="/"
          element={
            <main className="home-wrapper">
              <HomeCollage />

              <section className="home-content">
                <p className="home-eyebrow notranslate" translate="no">
                  <span className="home-eyebrow-dot" />
                  <span>KIZUKU INTERNATIONAL ACADEMY</span>
                </p>

                <h1 className="home-title">
                  Wujudkan Karier{" "}
                  <span className="home-highlight">Impian di Jepang</span>{" "}
                  Bersama Kami
                </h1>

                <p className="home-desc">
                  LPK Kizuku International Academy hadir untuk mempersiapkan
                  kamu dengan pelatihan bahasa, budaya, dan skill kerja terbaik
                  menuju Jepang.
                </p>

                <div className="home-actions">
                  <Link to="/program" className="home-btn-primary">
                    <ArrowRight size={15} />
                    <span>Lihat Program</span>
                  </Link>

                  <a
                    href="https://wa.me/6282261888851"
                    target="_blank"
                    rel="noreferrer"
                    className="home-btn-secondary"
                  >
                    Konsultasi Gratis
                  </a>
                </div>

                <div className="home-alumni">
                  <div
                    className="alumni-avatars notranslate"
                    translate="no"
                    aria-hidden="true"
                  >
                    <span className="alumni-circle alumni-circle--r">R</span>
                    <span className="alumni-circle alumni-circle--a">A</span>
                    <span className="alumni-circle alumni-circle--s">S</span>
                  </div>

                  <p className="alumni-text">
                    <strong>100+ alumni ditempatkan</strong>
                    <span>di berbagai perusahaan Jepang</span>
                  </p>
                </div>

                <div className="home-stats-grid">
                  {HOME_STATS.map((item, idx) => (
                    <div key={idx} className="home-stat-item">
                      <p
                        className="home-stat-number notranslate"
                        translate="no"
                      >
                        {item.value}
                        {item.accent && (
                          <span className="home-stat-accent">
                            {item.accent}
                          </span>
                        )}
                      </p>
                      <p className="home-stat-label">{item.label}</p>
                    </div>
                  ))}
                </div>
              </section>
            </main>
          }
        />

        <Route
          path="/Profile"
          element={<Profile onBackHome={() => navigate("/")} />}
        />

        <Route path="/program" element={<Program />} />
        <Route path="/alur" element={<Alur />} />
        <Route path="/kontak" element={<Kontak />} />
        <Route path="/daftar/:jenis" element={<Daftar />} />
        <Route path="/daftar" element={<Daftar />} />

        <Route
          path="*"
          element={
            <main style={{ textAlign: "center", padding: "80px 20px" }}>
              <h2 style={{ marginBottom: "12px" }}>Halaman Segera Hadir</h2>
              <button
                type="button"
                onClick={() => navigate("/")}
                className="btn-outline-back"
              >
                Kembali ke Beranda
              </button>
            </main>
          }
        />
      </Routes>

      {/* ================= FOOTER ================= */}
      <footer className="footer">
        <div className="manifesto-box">
          <p className="manifesto-text">
            <span className="notranslate" translate="no">
              KIZUKU ACADEMY.
            </span>
            <br />
            DARI INDONESIA,
            <br />
            MENUJU JEPANG.
            <br />
            TERLATIH &amp; BERKOMPETEN.
            <br />
            WUJUDKAN KARIER IMPIAN.
          </p>

          <p className="copyright notranslate" translate="no">
            © {now.getFullYear()} KIZUKU INTERNATIONAL ACADEMY
          </p>
        </div>

        <div className="clock-box notranslate" translate="no">
          <p className="clock-date">{dateStr}</p>
          <p className="clock-time">{timeStr} WITA</p>
        </div>
      </footer>
    </div>
  );
}
