/**
 * ─────────────────────────────────────────────────────────────
 * Project:  BestieVerse
 *
 * Designed & Developed by
 *   Hussain Shaikh
 *
 * GitHub:    https://github.com/ShaikhCode
 * LinkedIn:  https://www.linkedin.com/in/mohd-hussain-shaikh-6610bb318
 * Instagram: https://instagram.com/hussain.shaikh.17
 *
 * Thanks for taking the time to read through the source — hope
 * it's a fun peek behind the curtain. Keep building awesome things 🚀
 * ─────────────────────────────────────────────────────────────
 */



import type { Metadata } from "next";
import { Poppins, Nunito } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-nunito",
  display: "swap",
});

export const metadata: Metadata = {
  title: "BestieVerse 🤍",
  description: "A little corner of the internet dedicated to my best friend.",
  icons: {
    icon: "/images/image.png",
    shortcut: "/images/image.png",
    apple: "/images/image.png",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${poppins.variable} ${nunito.variable} font-body bestie-bg min-h-screen`}>
        {children}
      </body>
    </html>
  );
}
