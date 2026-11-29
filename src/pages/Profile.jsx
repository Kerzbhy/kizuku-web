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

export default function Profile({ onBackHome }) {
  return (
    <main className="profil-wrapper">
      {/* Bagian 1: Profil Lembaga + Visi & Misi */}
      <section className="profil-hero">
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

        <div className="visi-misi-grid">
          <div className="visi-misi-card">
            <h3>Visi Kami</h3>
            <p>
              Menjadi lembaga pelatihan kerja berstandar internasional yang
              melahirkan tenaga kerja terampil, beretika, dan siap bersaing di
              dunia industri Jepang.
            </p>
          </div>

          <div className="visi-misi-card">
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

      {/* Bagian 2: Kenapa Memilih Kami? (7 Kartu) */}
      <section className="keunggulan-section">
        <div className="keunggulan-header">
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
            return (
              <article key={idx} className="keunggulan-card">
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

      {/* Bagian 3: Ajakan Konsultasi */}
      <section className="profil-cta">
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
