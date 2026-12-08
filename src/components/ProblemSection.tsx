import { BookOpen, Calendar, ClipboardList } from 'lucide-react';
import { motion } from 'motion/react';

const PROBLEMS = [
  {
    id: 'jadwal',
    title: 'Informasi Kelas yang Tersebar',
    description:
      'Informasi jadwal kuliah, perpindahan ruang, dan tugas sering tenggelam di grup chat kelas sehingga mahasiswa berisiko melewatkan informasi penting.',
    icon: Calendar,
  },
  {
    id: 'materi',
    title: 'Materi Belajar Tidak Terpusat',
    description:
      'Catatan kuliah, silabus, dan materi belajar tersebar di berbagai tautan tanpa arsip yang terstruktur sehingga sulit ditemukan kembali saat dibutuhkan.',
    icon: BookOpen,
  },
  {
    id: 'administrasi',
    title: 'Administrasi Kelas yang Merepotkan',
    description:
      'Penanggung Jawab (PJ) mata kuliah kesulitan merekap kehadiran, daftar kelompok, dan status pengumpulan tugas secara manual.',
    icon: ClipboardList,
  },
];

export function ProblemSection() {
  return (
    <section className="bg-[#FFFDF5] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center space-y-4">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#173F20] text-balance">
            Kuliah Seharusnya Lebih Terorganisir, Bukan Lebih Rumit.
          </h2>
          <p className="text-base sm:text-lg leading-relaxed text-[#263326]/80">
            Berbagai aktivitas perkuliahan sering kali tersebar di banyak tempat sehingga menyulitkan mahasiswa dalam mengelola informasi akademik.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
          {PROBLEMS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.4, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="group rounded-3xl border border-[#173F20]/10 bg-[#FBF7E9]/75 p-7 sm:p-8 shadow-[0_10px_30px_-15px_rgba(23,63,32,0.08)] transition-transform duration-200 hover:-translate-y-1.5"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#477A35]/12 text-[#477A35] transition-colors duration-200 group-hover:bg-[#477A35] group-hover:text-[#FFFDF5]">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="mt-6 font-display text-xl font-bold text-[#173F20]">
                  {item.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-[#263326]/80">
                  {item.description}
                </p>
              </motion.article>
            );
          })}
        </div>

        <p className="mt-12 text-center font-display text-lg sm:text-xl font-bold text-[#477A35]">
          Saatnya menyatukan semuanya dalam satu ruang yang lebih praktis.
        </p>
      </div>
    </section>
  );
}
