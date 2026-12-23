export const sections = ["profil", "program-studi", "pendaftaran", "berita", "pengumuman", "kegiatan"] as const;
export type Section = (typeof sections)[number];

export const navigation = [
  { path: "", key: "home" },
  { path: "profil", key: "profile" },
  { path: "program-studi", key: "programs" },
  { path: "berita", key: "newsLabel" },
  { path: "pengumuman", key: "announcementsLabel" },
  { path: "kegiatan", key: "activitiesLabel" },
  { path: "pendaftaran", key: "admissions" },
] as const;

