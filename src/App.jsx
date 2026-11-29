import { useEffect, useState } from "react";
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
import "./App.css";

export default function App() {
  const [isDark, setIsDark] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [now, setNow] = useState(new Date());

  const navigate = useNavigate();
  const location = useLocation();

  // Otomatis tutup dropdown/drawer & scroll ke atas saat pindah halaman
  useEffect(() => {
    setOpenDropdown(false);
    setMobileMenu(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.pathname]);

  // Kunci scroll body saat side drawer mobile terbuka
  useEffect(() => {
    document.body.style.overflow = mobileMenu ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenu]);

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
    <div className={isDark ? "page dark" : "page"}>
      {/* ================= NAVBAR ================= */}
      <header className="navbar">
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

        {/* Tombol Kanan */}
        <div className="nav-actions">
          <a
            href="https://wa.me/6281234567890"
            target="_blank"
            rel="noreferrer"
            className="btn-pill"
          >
            Konsultasi
          </a>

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
        {/* Header Drawer: Logo Kizuku (klik untuk ke Beranda) + Tombol Close */}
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

        {/* Daftar Menu dengan Animasi Masuk Bertahap */}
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

        {/* Footer Drawer: Tombol CTA WhatsApp */}
        <div className="mobile-drawer-footer">
          <a
            href="https://wa.me/6281234567890"
            target="_blank"
            rel="noreferrer"
            className="mobile-drawer-cta"
          >
            <span>Konsultasi WhatsApp</span>
            <ArrowRight size={16} />
          </a>

          <p className="mobile-drawer-copy">
            © {now.getFullYear()} KIZUKU INTERNATIONAL ACADEMY
          </p>
        </div>
      </aside>

      {/* ================= ROUTING HALAMAN ================= */}
      <Routes>
        <Route
          path="/"
          element={
            <main className="collage-wrapper">
              <div className="collage-grid">
                <div className="collage-item collage-item--portrait">
                  <img
                    src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&q=80"
                    alt="Pelatihan Kelas Bahasa Jepang"
                  />
                </div>

                <div className="collage-item collage-item--portrait">
                  <img
                    src="https://images.unsplash.com/photo-1528164344705-47542687000d?w=600&q=80"
                    alt="Persiapan Karier Jepang"
                  />
                </div>

                <div className="collage-item collage-item--wide">
                  <img
                    src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=900&q=80"
                    alt="Siswa Kizuku International Academy"
                  />
                </div>
              </div>
            </main>
          }
        />

        <Route
          path="/Profile"
          element={<Profile onBackHome={() => navigate("/")} />}
        />

        <Route path="/alur" element={<Alur />} />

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
            KIZUKU ACADEMY.
            <br />
            DARI INDONESIA,
            <br />
            MENUJU JEPANG.
            <br />
            TERLATIH &amp; BERKOMPETEN.
            <br />
            WUJUDKAN KARIER IMPIAN.
          </p>

          <p className="copyright">
            © {now.getFullYear()} KIZUKU INTERNATIONAL ACADEMY
          </p>
        </div>

        <div className="clock-box">
          <p className="clock-date">{dateStr}</p>
          <p className="clock-time">{timeStr} WITA</p>
        </div>
      </footer>
    </div>
  );
}