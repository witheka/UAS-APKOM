export interface AppLaunchConfig {
  /**
   * URL aplikasi Ruang Rawamangun.
   * Isi dengan tautan aplikasi Web/PWA aktif (contoh: "https://app.ruangrawamangun.id").
   * Jika masih kosong, tombol "Coba Aplikasi" akan membuka modal panduan akses & pratinjau interaktif
   * agar pengunjung tidak diarahkan ke halaman 404.
   */
  appUrl: string;
  contactEmail: string;
}

export const APP_CONFIG: AppLaunchConfig = {
  appUrl: "",
  contactEmail: "halo@ruangrawamangun.id",
};

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: "beranda", label: "Beranda", href: "#beranda" },
  { id: "tentang", label: "Tentang", href: "#tentang" },
  { id: "fitur", label: "Fitur", href: "#fitur" },
  { id: "cara-kerja", label: "Cara Kerja", href: "#cara-kerja" },
  { id: "preview", label: "Preview Aplikasi", href: "#preview" },
];
