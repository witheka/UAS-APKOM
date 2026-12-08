import React, { useEffect, useState } from 'react';
import { ArrowRight, BookOpen, CalendarCheck2, Users, X } from 'lucide-react';

interface AppLaunchModalProps {
  open: boolean;
  onClose: () => void;
  onGoToPreview: () => void;
}

type RoleKey = 'mahasiswa' | 'pj' | 'dosen';

const ROLE_GUIDES: Record<
  RoleKey,
  { label: string; summary: string; steps: string[]; icon: typeof Users }
> = {
  mahasiswa: {
    label: 'Mahasiswa',
    summary: 'Pantau status kelas harian, akses catatan Peer Study, dan temukan rekan kelompok sesuai jam luang.',
    steps: [
      'Cek status ruang kelas real-time dari PJ sebelum berangkat kuliah.',
      'Unduh ringkasan materi & pelajari flashcard di halaman Peer Study.',
      'Gabung kelompok tugas dan atur jadwal bimbingan dosen dengan cepat.',
    ],
    icon: BookOpen,
  },
  pj: {
    label: 'PJ Mata Kuliah',
    summary: 'Kelola pengumuman kelas, sinkronisasi silabus, presensi, dan rotasi presentasi tanpa tercecer di chat.',
    steps: [
      'Perbarui status kelas (On-time, Pindah Ruang, Daring, Reschedule, Kosong) dalam satu klik.',
      'Sinkronkan agenda silabus dan tenggat tugas ke seluruh mahasiswa kelas.',
      'Atur giliran presentasi dan notulensi pertemuan secara adil dan transparan.',
    ],
    icon: CalendarCheck2,
  },
  dosen: {
    label: 'Dosen',
    summary: 'Kelola slot bimbingan mahasiswa terstruktur dengan agenda singkat sebelum sesi konsultasi dimulai.',
    steps: [
      'Tentukan slot waktu konsultasi mingguan sesuai ketersediaan Anda.',
      'Terima daftar agenda singkat dari kelompok sebelum bimbingan berlangsung.',
      'Pantau kemajuan silabus dan aktivitas diskusi kelas secara ringkas.',
    ],
    icon: Users,
  },
};

export function AppLaunchModal({ open, onClose, onGoToPreview }: AppLaunchModalProps) {
  const [role, setRole] = useState<RoleKey>('mahasiswa');

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const activeGuide = ROLE_GUIDES[role];
  const Icon = activeGuide.icon;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#173F20]/55 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="launch-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-lg rounded-3xl bg-[#FFFDF5] p-6 sm:p-8 shadow-2xl border border-[#173F20]/15 text-left">
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup jendela akses aplikasi"
          className="absolute top-5 right-5 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#FBF7E9] text-[#173F20] hover:bg-[#A8B98A]/30 transition-colors cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="pr-10 space-y-2">
          <p className="text-xs font-bold text-[#477A35]">Akses Aplikasi Ruang Rawamangun</p>
          <h3 id="launch-modal-title" className="font-display text-2xl font-extrabold text-[#173F20]">
            Siap Mencoba Ruang Rawamangun?
          </h3>
          <p className="text-sm leading-relaxed text-[#263326]/80">
            Tautan aplikasi utama belum ditautkan pada konfigurasi saat ini. Sambil menunggu peluncuran penuh, pilih peran Anda dan jelajahi pratinjau interaktif fitur aplikasi.
          </p>
        </div>

        {/* Role Selector */}
        <div className="mt-5 grid grid-cols-3 gap-1.5 rounded-2xl bg-[#FBF7E9] p-1.5 border border-[#173F20]/10">
          {(Object.keys(ROLE_GUIDES) as RoleKey[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setRole(key)}
              className={`rounded-xl py-2 px-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                role === key
                  ? 'bg-[#173F20] text-[#FFFDF5]'
                  : 'text-[#263326]/80 hover:text-[#173F20]'
              }`}
            >
              {ROLE_GUIDES[key].label}
            </button>
          ))}
        </div>

        <div className="mt-5 rounded-2xl bg-[#FBF7E9] p-5 border border-[#173F20]/10 space-y-3">
          <div className="flex items-center gap-2.5 text-[#173F20]">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#477A35] text-[#FFFDF5]">
              <Icon className="h-4 w-4" aria-hidden="true" />
            </div>
            <p className="font-display font-bold text-base">Peran {activeGuide.label}</p>
          </div>
          <p className="text-sm text-[#263326]/85 leading-relaxed">{activeGuide.summary}</p>
          <ul className="space-y-2 pt-1 text-xs sm:text-sm text-[#263326]/80">
            {activeGuide.steps.map((step, i) => (
              <li key={step} className="flex items-start gap-2">
                <span className="font-display font-bold text-[#477A35] tabular-nums">
                  0{i + 1}.
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] rounded-xl px-4 py-2.5 text-sm font-semibold text-[#263326]/80 hover:bg-[#FBF7E9] transition-colors cursor-pointer"
          >
            Tutup
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onGoToPreview();
            }}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#173F20] px-5 py-2.5 text-sm font-semibold text-[#FFFDF5] hover:bg-[#23582f] transition-colors cursor-pointer"
          >
            <span>Lihat Pratinjau Interaktif</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
