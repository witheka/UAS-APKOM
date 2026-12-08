import { ArrowRight, BookOpenCheck, CalendarCheck2, CheckCircle2, Sprout } from 'lucide-react';
import { motion } from 'motion/react';
import {
  BerandaPhoneMockup,
  MatchmakerPhoneMockup,
  PeerStudyPhoneMockup,
} from './PhoneMockups';

export type PreviewTabId = 'beranda' | 'peer-study' | 'matchmaker';

interface HeroProps {
  onTryApp: () => void;
  onSelectPreview: (tab: PreviewTabId) => void;
}

export function Hero({ onTryApp, onSelectPreview }: HeroProps) {
  const scrollToFeatures = () => {
    const el = document.getElementById('fitur');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="beranda"
      className="relative overflow-hidden bg-[#FBF7E9] pt-10 pb-16 sm:pt-14 sm:pb-24 lg:pt-16 lg:pb-28"
    >
      {/* Subtle organic botanical shapes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-[420px] w-[420px] rounded-full bg-[#A8B98A]/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-[360px] w-[360px] rounded-full bg-[#F5E99A]/35 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Kolom Kiri: Konten Teks */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold tracking-wide text-[#477A35]">
              <Sprout className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Your Academic Space, All in One Place</span>
            </div>

            <h1 className="font-display text-[clamp(2.35rem,4.3vw,3.75rem)] font-extrabold leading-[1.08] tracking-tight text-[#173F20] text-balance">
              Satu Ruang untuk{' '}
              <span className="relative inline-block">
                <span className="relative z-10">Setiap Kelas</span>
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-1.5 h-3.5 sm:h-4 rounded-sm bg-[#F5E99A] -z-0"
                />
              </span>
            </h1>

            <p className="text-lg sm:text-xl font-medium leading-relaxed text-[#173F20]/90 max-w-xl">
              Semua kebutuhan kuliah, materi belajar, hingga kerja kelompok kini lebih terorganisir dalam satu ruang digital.
            </p>

            <p className="text-base leading-relaxed text-[#263326]/80 max-w-xl">
              Ruang Rawamangun hadir untuk menghubungkan informasi kelas, sumber belajar, dan kolaborasi mahasiswa dalam satu platform yang praktis, terstruktur, dan mudah diakses.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="button"
                onClick={onTryApp}
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl bg-[#173F20] px-7 py-3.5 text-sm sm:text-base font-semibold text-[#FFFDF5] shadow-[0_10px_25px_-10px_rgba(23,63,32,0.5)] hover:bg-[#23582f] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#477A35] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FBF7E9]"
              >
                <span>Coba Aplikasi</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={scrollToFeatures}
                className="inline-flex min-h-[48px] items-center justify-center rounded-xl border-2 border-[#173F20]/30 bg-[#FFFDF5]/70 px-7 py-3.5 text-sm sm:text-base font-semibold text-[#173F20] hover:border-[#173F20] hover:bg-[#FFFDF5] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#477A35] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FBF7E9]"
              >
                Kenali Fitur
              </button>
            </div>

            <p className="text-sm font-medium text-[#263326]/70">
              Dirancang untuk mahasiswa, PJ mata kuliah, dan dosen.
            </p>
          </motion.div>

          {/* Kolom Kanan: Komposisi 3 Layar Smartphone */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative"
          >
            {/* Organic backdrop circle behind phones */}
            <div
              aria-hidden="true"
              className="mx-auto max-w-lg rounded-[3rem] bg-[#A8B98A]/20 p-4 sm:p-6 lg:bg-transparent lg:p-0"
            />

            {/* Floating Notification Cards (Desktop) */}
            <div className="hidden sm:flex items-center gap-2.5 rounded-2xl bg-[#FFFDF5] px-3.5 py-2.5 border border-[#173F20]/10 shadow-[0_12px_30px_-10px_rgba(23,63,32,0.16)] sm:absolute sm:-top-3 sm:left-2 lg:-left-4 z-30">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#477A35] text-[#FFFDF5]">
                <CalendarCheck2 className="h-4 w-4" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-bold text-[#173F20]">Kelas On Time</p>
                <p className="text-[11px] text-[#263326]/70">Statistika · R. 304</p>
              </div>
            </div>

            <div className="hidden sm:flex items-center gap-2.5 rounded-2xl bg-[#FFFDF5] px-3.5 py-2.5 border border-[#173F20]/10 shadow-[0_12px_30px_-10px_rgba(23,63,32,0.16)] sm:absolute sm:bottom-6 sm:right-0 lg:-right-3 z-30">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#F5E99A] text-[#173F20]">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-bold text-[#173F20]">Materi Terverifikasi</p>
                <p className="text-[11px] text-[#263326]/70">Catatan & Flashcard</p>
              </div>
            </div>

            <div className="hidden xl:flex items-center gap-2 rounded-2xl bg-[#173F20] px-3.5 py-2 text-[#FFFDF5] shadow-lg absolute top-14 -right-6 z-30">
              <BookOpenCheck className="h-4 w-4 text-[#F5E99A]" aria-hidden="true" />
              <span className="text-xs font-semibold">Tugas Terjadwal</span>
            </div>

            {/* 3-Screen Composition */}
            <div className="relative mx-auto flex max-w-[580px] flex-col items-center gap-6 sm:block sm:h-[520px] lg:h-[540px]">
              {/* Screen 2 (Left): Peer Study */}
              <div
                onClick={() => onSelectPreview('peer-study')}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectPreview('peer-study');
                  }
                }}
                aria-label="Lihat detail preview Peer Study"
                className="w-full max-w-[260px] sm:w-[220px] lg:w-[235px] sm:absolute sm:left-0 sm:top-16 sm:-rotate-3 z-10 transition-transform duration-200 hover:-translate-y-1.5 hover:z-30 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#477A35] rounded-[2.25rem]"
              >
                <PeerStudyPhoneMockup interactive={false} />
              </div>

              {/* Screen 1 (Center Front): Beranda */}
              <div
                onClick={() => onSelectPreview('beranda')}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectPreview('beranda');
                  }
                }}
                aria-label="Lihat detail preview Beranda"
                className="w-full max-w-[280px] sm:w-[250px] lg:w-[265px] sm:absolute sm:left-1/2 sm:-translate-x-1/2 sm:top-3 z-20 transition-transform duration-200 hover:-translate-y-1.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#477A35] rounded-[2.25rem]"
              >
                <BerandaPhoneMockup interactive={false} />
              </div>

              {/* Screen 3 (Right): Group Matchmaker */}
              <div
                onClick={() => onSelectPreview('matchmaker')}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectPreview('matchmaker');
                  }
                }}
                aria-label="Lihat detail preview Group Matchmaker"
                className="hidden sm:block sm:w-[220px] lg:w-[235px] sm:absolute sm:right-0 sm:top-20 sm:rotate-3 z-10 transition-transform duration-200 hover:-translate-y-1.5 hover:z-30 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#477A35] rounded-[2.25rem]"
              >
                <MatchmakerPhoneMockup interactive={false} />
              </div>
            </div>

            {/* Mobile Summary Indicators */}
            <div className="mt-4 flex flex-wrap justify-center gap-2 sm:hidden">
              <span className="inline-flex items-center gap-1.5 rounded-xl bg-[#FFFDF5] px-3 py-1.5 text-xs font-semibold text-[#173F20] border border-[#173F20]/10">
                <CalendarCheck2 className="h-3.5 w-3.5 text-[#477A35]" />
                Kelas On Time
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-xl bg-[#FFFDF5] px-3 py-1.5 text-xs font-semibold text-[#173F20] border border-[#173F20]/10">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#477A35]" />
                Materi Terverifikasi
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
