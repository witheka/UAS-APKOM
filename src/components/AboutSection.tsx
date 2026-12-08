import { useState } from 'react';
import { FolderCheck, Layers3, Users2 } from 'lucide-react';
import { motion } from 'motion/react';

const ABOUT_IMAGE_SRC = '/src/assets/images/about_academic_space_1796739232883.jpg';

const VALUES = [
  {
    index: '01',
    title: 'Terintegrasi',
    description: 'Semua kebutuhan akademik berada dalam satu platform.',
    icon: Layers3,
  },
  {
    index: '02',
    title: 'Kolaboratif',
    description: 'Memudahkan mahasiswa berbagi pengetahuan dan bekerja sama.',
    icon: Users2,
  },
  {
    index: '03',
    title: 'Terorganisir',
    description: 'Membantu pengelolaan jadwal, materi, tugas, dan aktivitas kelas.',
    icon: FolderCheck,
  },
];

export function AboutSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="tentang" className="bg-[#FBF7E9] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Ilustrasi Aplikasi */}
          <motion.div
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative rounded-[2rem] bg-[#A8B98A]/25 p-3 sm:p-4 border border-[#173F20]/10">
              {!imgError ? (
                <img
                  src={ABOUT_IMAGE_SRC}
                  alt="Ilustrasi mahasiswa dan rekan belajar berkolaborasi menggunakan Ruang Rawamangun di ruang belajar kampus"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="aspect-[4/3] w-full rounded-[1.5rem] object-cover"
                />
              ) : (
                <div className="aspect-[4/3] w-full rounded-[1.5rem] bg-[#173F20] flex flex-col items-center justify-center p-8 text-center text-[#FBF7E9]">
                  <Layers3 className="h-12 w-12 text-[#F5E99A] mb-3" aria-hidden="true" />
                  <p className="font-display text-lg font-bold">Ekosistem Ruang Rawamangun</p>
                  <p className="text-sm text-[#FBF7E9]/80 mt-1">
                    Terintegrasi untuk Mahasiswa, PJ Mata Kuliah, dan Dosen
                  </p>
                </div>
              )}
            </div>
          </motion.div>

          {/* Teks Penjelasan & Nilai Utama */}
          <motion.div
            initial={{ opacity: 0, x: 18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="space-y-4">
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#173F20] text-balance">
                Kenalan dengan Ruang Rawamangun
              </h2>
              <p className="text-base sm:text-lg leading-relaxed text-[#263326]/85">
                Ruang Rawamangun merupakan platform akademik terintegrasi yang membantu mahasiswa, PJ mata kuliah, dan dosen mengelola informasi kelas, berbagi materi belajar, serta membangun kolaborasi akademik dengan lebih mudah.
              </p>
            </div>

            <div className="divide-y divide-[#173F20]/10 border-t border-[#173F20]/10">
              {VALUES.map((val) => {
                const Icon = val.icon;
                return (
                  <div key={val.index} className="flex items-start gap-4 py-5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFFDF5] border border-[#173F20]/10 text-[#477A35]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-display text-lg font-bold text-[#173F20] tabular-nums">
                        {val.index}. {val.title}
                      </h3>
                      <p className="text-sm sm:text-base leading-relaxed text-[#263326]/80">
                        {val.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
