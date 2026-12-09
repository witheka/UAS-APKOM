export interface AppLaunchConfig {
  appUrl: string;
  contactEmail: string;
}

export const APP_CONFIG: AppLaunchConfig = {
  appUrl: "https://ruangrawamangun-app.vercel.app/",
  contactEmail: "ruangrawamangun@gmail.com",
};

export const DEVELOPER_TEAM: string[] = [
  "Alifa Naila Syarifah",
  "Cut Syifa",
  "Cordelia Salsabila",
  "Eka Lestari",
  "Nazwa Nurita Putri",
  "Nur Faza Fitriyani Ilfana",
];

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
