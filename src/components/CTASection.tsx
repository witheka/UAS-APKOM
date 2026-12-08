import { useState } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

const CTA_IMAGE_SRC = '/src/assets/images/cta_campus_growth_1796739235758.jpg';

interface CTASectionProps {
  onTryApp: () => void;
}

export function CTASection({ onTryApp }: CTASectionProps) {
  const [imgError, setImgError] = useState(false);

  const scrollToFeatures = () => {
    const el = document.getElementById('fitur');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="coba-aplikasi"
      className="relative overflow-hidden bg-[#173F20] py-16 sm:py-24 text-[#FFFDF5]"
    >
      {/* Organic decorative botanical leaf shapes */}
      <svg
        aria-hidden="true"
        viewBox="0 0 320 320"
        fill="none"
        className="pointer-events-none absolute -top-20 -left-20 h-72 w-72 text-[#A8B98A]/10"
      >
        <path
          d="M280 40C160 40 70 110 50 250C130 250 205 205 255 135C195 170 130 198 85 215C110 135 175 82 280 40Z"
          fill="currentColor"
        />
      </svg>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 right-0 h-80 w-80 rounded-full bg-[#F5E99A]/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 space-y-6"
          >
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold leading-[1.15] tracking-tight text-[#FFFDF5] text-balance">
              Saatnya Kuliah Lebih Teratur,{' '}
              <span className="text-[#F5E99A]">Mulai dari Satu Ruang.</span>
            </h2>

            <p className="text-base sm:text-lg leading-relaxed text-[#FBF7E9]/85 max-w-xl">
              Jangan biarkan informasi kelas, materi belajar, dan aktivitas kelompok tersebar di berbagai tempat. Satukan semuanya bersama Ruang Rawamangun.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={onTryApp}
                className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-xl bg-[#F5E99A] px-7 py-3.5 text-base font-bold text-[#173F20] shadow-lg hover:bg-[#f8efaf] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5E99A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#173F20]"
              >
                <span>Coba Aplikasi Sekarang</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={scrollToFeatures}
                className="inline-flex min-h-[50px] items-center justify-center rounded-xl border border-[#FBF7E9]/35 px-7 py-3.5 text-base font-semibold text-[#FBF7E9] hover:bg-[#FBF7E9]/10 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5E99A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#173F20]"
              >
                Jelajahi Fitur
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-5"
          >
            <div className="rounded-[2rem] bg-[#FFFDF5]/10 p-3 border border-[#FBF7E9]/15">
              {!imgError ? (
                <img
                  src={CTA_IMAGE_SRC}
                  alt="Ilustrasi mahasiswa belajar bersama dalam ekosistem Ruang Rawamangun"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="aspect-[4/3] w-full rounded-[1.5rem] object-cover"
                />
              ) : (
                <div className="aspect-[4/3] w-full rounded-[1.5rem] bg-[#23582f] flex flex-col items-center justify-center p-8 text-center">
                  <Sparkles className="h-10 w-10 text-[#F5E99A] mb-3" aria-hidden="true" />
                  <p className="font-display text-lg font-bold text-[#FFFDF5]">
                    Satu Ruang untuk Setiap Kelas
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
