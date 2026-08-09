import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dubai Real Estate Indexes | Dubai Land Department (DLD)",
  description:
    "Interactive, modern web application dashboard for analyzing audited Dubai Real Estate Indexes, DGEP 2026 Strategy, and market trends.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cairo:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#FFFFFF] text-[#2D312F] antialiased selection:bg-[#B8E0BE] selection:text-[#287A43]" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
