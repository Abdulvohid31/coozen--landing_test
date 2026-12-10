// The four primary sections (spec §3). Labels live under `nav.<key>`.
export const NAV_ITEMS = [
  { key: "home", href: "/" },
  { key: "services", href: "/services" },
  { key: "becomePerformer", href: "/become-a-performer" },
  { key: "about", href: "/about" },
] as const;

export type NavItem = {
  href: string;
  label: string;
};

export function telHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}
