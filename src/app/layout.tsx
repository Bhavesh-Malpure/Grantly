import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Grantly — Rethinking the Scholarship Experience",
  description:
    "Transforming the higher education financial assistance journey with algorithmic match transparency, actionable sprint tracking, and copilot essay readiness.",
  keywords: [
    "scholarships",
    "financial aid",
    "college grants",
    "essay copilot",
    "higher education",
    "grant tracking",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#FAF8F5] text-charcoal font-sans antialiased">
        {/* Subtle warm ambient glow accents */}
        <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 h-[450px] w-[850px] rounded-full bg-gradient-to-b from-[#FCECE9] via-[#FAF3D8]/30 to-transparent blur-3xl opacity-60" />
          <div className="absolute top-[40%] -left-40 h-[400px] w-[500px] rounded-full bg-[#E7F5ED]/40 blur-3xl opacity-50" />
          <div className="absolute bottom-10 right-0 h-[450px] w-[500px] rounded-full bg-[#FCECE9]/50 blur-3xl opacity-50" />
        </div>
        {children}
      </body>
    </html>
  );
}
