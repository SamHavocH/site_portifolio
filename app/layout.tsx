import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const serifa = localFont({ src: "./fonts/fraunces-var.woff2", variable: "--font-fraunces", weight: "300 900", display: "swap" });
const grotesk = localFont({ src: "./fonts/space-grotesk-var.woff2", variable: "--font-grotesk", weight: "300 700", display: "swap" });

const title = "Samuel Fersil | Engineer · Co-founder of Silfi-Tech";
const description =
  "I build the product, the infrastructure and the machine that sells it. Data engineer turned product builder: ten B2B products live in 2026, own infrastructure, AI-run operations.";

export const metadata: Metadata = {
  metadataBase: new URL("https://samuel-fersil.vercel.app"),
  title,
  description,
  openGraph: { title, description, images: ["https://github.com/SamHavocH.png"] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-US" className={`${serifa.variable} ${grotesk.variable}`}>
      <body>{children}</body>
    </html>
  );
}
