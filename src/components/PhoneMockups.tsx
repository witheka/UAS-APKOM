import React, { useState } from 'react';
import { BookOpen, Calendar, Users } from 'lucide-react';

interface PhoneFrameProps {
  children: React.ReactNode;
  className?: string;
  label?: string;
}

export function PhoneFrame({ children, className = '', label }: PhoneFrameProps) {
  return (
    <div
      className={`relative mx-auto w-full max-w-[275px] rounded-[2.25rem] border-[6px] border-[#173F20] bg-[#FAF6E8] shadow-[0_20px_50px_-15px_rgba(23,63,32,0.24)] overflow-hidden ${className}`}
      aria-label={label}
    >
      {/* Top Speaker Notch */}
      <div className="flex items-center justify-between bg-[#173F20] px-5 pt-2 pb-1.5 text-[10px] font-medium text-[#FBF7E9]/90 tabular-nums">
        <span>08.15</span>
        <div className="h-3 w-16 rounded-full bg-[#0e2914]" aria-hidden="true" />
        <span>5G</span>
      </div>
      <div className="bg-[#FAF6E8]">{children}</div>
    </div>
  );
}

interface MockupScreenProps {
  src: string;
  alt: string;
  label: string;
  fallbackTitle: string;
  FallbackIcon: typeof Calendar;
}

function AppScreenshotScreen({
  src,
  alt,
  label,
  fallbackTitle,
  FallbackIcon,
}: MockupScreenProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <PhoneFrame label={label}>
      {!imgError ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="block w-full h-auto aspect-[720/1426] object-cover object-top select-none"
        />
      ) : (
        <div className="flex aspect-[720/1426] w-full flex-col items-center justify-center bg-[#FBF7E9] p-6 text-center text-[#173F20]">
          <FallbackIcon className="mb-3 h-10 w-10 text-[#477A35]" aria-hidden="true" />
          <p className="font-display text-sm font-bold">{fallbackTitle}</p>
        </div>
      )}
    </PhoneFrame>
  );
}

export function BerandaPhoneMockup({ interactive: _interactive = true }: { interactive?: boolean }) {
  return (
    <AppScreenshotScreen
      src="/assets/aistudio/WhatsApp_Image_2026-12-09_at_7.37.06_PM_05328e29.jpeg"
      alt="Tampilan Beranda Ruang Rawamangun menampilkan Status Kelas Pengantar Komunikasi, Kalender Silabus, dan pengingat Tugas Analisis Media"
      label="Mockup Layar Beranda Ruang Rawamangun"
      fallbackTitle="Beranda Ruang Rawamangun"
      FallbackIcon={Calendar}
    />
  );
}

export function PeerStudyPhoneMockup({ interactive: _interactive = true }: { interactive?: boolean }) {
  return (
    <AppScreenshotScreen
      src="/assets/aistudio/WhatsApp_Image_2026-12-09_at_7.37.06_PM__1__807dc38b.jpeg"
      alt="Tampilan Peer Study & Review Exchange menampilkan Ringkasan Materi, Flashcard Teori Komunikasi, dan Forum Diskusi"
      label="Mockup Layar Peer Study Ruang Rawamangun"
      fallbackTitle="Peer Study & Review Exchange"
      FallbackIcon={BookOpen}
    />
  );
}

export function MatchmakerPhoneMockup({ interactive: _interactive = true }: { interactive?: boolean }) {
  return (
    <AppScreenshotScreen
      src="/assets/aistudio/WhatsApp_Image_2026-12-09_at_7.37.07_PM_481bd063.jpeg"
      alt="Tampilan Consultation & Group Matchmaker menampilkan pencocokan anggota kelompok dan Booking Bimbingan Dosen"
      label="Mockup Layar Group Matchmaker Ruang Rawamangun"
      fallbackTitle="Consultation & Group Matchmaker"
      FallbackIcon={Users}
    />
  );
}
