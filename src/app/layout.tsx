import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "For Kaho ♡",
  robots: { index: false, follow: false },
  description: "A little surprise for Kaho, with love.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
