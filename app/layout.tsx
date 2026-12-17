import type { Metadata } from "next";
import { Inter } from "next/font/google";
import PointerEffects from "@/components/PointerEffects";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Pranav Rao | Hardware Engineer",
  description:
    "Hardware engineer working on RTL design, SoC architecture, and FPGAs. UC Irvine Computer Engineering student building RISC-V cores, hardware accelerators, and FPGA designs.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="motion-safe:scroll-smooth">
      <body className={`${inter.className} bg-zinc-950 text-zinc-300 antialiased`}>
        <PointerEffects />
        {children}
      </body>
    </html>
  );
}
