import { useEffect, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router";
import {
  Sparkles,
  ArrowLeft,
  Upload,
  FileCheck,
  Send,
  CheckCircle2,
  MessageCircle,
  Calendar,
  Clock,
} from "lucide-react";
import "./Daftar.css";

const PROGRAM_DETAILS = {
  engineer: {
    label: "Program Engineer Jepang",
    pill: "FORMULIR • PROGRAM ENGINEER",
    subtitle:
      "Pendaftaran Khusus Jalur Engineer Jepang (Batch 3) – LPK Kizuku International Academy.",
    duration: "Pelatihan 6 Bulan",
    jurusanPlaceholder: "Contoh: Teknik Sipil / Mesin / Elektro / Informatika",
    pendidikanOptions: [
      "Diploma (D3)",
      "Sarjana (S1 / D4)",
      "Magister (S2)",
      "Lainnya",
    ],
  },
  tg: {
    label: "Program Tokutei Ginou (TG)",
    pill: "FORMULIR • TOKUTEI GINOU (TG)",
    subtitle:
      "Pendaftaran Khusus Jalur Tokutei Ginou / SSW (Batch 3) – LPK Kizuku International Academy.",
    duration: "Pelatihan 5 Bulan",
    jurusanPlaceholder: "Contoh: TKJ / Otomotif / IPA / IPS / Lainnya",
    pendidikanOptions: [
      "SMA / SMK / Sederajat",
      "Diploma (D3)",
      "Sarjana (S1 / D4)",
      "Lainnya",
    ],
  },
};

export default function Daftar() {
  const { jenis } = useParams();
  const [searchParams] = useSearchParams();

  const programKey =
    (jenis || searchParams.get("program") || "").toLowerCase() === "tg"
      ? "tg"
      : "engineer";

  const programInfo = PROGRAM_DETAILS[programKey];

  const [formData, setFormData] = useState({
    nama: "",
    jenisKelamin: "Laki-laki",
    ttl: "",
    alamat: "",
    whatsapp: "",
    email: "",
    pendidikan: "",
    jurusan: "",
    sekolah: "",
    tahunLulus: "",
    bahasaJepang: "",
    pengalaman: "",
    motivasi: "",
    setujuKontrak: false,
    setujuPelatihan: false,
    setujuData: false,
  });

  const [files, setFiles] = useState({
    ktp: null,
    kk: null,
    foto: null,
    ijazah: null,
    buktiFollow: null,
  });

  const [submitted, setSubmitted] = useState(false);

  // Reset status submit & pilihan pendidikan jika berpindah jalur program
  useEffect(() => {
    setSubmitted(false);
    setFormData((prev) => ({ ...prev, pendidikan: "" }));
  }, [programKey]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleFileChange = (key, e) => {
    const file = e.target.files?.[0] || null;
    setFiles((prev) => ({ ...prev, [key]: file }));
  };

  const buildWhatsAppUrl = () => {
    const text = [
      `*PENDAFTARAN ${programInfo.label.toUpperCase()} (BATCH 3)*`,
      `• Program: ${programInfo.label}`,
      `• Nama: ${formData.nama}`,
      `• Jenis Kelamin: ${formData.jenisKelamin}`,
      `• TTL: ${formData.ttl}`,
      `• Alamat: ${formData.alamat}`,
      `• WhatsApp: ${formData.whatsapp}`,
      `• Email: ${formData.email}`,
      `• Pendidikan: ${formData.pendidikan} (${formData.jurusan})`,
      `• Sekolah/Kampus: ${formData.sekolah} (Lulus ${formData.tahunLulus})`,
      `• Bahasa Jepang: ${formData.bahasaJepang}`,
      `• Pengalaman Kerja: ${formData.pengalaman}`,
      `• Motivasi: ${formData.motivasi || "-"}`,
      ``,
      `_Saya akan melampirkan dokumen (KTP, KK, Foto, Ijazah, & Bukti Follow) di chat ini._`,
    ].join("\n");

    return `https://wa.me/6282261888851?text=${encodeURIComponent(text)}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <main className="daftar-wrapper">
      <div className="daftar-container">
        <Link to="/program" className="daftar-back-link">
          <ArrowLeft size={15} />
          <span>Kembali ke Halaman Program</span>
        </Link>

        <section className="daftar-card">
          {!submitted ? (
            <>
              <header className="daftar-header">
                <div className="daftar-pill">
                  <Sparkles size={13} />
                  <span>{programInfo.pill}</span>
                </div>

                <h1 className="daftar-title">Form Pendaftaran</h1>
                <p className="daftar-subtitle">{programInfo.subtitle}</p>

                <div className="daftar-schedule-bar">
                  <span className="daftar-schedule-item">
                    <span className="daftar-dot-live" />
                    <strong>Status: Pendaftaran Dibuka</strong>
                  </span>
                  <span className="daftar-schedule-item">
                    <Calendar size={13} />
                    <span>16 Nov – 03 Des 2026</span>
                  </span>
                  <span className="daftar-schedule-item">
                    <Clock size={13} />
                    <span>{programInfo.duration}</span>
                  </span>
                </div>
              </header>

              <form onSubmit={handleSubmit}>
                {/* BAGIAN 1: DATA PRIBADI */}
                <div className="form-section-banner">
                  Bagian 1: Data Pribadi
                </div>

                <div className="form-grid">
                  <div>
                    <label className="form-label-caps">
                      Nama Lengkap Sesuai KTP/Paspor{" "}
                      <span className="req-star">*</span>
                    </label>
                    <input
                      type="text"
                      name="nama"
                      required
                      value={formData.nama}
                      onChange={handleChange}
                      placeholder="Contoh: Ahmad Pratama"
                      className="form-input"
                    />
                  </div>

                  <div>
                    <label className="form-label-caps">
                      Jenis Kelamin <span className="req-star">*</span>
                    </label>
                    <div className="radio-group">
                      {["Laki-laki", "Perempuan"].map((jk) => (
                        <label
                          key={jk}
                          className={`radio-pill ${
                            formData.jenisKelamin === jk ? "selected" : ""
                          }`}
                        >
                          <input
                            type="radio"
                            name="jenisKelamin"
                            value={jk}
                            checked={formData.jenisKelamin === jk}
                            onChange={handleChange}
                          />
                          <span>{jk}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="form-group--full">
                    <label className="form-label-caps">
                      Tempat &amp; Tanggal Lahir{" "}
                      <span className="req-star">*</span>
                    </label>
                    <input
                      type="text"
                      name="ttl"
                      required
                      value={formData.ttl}
                      onChange={handleChange}
                      placeholder="Contoh: Makassar, 15 Mei 2002"
                      className="form-input"
                    />
                  </div>

                  <div className="form-group--full">
                    <label className="form-label-caps">
                      Alamat Domisili Lengkap{" "}
                      <span className="req-star">*</span>
                    </label>
                    <textarea
                      name="alamat"
                      required
                      value={formData.alamat}
                      onChange={handleChange}
                      placeholder="Tuliskan alamat jalan, kelurahan, kecamatan, kota/kabupaten"
                      className="form-textarea"
                    />
                  </div>

                  <div>
                    <label className="form-label-caps">
                      Nomor HP / WhatsApp Aktif{" "}
                      <span className="req-star">*</span>
                    </label>
                    <input
                      type="tel"
                      name="whatsapp"
                      required
                      value={formData.whatsapp}
                      onChange={handleChange}
                      placeholder="Contoh: 081234567890"
                      className="form-input"
                    />
                  </div>

                  <div>
                    <label className="form-label-caps">
                      Email Aktif <span className="req-star">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="contoh@email.com"
                      className="form-input"
                    />
                  </div>
                </div>

                {/* BAGIAN 2: PENDIDIKAN & KEAHLIAN */}
                <div className="form-section-banner">
                  Bagian 2: Pendidikan &amp; Keahlian
                </div>

                <div className="form-grid">
                  <div>
                    <label className="form-label-caps">
                      Pendidikan Terakhir <span className="req-star">*</span>
                    </label>
                    <select
                      name="pendidikan"
                      required
                      value={formData.pendidikan}
                      onChange={handleChange}
                      className="form-select"
                    >
                      <option value="">Pilih...</option>
                      {programInfo.pendidikanOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="form-label-caps">
                      Jurusan / Program Studi{" "}
                      <span className="req-star">*</span>
                    </label>
                    <input
                      type="text"
                      name="jurusan"
                      required
                      value={formData.jurusan}
                      onChange={handleChange}
                      placeholder={programInfo.jurusanPlaceholder}
                      className="form-input"
                    />
                  </div>

                  <div>
                    <label className="form-label-caps">
                      Nama Sekolah / Universitas{" "}
                      <span className="req-star">*</span>
                    </label>
                    <input
                      type="text"
                      name="sekolah"
                      required
                      value={formData.sekolah}
                      onChange={handleChange}
                      placeholder="Contoh: Universitas Hasanuddin"
                      className="form-input"
                    />
                  </div>

                  <div>
                    <label className="form-label-caps">
                      Tahun Lulus <span className="req-star">*</span>
                    </label>
                    <input
                      type="number"
                      name="tahunLulus"
                      required
                      min="1995"
                      max="2027"
                      value={formData.tahunLulus}
                      onChange={handleChange}
                      placeholder="Contoh: 2024"
                      className="form-input"
                    />
                  </div>

                  <div>
                    <label className="form-label-caps">
                      Kemampuan Bahasa Jepang{" "}
                      <span className="req-star">*</span>
                    </label>
                    <select
                      name="bahasaJepang"
                      required
                      value={formData.bahasaJepang}
                      onChange={handleChange}
                      className="form-select"
                    >
                      <option value="">Pilih...</option>
                      <option value="Belum Belajar">Belum Belajar</option>
                      <option value="Sedang Belajar">Sedang Belajar</option>
                      <option value="JLPT N5 / Setara">JLPT N5 / Setara</option>
                      <option value="JLPT N4 / Setara">JLPT N4 / Setara</option>
                      <option value="JLPT N3 atau lebih">
                        JLPT N3 atau lebih
                      </option>
                    </select>
                  </div>

                  <div>
                    <label className="form-label-caps">
                      Pengalaman Kerja <span className="req-star">*</span>
                    </label>
                    <input
                      type="text"
                      name="pengalaman"
                      required
                      value={formData.pengalaman}
                      onChange={handleChange}
                      placeholder="Contoh: Belum ada / 1 tahun teknisi"
                      className="form-input"
                    />
                  </div>
                </div>

                {/* BAGIAN 3: DOKUMEN PERSYARATAN */}
                <div className="form-section-banner">
                  Bagian 3: Dokumen Persyaratan
                </div>

                <div className="form-grid">
                  {[
                    { key: "ktp", label: "Upload KTP" },
                    { key: "kk", label: "Upload KK" },
                    { key: "foto", label: "Upload Foto Terbaru" },
                    { key: "ijazah", label: "Upload Ijazah" },
                    {
                      key: "buktiFollow",
                      label: "Bukti Follow IG & TikTok @kizuku.academy",
                      full: true,
                    },
                  ].map((doc) => {
                    const file = files[doc.key];
                    return (
                      <div
                        key={doc.key}
                        className={doc.full ? "form-group--full" : ""}
                      >
                        <label className="form-label-caps">{doc.label}</label>
                        <label
                          className={`upload-box ${file ? "has-file" : ""}`}
                        >
                          <span className="upload-info">
                            {file ? (
                              <FileCheck size={17} color="#10b981" />
                            ) : (
                              <Upload size={17} />
                            )}
                            <span className="upload-filename">
                              {file ? file.name : "Pilih file gambar / PDF..."}
                            </span>
                          </span>
                          <span className="upload-badge">
                            {file ? "Terpilih" : "Pilih File"}
                          </span>
                          <input
                            type="file"
                            accept="image/*,.pdf"
                            onChange={(e) => handleFileChange(doc.key, e)}
                            className="upload-input-hidden"
                          />
                        </label>
                      </div>
                    );
                  })}
                </div>

                {/* BAGIAN 4: MOTIVASI & PERNYATAAN */}
                <div className="form-section-banner">
                  Bagian 4: Motivasi &amp; Pernyataan Kebenaran Data
                </div>

                <div className="form-grid">
                  <div className="form-group--full">
                    <label className="form-label-caps">
                      Motivasi Anda Ingin Bekerja di Jepang{" "}
                      <span className="req-star">*</span>
                    </label>
                    <textarea
                      name="motivasi"
                      required
                      value={formData.motivasi}
                      onChange={handleChange}
                      placeholder="Ceritakan alasan dan tujuan Anda mengikuti program kerja ke Jepang"
                      className="form-textarea"
                    />
                  </div>
                </div>

                <div className="consent-list">
                  <label className="consent-item">
                    <input
                      type="checkbox"
                      name="setujuKontrak"
                      required
                      checked={formData.setujuKontrak}
                      onChange={handleChange}
                    />
                    <span>
                      Saya bersedia bekerja sesuai kontrak kerja di perusahaan
                      Jepang apabila dinyatakan lolos seleksi.
                    </span>
                  </label>

                  <label className="consent-item">
                    <input
                      type="checkbox"
                      name="setujuPelatihan"
                      required
                      checked={formData.setujuPelatihan}
                      onChange={handleChange}
                    />
                    <span>
                      Saya bersedia mengikuti seluruh rangkaian seleksi,
                      pembelajaran bahasa, dan pelatihan kedisiplinan di LPK
                      Kizuku.
                    </span>
                  </label>

                  <label className="consent-item">
                    <input
                      type="checkbox"
                      name="setujuData"
                      required
                      checked={formData.setujuData}
                      onChange={handleChange}
                    />
                    <span>
                      Saya menyatakan bahwa seluruh data yang diisi pada
                      formulir ini adalah benar dan dapat dipertanggungjawabkan.
                    </span>
                  </label>
                </div>

                <div className="daftar-submit-wrap">
                  <p className="daftar-submit-note">
                    Pastikan seluruh kolom bertanda (
                    <span className="req-star">*</span>) telah diisi dengan
                    benar sebelum mengirim formulir.
                  </p>

                  <button type="submit" className="daftar-submit-btn">
                    <Send size={15} />
                    <span>Kirim Pendaftaran</span>
                  </button>
                </div>
              </form>
            </>
          ) : (
            <div className="daftar-success-box">
              <div className="daftar-success-icon">
                <CheckCircle2 size={34} />
              </div>
              <h2>Data Pendaftaran Siap Dikirim!</h2>
              <p>
                Terima kasih, <strong>{formData.nama}</strong>. Ringkasan data
                pendaftaran kamu khusus untuk{" "}
                <strong>{programInfo.label}</strong> sudah siap. Klik tombol di
                bawah untuk langsung mengirimkan data ke WhatsApp Admin Kizuku
                (jangan lupa lampirkan berkas KTP, KK, Foto, &amp; Ijazah di
                chat).
              </p>

              <div className="daftar-success-actions">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noreferrer"
                  className="daftar-submit-btn"
                  style={{ textDecoration: "none" }}
                >
                  <MessageCircle size={16} />
                  <span>Kirim ke WhatsApp Admin</span>
                </a>

                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="program-btn-detail"
                >
                  Ubah Data
                </button>
              </div>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
