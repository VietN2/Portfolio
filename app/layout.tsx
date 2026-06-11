import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import { site } from "@/lib/data";
import Cursor from "@/components/Cursor";
import SpotlightGrid from "@/components/SpotlightGrid";
import "./globals.css";

const grotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-grotesk",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
});

export const metadata: Metadata = {
  title: `${site.name} — Computer Engineering & Software`,
  description:
    "Computer engineering student in Toronto building systems from the ground up — a 4-bit CPU in Verilog, full-stack AI tools, and embedded projects.",
};

// Runs before paint so the saved theme never flashes.
const themeInit = `(function(){try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark"){document.documentElement.setAttribute("data-theme",t)}else{document.documentElement.setAttribute("data-theme","dark")}}catch(e){}})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <body className={`${grotesk.variable} ${jetbrains.variable}`}>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
        <SpotlightGrid />
        <Cursor />
        <div className="relative z-10">{children}</div>
      </body>
    </html>
  );
}
