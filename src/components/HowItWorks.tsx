import { useState } from 'react';
import { Bell, BookOpen, Calendar, FileText, Smartphone, Users } from 'lucide-react';
import { motion } from 'motion/react';

const COLLAB_IMAGE_SRC = '/src/assets/images/how_step_collaborate_1796739234869.jpg';

export function HowItWorks() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="cara-kerja" className="bg-[#FBF7E9] py-16 sm:py-24 scroll-mt-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center space-y-4">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#173F20] text-balance">
            Mulai Lebih Terorganisir dalam 3 Langkah.
          </h2>
          <p className="text-base sm:text-lg leading-relaxed text-[#263326]/80">
            Tidak perlu proses yang rumit. Ruang Rawamangun dirancang agar mudah digunakan sejak pertama kali.
          </p>
        </div>

        <div className="relative mt-14">
          {/* Desktop connector line */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-32 left-[16%] right-[16%] h-0.5 border-t-2 border-dashed border-[#477A35]/30 z-0"
          />

          <div className="relative z-10 grid grid-cols-1 gap-8 lg:grid-cols-3 lg:gap-10">
            {/* LANGKAH 01 */}
            <motion.article
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.4 }}
              className="flex flex-col rounded-3xl bg-[#FFFDF5] p-6 sm:p-7 border border-[#173F20]/10 shadow-[0_12px_30px_-15px_rgba(23,63,32,0.08)]"
            >
              {/* Visual Langkah 1: Ilustrasi smartphone dengan beranda aplikasi */}
              <div className="mb-6 flex h-48 items-center justify-center rounded-2xl bg-[#EEF3E5] p-4 overflow-hidden">
                <div className="w-36 rounded-2xl border-[3px] border-[#173F20] bg-[#FFFDF5] p-2.5 shadow-md">
                  <div className="flex items-center justify-between border-b border-[#173F20]/10 pb-1.5">
                    <span className="text-[9px] font-bold text-[#173F20]">Ruang Kelas</span>
                    <Smartphone className="h-3 w-3 text-[#477A35]" aria-hidden="true" />
                  </div>
                  <div className="mt-2 space-y-1.5">
                    <div className="rounded-lg bg-[#477A35] px-2 py-1 text-[8px] font-semibold text-[#FFFDF5]">
                      Mahasiswa · PJ · Dosen
                    </div>
                    <div className="rounded-lg bg-[#FBF7E9] px-2 py-1.5 text-[8px] font-medium text-[#173F20]">
                      Statistika Terapan
                    </div>
                    <div className="rounded-lg bg-[#F5E99A]/60 px-2 py-1 text-[8px] font-semibold text-[#173F20]">
                      3 Kelas Aktif
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#173F20] font-display text-sm font-extrabold text-[#F5E99A] tabular-nums">
                  01
                </span>
                <h3 className="font-display text-xl font-bold text-[#173F20]">
                  Masuk ke Ruang Kelasmu
                </h3>
              </div>
              <p className="mt-3 text-base leading-relaxed text-[#263326]/80">
                Mahasiswa, PJ mata kuliah, dan dosen dapat mengakses ruang akademik sesuai kebutuhan dan perannya masing-masing.
              </p>
            </motion.article>

            {/* LANGKAH 02 */}
            <motion.article
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.4, delay: 0.08 }}
              className="flex flex-col rounded-3xl bg-[#FFFDF5] p-6 sm:p-7 border border-[#173F20]/10 shadow-[0_12px_30px_-15px_rgba(23,63,32,0.08)]"
            >
              {/* Visual Langkah 2: Kalender, buku, dokumen, notifikasi */}
              <div className="mb-6 flex h-48 items-center justify-center rounded-2xl bg-[#F5E99A]/35 p-4">
                <div className="grid grid-cols-2 gap-3 w-full max-w-[230px]">
                  <div className="rounded-xl bg-[#FFFDF5] p-3 border border-[#173F20]/10 shadow-sm flex flex-col items-start gap-1.5">
                    <Calendar className="h-5 w-5 text-[#477A35]" aria-hidden="true" />
                    <span className="text-[11px] font-bold text-[#173F20]">Silabus</span>
                  </div>
                  <div className="rounded-xl bg-[#FFFDF5] p-3 border border-[#173F20]/10 shadow-sm flex flex-col items-start gap-1.5">
                    <BookOpen className="h-5 w-5 text-[#173F20]" aria-hidden="true" />
                    <span className="text-[11px] font-bold text-[#173F20]">Materi</span>
                  </div>
                  <div className="rounded-xl bg-[#FFFDF5] p-3 border border-[#173F20]/10 shadow-sm flex flex-col items-start gap-1.5">
                    <FileText className="h-5 w-5 text-[#477A35]" aria-hidden="true" />
                    <span className="text-[11px] font-bold text-[#173F20]">Catatan</span>
                  </div>
                  <div className="rounded-xl bg-[#173F20] p-3 text-[#FFFDF5] shadow-sm flex flex-col items-start gap-1.5">
                    <Bell className="h-5 w-5 text-[#F5E99A]" aria-hidden="true" />
                    <span className="text-[11px] font-bold">Notifikasi</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#173F20] font-display text-sm font-extrabold text-[#F5E99A] tabular-nums">
                  02
                </span>
                <h3 className="font-display text-xl font-bold text-[#173F20]">
                  Temukan Informasi dan Materi
                </h3>
              </div>
              <p className="mt-3 text-base leading-relaxed text-[#263326]/80">
                Akses status kelas, jadwal kuliah, kalender silabus, materi pembelajaran, serta berbagai informasi akademik dalam satu tempat.
              </p>
            </motion.article>

            {/* LANGKAH 03 */}
            <motion.article
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.4, delay: 0.16 }}
              className="flex flex-col rounded-3xl bg-[#FFFDF5] p-6 sm:p-7 border border-[#173F20]/10 shadow-[0_12px_30px_-15px_rgba(23,63,32,0.08)]"
            >
              {/* Visual Langkah 3: Ilustrasi mahasiswa berdiskusi */}
              <div className="mb-6 h-48 overflow-hidden rounded-2xl bg-[#EEF3E5]">
                {!imgError ? (
                  <img
                    src={COLLAB_IMAGE_SRC}
                    alt="Ilustrasi mahasiswa berdiskusi dan menyusun rencana kerja kelompok"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-[#A8B98A]/30 text-[#173F20]">
                    <Users className="h-10 w-10 text-[#477A35] mb-2" aria-hidden="true" />
                    <span className="text-xs font-bold">Kolaborasi & Bimbingan</span>
                  </div>
                )}
              </div>

              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#173F20] font-display text-sm font-extrabold text-[#F5E99A] tabular-nums">
                  03
                </span>
                <h3 className="font-display text-xl font-bold text-[#173F20]">
                  Berkolaborasi dan Selesaikan Tugas
                </h3>
              </div>
              <p className="mt-3 text-base leading-relaxed text-[#263326]/80">
                Temukan teman belajar, bentuk kelompok tugas, atur pembagian peran, dan lakukan bimbingan dengan dosen melalui fitur yang tersedia.
              </p>
            </motion.article>
          </div>
        </div>
      </div>
    </section>
  );
}
