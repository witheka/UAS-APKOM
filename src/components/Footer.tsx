import React from 'react';
import { Mail } from 'lucide-react';
import { APP_CONFIG, DEVELOPER_TEAM, NAV_ITEMS } from '../config/appConfig';
import { LeafBrandMark } from './Navbar';

export function Footer() {
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (id === 'beranda') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#FBF7E9] border-t border-[#173F20]/10 py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-start">
          {/* Brand & Description */}
          <div className="md:col-span-5 space-y-4">
            <a
              href="#beranda"
              onClick={(e) => handleNavClick(e, '#beranda')}
              className="inline-flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#477A35] rounded-lg"
            >
              <LeafBrandMark className="h-10 w-10" />
              <span className="font-display text-lg font-extrabold text-[#173F20]">
                Ruang Rawamangun
              </span>
            </a>
            <p className="font-display text-base font-bold text-[#477A35]">
              Satu Ruang untuk Setiap Kelas
            </p>
            <p className="max-w-md text-sm leading-relaxed text-[#263326]/80">
              Platform akademik untuk membantu mahasiswa, PJ mata kuliah, dan dosen terhubung dalam satu ruang pembelajaran yang lebih terorganisir.
            </p>
          </div>

          {/* Navigation Mirror */}
          <div className="md:col-span-3">
            <nav aria-label="Navigasi footer" className="space-y-3">
              <p className="font-display text-sm font-bold text-[#173F20]">Navigasi</p>
              <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 md:grid-cols-1">
                {NAV_ITEMS.map((item) => (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.href)}
                      className="text-sm font-medium text-[#263326]/80 hover:text-[#173F20] transition-colors whitespace-nowrap"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Tim Pengembang & Contact */}
          <div className="md:col-span-4 space-y-5">
            <div className="space-y-2.5">
              <p className="font-display text-sm font-bold text-[#173F20]">Tim Pengembang (Tim 3)</p>
              <ul className="grid grid-cols-1 gap-y-1.5 sm:grid-cols-2 sm:gap-x-4 text-sm text-[#263326]/80">
                {DEVELOPER_TEAM.map((member) => (
                  <li key={member}>{member}</li>
                ))}
              </ul>
            </div>

            <div className="space-y-1.5">
              <p className="font-display text-sm font-bold text-[#173F20]">Contact</p>
              <a
                href={`mailto:${APP_CONFIG.contactEmail}`}
                className="inline-flex items-center gap-2 text-sm font-medium text-[#477A35] hover:text-[#173F20] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#477A35] rounded"
              >
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{APP_CONFIG.contactEmail}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-[#173F20]/10 pt-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-xs text-[#263326]/70">
          <p>© 2026 Ruang Rawamangun. All Rights Reserved.</p>
          <p>Dirancang untuk Mahasiswa, PJ Mata Kuliah, dan Dosen.</p>
        </div>
      </div>
    </footer>
  );
}
