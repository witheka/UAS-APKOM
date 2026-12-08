import React, { useEffect, useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../config/appConfig';

interface NavbarProps {
  onTryApp: () => void;
}

export function LeafBrandMark({ className = 'h-7 w-7' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="11" fill="#173F20" />
      <path
        d="M29 11C20 11 13 16 11.5 26.5C17.2 26.5 22.8 23.2 26.5 18C22 20.5 17.2 22.5 14 23.8C16 18 21 14.2 29 11Z"
        fill="#A8B98A"
      />
      <path
        d="M29 11C24 17.5 18.2 24.5 11.5 29"
        stroke="#F5E99A"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Navbar({ onTryApp }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('beranda');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);

      const offsets = NAV_ITEMS.map((item) => {
        const el = document.getElementById(item.id);
        if (!el) return { id: item.id, top: Infinity };
        return { id: item.id, top: Math.abs(el.getBoundingClientRect().top - 110) };
      });
      offsets.sort((a, b) => a.top - b.top);
      if (offsets[0]) {
        setActiveSection(offsets[0].id);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    const id = href.replace('#', '');
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (id === 'beranda') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#FBF7E9]/95 backdrop-blur-md border-b border-[#173F20]/10 shadow-[0_4px_20px_-8px_rgba(23,63,32,0.08)]'
          : 'bg-[#FBF7E9]/85 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Mark */}
        <a
          href="#beranda"
          onClick={(e) => handleNavClick(e, '#beranda')}
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#477A35] rounded-lg"
        >
          <LeafBrandMark className="h-8 w-8 shrink-0" />
          <span className="font-display text-lg font-extrabold tracking-tight text-[#173F20]">
            Ruang Rawamangun
          </span>
        </a>

        {/* Zone 2: Navigation Links */}
        <nav
          aria-label="Navigasi utama"
          className="hidden lg:flex items-center gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`relative py-1 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#477A35] rounded ${
                  isActive
                    ? 'text-[#173F20]'
                    : 'text-[#263326]/75 hover:text-[#173F20]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-[#477A35] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Primary Action + Mobile Hamburger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onTryApp}
            className="hidden sm:inline-flex items-center gap-2 rounded-xl bg-[#173F20] px-5 py-2.5 text-sm font-semibold text-[#FFFDF5] hover:bg-[#23582f] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#477A35] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FBF7E9]"
          >
            <span>Coba Aplikasi</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#173F20]/15 bg-[#FFFDF5] text-[#173F20] lg:hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#477A35]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#173F20]/10 bg-[#FFFDF5] px-4 py-4 lg:hidden">
          <nav aria-label="Navigasi seluler" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="flex min-h-[44px] items-center rounded-xl px-3.5 py-2 text-base font-semibold text-[#173F20] hover:bg-[#FBF7E9] transition-colors"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onTryApp();
              }}
              className="mt-2 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#173F20] px-5 py-3 text-sm font-semibold text-[#FFFDF5] hover:bg-[#23582f] transition-colors cursor-pointer"
            >
              <span>Coba Aplikasi</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
