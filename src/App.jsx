import { useEffect, useState } from "react";
import { Routes, Route, Link, useNavigate, useLocation } from "react-router";
import { ChevronDown, Moon, Sun, Menu, X } from "lucide-react";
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

  // Otomatis tutup dropdown/menu & scroll ke atas setiap pindah halaman
  useEffect(() => {
    setOpenDropdown(false);
    setMobileMenu(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.pathname]);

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
        {/* Klik Logo untuk kembali ke Beranda (/) */}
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
                <Link to="/Testimoni" className="dropdown-item">
                  Testimoni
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
            onClick={() => setMobileMenu(!mobileMenu)}
            aria-label="Toggle menu"
            className="btn-mobile-menu"
          >
            {mobileMenu ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>

        {/* Dropdown Mobile */}
        {mobileMenu && (
          <div className="mobile-menu">
            <Link to="/program">Program</Link>
            <Link to="/alur">Alur Pendaftaran</Link>
            <Link to="/Profile">Profil LPK</Link>
            <a
              href="https://wa.me/6281234567890"
              target="_blank"
              rel="noreferrer"
              className="mobile-menu-cta"
            >
              Konsultasi WhatsApp →
            </a>
          </div>
        )}
      </header>

      {/* ================= ROUTING HALAMAN ================= */}
      <Routes>
        {/* Halaman Utama (/) */}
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

        {/* Halaman Profile (/Profile) */}
        <Route
          path="/Profile"
          element={<Profile onBackHome={() => navigate("/")} />}
        />

        {/* Halaman Alur Pendaftaran (/alur) */}
        <Route path="/alur" element={<Alur />} />

        {/* Halaman sementara untuk menu lain yang belum dibuat */}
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
