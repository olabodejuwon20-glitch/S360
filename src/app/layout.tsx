import type { CSSProperties, ReactNode } from "react";
import type { Metadata } from "next";
import "@fontsource-variable/inter/latin.css";
import "@fontsource-variable/plus-jakarta-sans/latin.css";
import "./globals.css";
import { brand } from "@/brand/config";

export const metadata: Metadata = { title: brand.name, robots: { index: false, follow: false } };

const brandStyles = Object.fromEntries([
  ...Object.entries(brand.colors).map(([name, value]) => ["--brand-" + name, value]),
  ["--brand-heading", brand.fonts.heading], ["--brand-body", brand.fonts.body],
]) as CSSProperties;

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en" style={brandStyles}><body>{children}</body></html>;
}
