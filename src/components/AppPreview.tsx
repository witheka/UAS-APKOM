import { BookOpen, LayoutGrid, Smartphone, Users } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { PreviewTabId } from './Hero';
import {
  BerandaPhoneMockup,
  MatchmakerPhoneMockup,
  PeerStudyPhoneMockup,
} from './PhoneMockups';

export type ExtendedPreviewTab = PreviewTabId | 'semua';

interface AppPreviewProps {
  activeTab: ExtendedPreviewTab;
  onChangeTab: (tab: ExtendedPreviewTab) => void;
}

const PREVIEW_DETAILS: Record<
  PreviewTabId,
  {
    title: string;
    subtitle: string;
    highlights: string[];
  }
> = {
  beranda: {
    title: 'Beranda — Pusat Kendali Kelas',
    subtitle: 'Untuk mengelola status kelas, kalender kuliah, tugas, dan presensi dalam satu tampilan ringkas.',
    highlights: [
      'Cek status kelas terkini dari PJ sebelum berangkat ke kampus.',
      'Pantau jadwal topik silabus pekan ini dan tenggat pengumpulan tugas.',
      'Lihat persentase kehadiran serta jadwal giliran presentasi dan notulensi.',
    ],
  },
  'peer-study': {
    title: 'Peer Study — Ruang Berbagi Materi',
    subtitle: 'Untuk mengakses materi terkurasi, flashcard, dan berdiskusi bersama teman sekelas.',
    highlights: [
      'Filter cepat antara Catatan, Ringkasan Ujian, Flashcard, dan Forum diskusi.',
      'Temukan catatan terverifikasi sesama mahasiswa lengkap dengan jumlah unduhan.',
      'Latih pemahaman konsep lewat kartu flashcard interaktif kapan saja.',
    ],
  },
  matchmaker: {
    title: 'Group Matchmaker — Tim & Bimbingan',
    subtitle: 'Untuk menemukan kelompok berdasarkan jam luang dan mengatur jadwal bimbingan dosen.',
    highlights: [
      'Cocokkan rekan tim berdasarkan irisan waktu luang mingguan.',
      'Tetapkan peran Riset, Penulisan, Visual/Presentasi, dan Koordinasi.',
      'Pilih slot konsultasi dosen dan isi agenda bimbingan secara terstruktur.',
    ],
  },
};

export function AppPreview({ activeTab, onChangeTab }: AppPreviewProps) {
  const tabs: { id: ExtendedPreviewTab; label: string; icon: typeof Smartphone }[] = [
    { id: 'beranda', label: 'Beranda', icon: Smartphone },
    { id: 'peer-study', label: 'Peer Study', icon: BookOpen },
    { id: 'matchmaker', label: 'Group Matchmaker', icon: Users },
    { id: 'semua', label: 'Lihat 3 Layar', icon: LayoutGrid },
  ];

  const detail = activeTab === 'semua' ? null : PREVIEW_DETAILS[activeTab];

  return (
    <section id="preview" className="bg-[#FFFDF5] py-16 sm:py-24 scroll-mt-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center space-y-4">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#173F20] text-balance">
            Satu Aplikasi, Banyak Kemudahan.
          </h2>
          <p className="text-base sm:text-lg leading-relaxed text-[#263326]/80">
            Lihat bagaimana Ruang Rawamangun membantu aktivitas perkuliahan menjadi lebih praktis dan terstruktur.
          </p>
        </div>

        {/* Interactive Tab Selector */}
        <div className="mt-10 flex justify-center">
          <div
            role="tablist"
            aria-label="Pilih layar preview aplikasi"
            className="inline-flex flex-wrap justify-center gap-1.5 rounded-2xl bg-[#FBF7E9] p-1.5 border border-[#173F20]/10"
          >
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onChangeTab(tab.id)}
                  className={`inline-flex min-h-[42px] items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#477A35] ${
                    isSelected
                      ? 'bg-[#173F20] text-[#FFFDF5] shadow-sm'
                      : 'text-[#263326]/80 hover:text-[#173F20] hover:bg-[#FFFDF5]'
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Preview Stage */}
        <div className="mt-10 rounded-[2.5rem] bg-[#FBF7E9] p-6 sm:p-10 lg:p-12 border border-[#173F20]/10">
          <AnimatePresence mode="wait">
            {activeTab === 'semua' ? (
              <motion.div
                key="semua"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
                className="grid grid-cols-1 gap-8 md:grid-cols-3 items-start"
              >
                <div className="flex flex-col items-center space-y-4">
                  <BerandaPhoneMockup interactive />
                  <div className="text-center max-w-[260px]">
                    <h3 className="font-display text-base font-bold text-[#173F20]">1. Beranda</h3>
                    <p className="text-sm text-[#263326]/75 mt-1">
                      Status kelas, kalender kuliah, tugas, dan presensi.
                    </p>
                  </div>
                </div>
                <div className="flex flex-col items-center space-y-4">
                  <PeerStudyPhoneMockup interactive />
                  <div className="text-center max-w-[260px]">
                    <h3 className="font-display text-base font-bold text-[#173F20]">2. Peer Study</h3>
                    <p className="text-sm text-[#263326]/75 mt-1">
                      Catatan, ringkasan materi, flashcard, dan forum kelas.
                    </p>
                  </div>
                </div>
                <div className="flex flex-col items-center space-y-4">
                  <MatchmakerPhoneMockup interactive />
                  <div className="text-center max-w-[260px]">
                    <h3 className="font-display text-base font-bold text-[#173F20]">3. Group Matchmaker</h3>
                    <p className="text-sm text-[#263326]/75 mt-1">
                      Temukan kelompok tugas dan pesan bimbingan dosen.
                    </p>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
                className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12"
              >
                <div className="lg:col-span-5 flex justify-center">
                  {activeTab === 'beranda' && <BerandaPhoneMockup interactive />}
                  {activeTab === 'peer-study' && <PeerStudyPhoneMockup interactive />}
                  {activeTab === 'matchmaker' && <MatchmakerPhoneMockup interactive />}
                </div>

                {detail && (
                  <div className="lg:col-span-7 space-y-6">
                    <div className="space-y-3">
                      <p className="text-sm font-bold text-[#477A35]">Pratinjau Layar Aplikasi</p>
                      <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#173F20]">
                        {detail.title}
                      </h3>
                      <p className="text-base sm:text-lg leading-relaxed text-[#263326]/85">
                        {detail.subtitle}
                      </p>
                    </div>

                    <div className="space-y-3 border-t border-[#173F20]/10 pt-5">
                      {detail.highlights.map((item, idx) => (
                        <div key={item} className="flex items-start gap-3">
                          <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#F5E99A] font-display text-xs font-extrabold text-[#173F20] tabular-nums">
                            0{idx + 1}
                          </span>
                          <p className="text-sm sm:text-base text-[#263326]/85">{item}</p>
                        </div>
                      ))}
                    </div>

                    <p className="text-xs font-medium text-[#477A35]">
                      Pilih tab di atas untuk melihat tampilan lengkap fitur Beranda, Peer Study, atau Group Matchmaker.
                    </p>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
