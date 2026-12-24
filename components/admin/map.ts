/**
 * Everything in the admin panel, in one list (STANDARDS, part 22): the sections with their fixed names
 * and order, and each item with its address. The screens and the links are built from it.
 */
export const SECTIONS = [
  { id: "home", ar: "الرئيسية", en: "Home" },
  { id: "content", ar: "المحتوى", en: "Content" },
  { id: "system", ar: "النظام", en: "System" },
] as const

export type SectionId = (typeof SECTIONS)[number]["id"]

export const ITEMS = [
  { address: "admin/content/write", section: "content", ar: "كتابة نص جديد", en: "Write", about: "مقال أو خاطرة أو مقال تقني" },
  { address: "admin/content/notebook", section: "content", ar: "نصوص الدفتر", en: "Notebook entries", about: "تعديل وإخفاء وحذف" },
  { address: "admin/content/apps", section: "content", ar: "التطبيقات", en: "Apps", about: "ما يظهر منها في الموقع" },
  { address: "admin/content/projects", section: "content", ar: "المشاريع", en: "Projects", about: "ما يظهر منها في الموقع" },
  { address: "admin/content/front", section: "content", ar: "الصفحة الرئيسية للموقع", en: "Front page", about: "الأقسام وترتيب التطبيقات والأعداد" },
  { address: "admin/system/publishing", section: "system", ar: "النشر", en: "Publishing", about: "حالة آخر نشر للموقع" },
  { address: "admin/system/key", section: "system", ar: "المفتاح", en: "Key", about: "نسخه أو إغلاق اللوحة" },
] as const

export type Address = (typeof ITEMS)[number]["address"]

/** The part after "#" for an item or a section, and back. */
export const hashOf = (address: string) => `#${address.replace(/^admin\//, "")}`
export function placeOf(hash: string): { section: SectionId; item: (typeof ITEMS)[number] | null } {
  const path = hash.replace(/^#/, "")
  const item = ITEMS.find((i) => i.address === `admin/${path}`) ?? null
  return { section: item?.section ?? SECTIONS.find((s) => s.id === path)?.id ?? "home", item }
}
