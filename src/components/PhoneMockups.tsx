import React, { useState } from 'react';
import {
  Bell,
  BookOpen,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Download,
  FileText,
  Layers,
  MapPin,
  MessageSquare,
  RotateCw,
  Users,
  Video,
} from 'lucide-react';

interface PhoneFrameProps {
  children: React.ReactNode;
  className?: string;
  label?: string;
}

export function PhoneFrame({ children, className = '', label }: PhoneFrameProps) {
  return (
    <div
      className={`relative mx-auto w-full max-w-[290px] rounded-[2.25rem] border-[6px] border-[#173F20] bg-[#FFFDF5] shadow-[0_20px_50px_-15px_rgba(23,63,32,0.22)] overflow-hidden ${className}`}
      aria-label={label}
    >
      {/* Top Speaker Notch */}
      <div className="flex items-center justify-between bg-[#173F20] px-5 pt-2 pb-1.5 text-[10px] font-medium text-[#FBF7E9]/90 tabular-nums">
        <span>08.15</span>
        <div className="h-3 w-16 rounded-full bg-[#0e2914]" aria-hidden="true" />
        <span>5G</span>
      </div>
      <div className="bg-[#FFFDF5]">{children}</div>
    </div>
  );
}

type ClassStatusKey = 'ontime' | 'pindah' | 'daring' | 'reschedule' | 'kosong';

const CLASS_STATUS_MAP: Record<
  ClassStatusKey,
  { label: string; room: string; note: string; bg: string; text: string }
> = {
  ontime: {
    label: 'On-time',
    room: 'Gd. Dewi Sartika R. 304',
    note: 'Dosen sudah menuju kelas',
    bg: 'bg-[#477A35]',
    text: 'text-[#FFFDF5]',
  },
  pindah: {
    label: 'Pindah Ruang',
    room: 'Gd. Bung Hatta R. 201',
    note: 'Dialihkan dari R. 304',
    bg: 'bg-[#F5E99A]',
    text: 'text-[#173F20]',
  },
  daring: {
    label: 'Daring',
    room: 'Tautan Video Kelas',
    note: 'Link disematkan oleh PJ',
    bg: 'bg-[#A8B98A]',
    text: 'text-[#173F20]',
  },
  reschedule: {
    label: 'Reschedule',
    room: 'Jumat, 13.00 WIB',
    note: 'Disepakati kelas & dosen',
    bg: 'bg-[#F5E99A]',
    text: 'text-[#173F20]',
  },
  kosong: {
    label: 'Kosong',
    room: 'Tugas Mandiri',
    note: 'Baca Bab 4 di Peer Study',
    bg: 'bg-[#263326]/10',
    text: 'text-[#263326]',
  },
};

const WEEK_DAYS = [
  { day: 'Sen', date: '12', topic: 'Pengantar Regresi Linear' },
  { day: 'Sel', date: '13', topic: 'Uji Asumsi Klasik & Praktikum' },
  { day: 'Rab', date: '14', topic: 'Studi Kasus Data Kampus' },
  { day: 'Kam', date: '15', topic: 'Diskusi Bab 4 & Kuis Singkat' },
];

export function BerandaPhoneMockup({ interactive = true }: { interactive?: boolean }) {
  const [status, setStatus] = useState<ClassStatusKey>('ontime');
  const [selectedDay, setSelectedDay] = useState<string>('13');

  const activeStatus = CLASS_STATUS_MAP[status];
  const activeDay = WEEK_DAYS.find((d) => d.date === selectedDay) ?? WEEK_DAYS[1];

  return (
    <PhoneFrame label="Mockup Layar Beranda Ruang Rawamangun">
      <div className="p-3.5 space-y-3 text-left">
        {/* App Header */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[10px] font-medium text-[#477A35]">Semester Ganjil · 2026</p>
            <h4 className="text-sm font-bold text-[#173F20] leading-tight">Beranda Kelas</h4>
          </div>
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#FBF7E9] text-[#173F20] border border-[#173F20]/10">
            <Bell className="h-3.5 w-3.5" />
          </div>
        </div>

        {/* Status Kelas Real-Time */}
        <div className="rounded-2xl bg-[#FBF7E9] p-3 border border-[#173F20]/10 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] font-semibold text-[#263326]/70">Status Kelas Hari Ini</span>
            <span
              className={`rounded-md px-2 py-0.5 text-[10px] font-bold ${activeStatus.bg} ${activeStatus.text}`}
            >
              {activeStatus.label}
            </span>
          </div>
          <div>
            <p className="text-xs font-bold text-[#173F20]">Statistika Terapan</p>
            <p className="mt-0.5 flex items-center gap-1 text-[10px] text-[#263326]/80">
              <MapPin className="h-3 w-3 text-[#477A35] shrink-0" />
              <span className="truncate">{activeStatus.room}</span>
            </p>
            <p className="mt-0.5 text-[10px] text-[#477A35] font-medium">{activeStatus.note}</p>
          </div>

          {interactive && (
            <div className="flex flex-wrap gap-1 pt-1 border-t border-[#173F20]/10">
              {(Object.keys(CLASS_STATUS_MAP) as ClassStatusKey[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setStatus(key)}
                  className={`rounded-md px-1.5 py-0.5 text-[9px] font-semibold transition-colors cursor-pointer ${
                    status === key
                      ? 'bg-[#173F20] text-[#FFFDF5]'
                      : 'bg-[#FFFDF5] text-[#263326]/75 hover:bg-[#A8B98A]/30'
                  }`}
                >
                  {CLASS_STATUS_MAP[key].label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Kalender Silabus */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-[10px]">
            <span className="font-bold text-[#173F20] flex items-center gap-1">
              <Calendar className="h-3 w-3 text-[#477A35]" />
              Kalender Silabus
            </span>
            <span className="text-[#263326]/65 tabular-nums">Pekan 6</span>
          </div>
          <div className="grid grid-cols-4 gap-1.5">
            {WEEK_DAYS.map((item) => {
              const active = item.date === selectedDay;
              return (
                <button
                  key={item.date}
                  type="button"
                  onClick={() => interactive && setSelectedDay(item.date)}
                  className={`rounded-xl py-1.5 text-center transition-colors ${
                    interactive ? 'cursor-pointer' : ''
                  } ${
                    active
                      ? 'bg-[#173F20] text-[#FFFDF5]'
                      : 'bg-[#FBF7E9] text-[#263326] hover:bg-[#A8B98A]/25'
                  }`}
                >
                  <span className="block text-[9px] opacity-80">{item.day}</span>
                  <span className="block text-xs font-bold tabular-nums">{item.date}</span>
                </button>
              );
            })}
          </div>
          <p className="rounded-lg bg-[#FFFDF5] border border-[#173F20]/10 px-2.5 py-1.5 text-[10px] text-[#263326]">
            Topik: <strong className="text-[#173F20]">{activeDay.topic}</strong>
          </p>
        </div>

        {/* Presensi, Tugas, & Rotasi Presentasi */}
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-xl bg-[#F5E99A]/45 p-2 border border-[#173F20]/10">
            <p className="text-[9px] font-medium text-[#173F20]/80">Rekap Presensi</p>
            <p className="text-sm font-extrabold text-[#173F20] tabular-nums">92% Hadir</p>
            <p className="text-[9px] text-[#263326]/75 tabular-nums">11 dari 12 sesi</p>
          </div>
          <div className="rounded-xl bg-[#A8B98A]/25 p-2 border border-[#173F20]/10">
            <p className="text-[9px] font-medium text-[#173F20]/80">Tenggat Tugas</p>
            <p className="text-[11px] font-bold text-[#173F20] leading-tight mt-0.5">
              Analisis Regresi
            </p>
            <p className="text-[9px] text-[#477A35] font-semibold mt-0.5 tabular-nums">Besok, 23.59</p>
          </div>
        </div>

        {/* Giliran Presentasi & Notulensi */}
        <div className="rounded-xl bg-[#173F20] px-3 py-2 text-[#FFFDF5]">
          <div className="flex items-center justify-between text-[10px]">
            <span className="font-semibold text-[#F5E99A]">Rotasi Presentasi & Notulensi</span>
          </div>
          <p className="mt-0.5 text-[10px] text-[#FBF7E9]/90">
            Presenter: Kel. 3 · Notulis: Raka P.
          </p>
        </div>
      </div>
    </PhoneFrame>
  );
}

type PeerTabKey = 'catatan' | 'ringkasan' | 'flashcard' | 'forum';

const FLASHCARDS = [
  {
    front: 'Apa fungsi utama Central Executive pada model memori Baddeley?',
    back: 'Mengatur atensi, mengoordinasikan phonological loop & visuospatial sketchpad, serta mengambil informasi dari memori jangka panjang.',
  },
  {
    front: 'Apa perbedaan Memori Episodik dan Memori Semantik?',
    back: 'Episodik menyimpan pengalaman pribadi terikat waktu & tempat; Semantik menyimpan fakta umum & konsep bahasa.',
  },
];

export function PeerStudyPhoneMockup({ interactive = true }: { interactive?: boolean }) {
  const [activeTab, setActiveTab] = useState<PeerTabKey>('catatan');
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const tabs: { key: PeerTabKey; label: string }[] = [
    { key: 'catatan', label: 'Catatan' },
    { key: 'ringkasan', label: 'Ringkasan' },
    { key: 'flashcard', label: 'Flashcard' },
    { key: 'forum', label: 'Forum' },
  ];

  return (
    <PhoneFrame label="Mockup Layar Peer Study Ruang Rawamangun">
      <div className="p-3.5 space-y-3 text-left">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[10px] font-medium text-[#477A35]">Psikologi Kognitif · Kelas B</p>
            <h4 className="text-sm font-bold text-[#173F20] leading-tight">Peer Study Exchange</h4>
          </div>
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#FBF7E9] text-[#477A35] border border-[#173F20]/10">
            <BookOpen className="h-3.5 w-3.5" />
          </div>
        </div>

        {/* Category Tabs */}
        <div className="grid grid-cols-4 gap-1 rounded-xl bg-[#FBF7E9] p-1 border border-[#173F20]/10">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => interactive && setActiveTab(tab.key)}
              className={`rounded-lg py-1 text-[9.5px] font-semibold transition-colors ${
                interactive ? 'cursor-pointer' : ''
              } ${
                activeTab === tab.key
                  ? 'bg-[#173F20] text-[#FFFDF5]'
                  : 'text-[#263326]/75 hover:text-[#173F20]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === 'catatan' && (
          <div className="space-y-2">
            <div className="rounded-2xl bg-[#FBF7E9] p-2.5 border border-[#173F20]/10 space-y-1.5">
              <div className="flex items-center justify-between text-[9.5px] text-[#477A35] font-semibold">
                <span className="flex items-center gap-1">
                  <CheckCircle2 className="h-3 w-3" />
                  Terverifikasi Mahasiswa
                </span>
                <span className="text-[#263326]/65 tabular-nums">148 unduhan</span>
              </div>
              <p className="text-xs font-bold text-[#173F20]">
                Catatan Pertemuan 5: Atensi & Persepsi Visual
              </p>
              <p className="text-[10px] text-[#263326]/80 leading-snug">
                Oleh Dinda Larasati · Lengkap dengan diagram alur filter Broadbent.
              </p>
              <div className="flex items-center justify-between pt-1 text-[9.5px] text-[#477A35] font-semibold">
                <span className="flex items-center gap-1">
                  <FileText className="h-3 w-3" />
                  PDF · 12 halaman
                </span>
                <span className="flex items-center gap-1 text-[#173F20]">
                  <Download className="h-3 w-3" />
                  Simpan
                </span>
              </div>
            </div>

            <div className="rounded-2xl bg-[#FFFDF5] p-2.5 border border-[#173F20]/10 space-y-1">
              <div className="flex items-center justify-between text-[9.5px] text-[#263326]/65">
                <span>Silabus Pekan 6</span>
                <span className="tabular-nums">94 unduhan</span>
              </div>
              <p className="text-xs font-bold text-[#173F20]">
                Rangkuman Bab Memori Kerja & LTM
              </p>
              <p className="text-[10px] text-[#263326]/75">Oleh Gilang Ramadhan</p>
            </div>
          </div>
        )}

        {activeTab === 'ringkasan' && (
          <div className="space-y-2">
            <div className="rounded-2xl bg-[#F5E99A]/35 p-3 border border-[#173F20]/10 space-y-1.5">
              <span className="text-[9.5px] font-bold text-[#173F20] flex items-center gap-1">
                <Layers className="h-3 w-3 text-[#477A35]" />
                Ringkasan Siap UTS
              </span>
              <p className="text-xs font-bold text-[#173F20]">
                Modul 1–6: Kognisi, Memori & Pengambilan Keputusan
              </p>
              <p className="text-[10px] text-[#263326]/80 leading-relaxed">
                Disusun bersama 4 mahasiswa dan dicek ulang oleh PJ mata kuliah sebelum pekan ujian.
              </p>
              <div className="pt-1 flex items-center justify-between text-[10px] font-semibold text-[#173F20] tabular-nums">
                <span>216 mahasiswa terbantu</span>
                <span className="text-[#477A35]">Buka Modul →</span>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'flashcard' && (
          <div className="space-y-2">
            <button
              type="button"
              onClick={() => interactive && setFlipped((f) => !f)}
              className="w-full rounded-2xl bg-[#173F20] p-3.5 text-left text-[#FFFDF5] transition-transform active:scale-[0.99] cursor-pointer min-h-[124px] flex flex-col justify-between"
            >
              <div className="flex items-center justify-between text-[9.5px] text-[#F5E99A]">
                <span className="tabular-nums">
                  Kartu {cardIndex + 1} / {FLASHCARDS.length}
                </span>
                <span className="flex items-center gap-1">
                  <RotateCw className="h-3 w-3" />
                  {flipped ? 'Jawaban' : 'Ketuk untuk balik'}
                </span>
              </div>
              <p className="text-[11.5px] font-medium leading-relaxed text-[#FBF7E9] mt-2">
                {flipped ? FLASHCARDS[cardIndex].back : FLASHCARDS[cardIndex].front}
              </p>
            </button>
            <div className="flex items-center justify-between text-[10px]">
              <button
                type="button"
                onClick={() => {
                  setFlipped(false);
                  setCardIndex((prev) => (prev === 0 ? FLASHCARDS.length - 1 : prev - 1));
                }}
                className="rounded-lg bg-[#FBF7E9] px-2.5 py-1 font-semibold text-[#173F20] border border-[#173F20]/10 cursor-pointer"
              >
                ← Sebelumnya
              </button>
              <button
                type="button"
                onClick={() => {
                  setFlipped(false);
                  setCardIndex((prev) => (prev + 1) % FLASHCARDS.length);
                }}
                className="rounded-lg bg-[#A8B98A]/35 px-2.5 py-1 font-semibold text-[#173F20] cursor-pointer"
              >
                Berikutnya →
              </button>
            </div>
          </div>
        )}

        {activeTab === 'forum' && (
          <div className="space-y-2">
            <div className="rounded-2xl bg-[#FBF7E9] p-3 border border-[#173F20]/10 space-y-1.5">
              <div className="flex items-center gap-1 text-[9.5px] font-semibold text-[#477A35]">
                <MessageSquare className="h-3 w-3" />
                Topik Minggu 5 · 8 Tanggapan
              </div>
              <p className="text-xs font-bold text-[#173F20]">
                Bedanya priming semantik dan priming perseptual di contoh kasus?
              </p>
              <p className="text-[10px] text-[#263326]/80 leading-snug">
                Jawaban teratas (Naufal A.): Priming semantik bergantung pada makna kata, misalnya "dokter" memicu "perawat"...
              </p>
            </div>
          </div>
        )}

        {/* Quick stats footer */}
        <div className="rounded-xl bg-[#A8B98A]/20 px-3 py-2 flex items-center justify-between text-[10px] text-[#173F20]">
          <span className="font-semibold">24 Materi Terkurasi</span>
          <span className="text-[#477A35] font-bold">Aktif Pekan Ini</span>
        </div>
      </div>
    </PhoneFrame>
  );
}

type MatchTabKey = 'tim' | 'bimbingan';

export function MatchmakerPhoneMockup({ interactive = true }: { interactive?: boolean }) {
  const [mode, setMode] = useState<MatchTabKey>('tim');
  const [joinedTeam, setJoinedTeam] = useState<boolean>(false);
  const [selectedSlot, setSelectedSlot] = useState<string>('Kam, 10.00 WIB');
  const [booked, setBooked] = useState<boolean>(false);

  const slots = ['Kam, 10.00 WIB', 'Kam, 14.30 WIB', 'Jum, 09.30 WIB'];

  return (
    <PhoneFrame label="Mockup Layar Group Matchmaker Ruang Rawamangun">
      <div className="p-3.5 space-y-3 text-left">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[10px] font-medium text-[#477A35]">Manajemen Proyek TI</p>
            <h4 className="text-sm font-bold text-[#173F20] leading-tight">
              Group & Bimbingan
            </h4>
          </div>
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#FBF7E9] text-[#173F20] border border-[#173F20]/10">
            <Users className="h-3.5 w-3.5" />
          </div>
        </div>

        {/* Mode Switcher */}
        <div className="grid grid-cols-2 gap-1 rounded-xl bg-[#FBF7E9] p-1 border border-[#173F20]/10">
          <button
            type="button"
            onClick={() => interactive && setMode('tim')}
            className={`rounded-lg py-1.5 text-[10px] font-semibold transition-colors ${
              interactive ? 'cursor-pointer' : ''
            } ${
              mode === 'tim'
                ? 'bg-[#173F20] text-[#FFFDF5]'
                : 'text-[#263326]/75 hover:text-[#173F20]'
            }`}
          >
            Cari Kelompok
          </button>
          <button
            type="button"
            onClick={() => interactive && setMode('bimbingan')}
            className={`rounded-lg py-1.5 text-[10px] font-semibold transition-colors ${
              interactive ? 'cursor-pointer' : ''
            } ${
              mode === 'bimbingan'
                ? 'bg-[#173F20] text-[#FFFDF5]'
                : 'text-[#263326]/75 hover:text-[#173F20]'
            }`}
          >
            Bimbingan Dosen
          </button>
        </div>

        {mode === 'tim' ? (
          <div className="space-y-2.5">
            {/* Matching Team Card */}
            <div className="rounded-2xl bg-[#FBF7E9] p-3 border border-[#173F20]/10 space-y-2">
              <div className="flex items-center justify-between text-[9.5px]">
                <span className="font-bold text-[#477A35] tabular-nums">Cocok 88% Jam Luang</span>
                <span className="text-[#263326]/70">Butuh 1 Anggota</span>
              </div>
              <p className="text-xs font-bold text-[#173F20]">Kelompok 04 — Riset UX Kampus</p>
              <p className="text-[10px] text-[#263326]/80 flex items-center gap-1">
                <Clock className="h-3 w-3 text-[#477A35] shrink-0" />
                Luang bersama: Sel & Kam, 13.00–15.00
              </p>

              {/* Member avatars & roles */}
              <div className="space-y-1 pt-1 border-t border-[#173F20]/10 text-[9.5px]">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 font-medium text-[#173F20]">
                    <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#173F20] text-[8px] font-bold text-[#FFFDF5]">
                      TA
                    </span>
                    Tari A.
                  </span>
                  <span className="text-[#263326]/70">Koordinasi & Riset</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 font-medium text-[#173F20]">
                    <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#477A35] text-[8px] font-bold text-[#FFFDF5]">
                      BF
                    </span>
                    Bima F.
                  </span>
                  <span className="text-[#263326]/70">Penulisan Laporan</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 font-medium text-[#477A35]">
                    <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#F5E99A] text-[8px] font-bold text-[#173F20]">
                      +
                    </span>
                    Peran Terbuka
                  </span>
                  <span className="font-semibold text-[#173F20]">Visual / Presentasi</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => interactive && setJoinedTeam((j) => !j)}
                className={`mt-1 w-full rounded-xl py-1.5 text-[10.5px] font-bold transition-colors flex items-center justify-center gap-1 ${
                  interactive ? 'cursor-pointer' : ''
                } ${
                  joinedTeam
                    ? 'bg-[#477A35] text-[#FFFDF5]'
                    : 'bg-[#173F20] text-[#FFFDF5] hover:bg-[#23582f]'
                }`}
              >
                {joinedTeam ? (
                  <>
                    <Check className="h-3 w-3" />
                    Tergabung di Tim
                  </>
                ) : (
                  'Gabung Tim'
                )}
              </button>
            </div>

            {/* Compact Lecturer Consultation teaser */}
            <div className="rounded-xl bg-[#A8B98A]/25 px-3 py-2 flex items-center justify-between text-[10px]">
              <div>
                <p className="font-bold text-[#173F20]">Booking Bimbingan Dosen</p>
                <p className="text-[#263326]/75">3 slot tersedia pekan ini</p>
              </div>
              <Video className="h-3.5 w-3.5 text-[#477A35]" />
            </div>
          </div>
        ) : (
          <div className="space-y-2.5">
            <div className="rounded-2xl bg-[#FBF7E9] p-3 border border-[#173F20]/10 space-y-2">
              <p className="text-[9.5px] font-semibold text-[#477A35]">Booking Bimbingan Dosen</p>
              <div>
                <p className="text-xs font-bold text-[#173F20]">Dr. Hendra Wijaya, M.Kom.</p>
                <p className="text-[10px] text-[#263326]/75">Gedung C R. Dosen 2 / Daring</p>
              </div>

              <div className="space-y-1">
                <p className="text-[9.5px] font-semibold text-[#173F20]">Pilih Slot Konsultasi</p>
                <div className="space-y-1">
                  {slots.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => {
                        if (!interactive) return;
                        setSelectedSlot(slot);
                        setBooked(false);
                      }}
                      className={`w-full rounded-lg px-2.5 py-1 text-left text-[10px] font-semibold tabular-nums transition-colors ${
                        interactive ? 'cursor-pointer' : ''
                      } ${
                        selectedSlot === slot
                          ? 'bg-[#F5E99A] text-[#173F20]'
                          : 'bg-[#FFFDF5] text-[#263326]/80 border border-[#173F20]/10'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-lg bg-[#FFFDF5] p-2 border border-[#173F20]/10">
                <p className="text-[9px] text-[#263326]/65">Agenda Singkat</p>
                <p className="text-[10px] font-medium text-[#173F20]">
                  Review Bab 2 & pembagian peran survei
                </p>
              </div>

              <button
                type="button"
                onClick={() => interactive && setBooked((b) => !b)}
                className={`w-full rounded-xl py-1.5 text-[10.5px] font-bold transition-colors ${
                  interactive ? 'cursor-pointer' : ''
                } ${
                  booked
                    ? 'bg-[#477A35] text-[#FFFDF5]'
                    : 'bg-[#173F20] text-[#FFFDF5] hover:bg-[#23582f]'
                }`}
              >
                {booked ? `Terjadwal: ${selectedSlot}` : 'Pesan Jadwal Bimbingan'}
              </button>
            </div>
          </div>
        )}
      </div>
    </PhoneFrame>
  );
}
