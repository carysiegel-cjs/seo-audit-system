import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "8-Part Local SEO Audit System — Powered by Claude",
  description:
    "A complete 8-prompt system that audits your entire Google presence, finds every gap your competitors are exploiting, and hands you a ranked execution plan.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
