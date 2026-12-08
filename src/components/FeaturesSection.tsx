import { Check } from 'lucide-react';
import { motion } from 'motion/react';
import {
  BerandaPhoneMockup,
  MatchmakerPhoneMockup,
  PeerStudyPhoneMockup,
} from './PhoneMockups';

const STATUS_CATEGORIES = [
  { label: 'On-time', tone: 'bg-[#477A35] text-[#FFFDF5]' },
  { label: 'Pindah Ruang', tone: 'bg-[#F5E99A] text-[#173F20]' },
  { label: 'Daring', tone: 'bg-[#A8B98A] text-[#173F20]' },
  { label: 'Reschedule', tone: 'bg-[#F5E99A]/80 text-[#173F20]' },
  { label: 'Kosong', tone: 'bg-[#263326]/10 text-[#263326]' },
];

const FITUR_1_POINTS = [
  'Papan status kelas secara real-time (On-time, Pindah Ruang, Daring, Reschedule, Kosong)',
  'Kalender silabus untuk melihat agenda perkuliahan setiap pekan',
  'Pengingat tenggat tugas agar tidak ada deadline yang terlewat',
  'Rekap presensi mahasiswa yang rapi dan transparan',
  'Pengaturan rotasi giliran presentasi kelompok secara otomatis',
  'Pengaturan giliran notulensi kelas untuk setiap pertemuan',
];

const FITUR_2_POINTS = [
  'Repositori materi belajar yang terkurasi berdasarkan mata kuliah',
  'Berbagi ringkasan materi perkuliahan menjelang kuis atau ujian',
  'Penyimpanan catatan kuliah terstruktur sesuai pertemuan',
  'Flashcard interaktif untuk latihan dan pengulangan materi',
  'Forum tanya-jawab berdasarkan topik mata kuliah',
  'Badge verifikasi dari sesama mahasiswa untuk menjaga kualitas catatan',
  'Informasi jumlah unduhan dan interaksi materi secara transparan',
];

const FITUR_3_POINTS = [
  'Pencocokan anggota kelompok berdasarkan kesamaan jam luang mingguan',
  'Pengaturan preferensi kelompok yang sesuai gaya kerja mahasiswa',
  'Pembagian peran anggota: Riset, Penulisan, Visual/Presentasi, dan Koordinasi',
  'Informasi anggota yang tersedia beserta tombol Gabung Tim',
  'Pemesanan jadwal bimbingan dosen langsung dari aplikasi',
  'Pemilihan slot waktu konsultasi dan pengisian agenda singkat sebelum bimbingan',
];

export function FeaturesSection() {
  return (
    <section id="fitur" className="scroll-mt-16">
      {/* Header Intro Fitur */}
      <div className="bg-[#FFFDF5] pt-16 pb-10 sm:pt-24 sm:pb-12 border-t border-[#173F20]/5">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8 space-y-4">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#173F20] text-balance">
            Semua yang Kamu Butuhkan untuk Kuliah, Ada di Sini.
          </h2>
          <p className="text-base sm:text-lg leading-relaxed text-[#263326]/80">
            Tiga fitur utama yang dirancang untuk membuat aktivitas perkuliahan lebih praktis, terstruktur, dan kolaboratif.
          </p>
        </div>
      </div>

      {/* FITUR 1: Gambar Kiri, Deskripsi Kanan (Soft White #FFFDF5) */}
      <div className="bg-[#FFFDF5] py-12 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-5 flex flex-col items-center"
            >
              <div className="relative w-full max-w-[360px] rounded-[2.5rem] bg-[#FBF7E9] p-6 sm:p-8 border border-[#173F20]/10">
                <BerandaPhoneMockup interactive />
                <p className="mt-4 text-center text-xs font-medium text-[#477A35]">
                  Coba klik tombol status kelas & tanggal kalender di atas
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="lg:col-span-7 space-y-6"
            >
              <div className="space-y-3">
                <p className="text-sm font-bold text-[#477A35] tabular-nums">
                  01. Fitur Unggulan
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#173F20]">
                  PJ Mata Kuliah & Syllabus Sync
                </h3>
                <p className="text-base sm:text-lg leading-relaxed text-[#263326]/85">
                  Kelola informasi kelas, kalender silabus, tenggat tugas, presensi, dan rotasi presentasi dalam satu sistem yang terorganisir.
                </p>
              </div>

              {/* Kategori Status Kelas */}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                {STATUS_CATEGORIES.map((s) => (
                  <span
                    key={s.label}
                    className={`rounded-lg px-3 py-1 text-xs font-bold ${s.tone}`}
                  >
                    {s.label}
                  </span>
                ))}
              </div>

              <ul className="space-y-3 pt-2">
                {FITUR_1_POINTS.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm sm:text-base text-[#263326]/85">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#477A35]/15 text-[#477A35]">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </div>

      {/* FITUR 2: Deskripsi Kiri, Gambar Kanan (Warm Cream #FBF7E9) */}
      <div className="bg-[#FBF7E9] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-7 order-2 lg:order-1 space-y-6"
            >
              <div className="space-y-3">
                <p className="text-sm font-bold text-[#477A35] tabular-nums">
                  02. Fitur Unggulan
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#173F20]">
                  Peer Study & Review Exchange
                </h3>
                <p className="text-base sm:text-lg leading-relaxed text-[#263326]/85">
                  Temukan dan bagikan sumber belajar berupa ringkasan materi, catatan kuliah, flashcard, serta diskusi akademik berdasarkan mata kuliah.
                </p>
              </div>

              <ul className="space-y-3 pt-1">
                {FITUR_2_POINTS.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm sm:text-base text-[#263326]/85">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#477A35]/15 text-[#477A35]">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="lg:col-span-5 order-1 lg:order-2 flex flex-col items-center"
            >
              <div className="relative w-full max-w-[360px] rounded-[2.5rem] bg-[#FFFDF5] p-6 sm:p-8 border border-[#173F20]/10">
                <PeerStudyPhoneMockup interactive />
                <p className="mt-4 text-center text-xs font-medium text-[#477A35]">
                  Klik tab Catatan, Ringkasan, Flashcard, atau Forum di layar
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* FITUR 3: Gambar Kiri, Deskripsi Kanan (Pale Sage Tint #EEF3E5) */}
      <div className="bg-[#EEF3E5] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-5 flex flex-col items-center"
            >
              <div className="relative w-full max-w-[360px] rounded-[2.5rem] bg-[#FFFDF5] p-6 sm:p-8 border border-[#173F20]/10">
                <MatchmakerPhoneMockup interactive />
                <p className="mt-4 text-center text-xs font-medium text-[#477A35]">
                  Coba beralih antara Cari Kelompok & Bimbingan Dosen
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="lg:col-span-7 space-y-6"
            >
              <div className="space-y-3">
                <p className="text-sm font-bold text-[#477A35] tabular-nums">
                  03. Fitur Unggulan
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#173F20]">
                  Consultation & Group Matchmaker
                </h3>
                <p className="text-base sm:text-lg leading-relaxed text-[#263326]/85">
                  Cocokkan anggota kelompok berdasarkan kesamaan jam luang, tentukan pembagian peran, dan pesan jadwal bimbingan dosen dengan lebih mudah.
                </p>
              </div>

              {/* Peran Anggota */}
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#173F20]">
                <span className="rounded-lg bg-[#FFFDF5] px-3 py-1.5 border border-[#173F20]/10">
                  Riset
                </span>
                <span className="rounded-lg bg-[#FFFDF5] px-3 py-1.5 border border-[#173F20]/10">
                  Penulisan
                </span>
                <span className="rounded-lg bg-[#FFFDF5] px-3 py-1.5 border border-[#173F20]/10">
                  Visual/Presentasi
                </span>
                <span className="rounded-lg bg-[#FFFDF5] px-3 py-1.5 border border-[#173F20]/10">
                  Koordinasi
                </span>
              </div>

              <ul className="space-y-3 pt-1">
                {FITUR_3_POINTS.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm sm:text-base text-[#263326]/85">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#477A35]/15 text-[#477A35]">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
