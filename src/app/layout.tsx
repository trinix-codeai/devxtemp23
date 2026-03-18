import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "NexFlow | Transform the Way Your Team Works",
  description: "A powerful, seamless solution that helps teams collaborate better, eliminate bottlenecks, and launch projects faster.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${outfit.variable} antialiased bg-slate-50 text-slate-800 selection:bg-primary-500 selection:text-white`}
      >
        {children}
      </body>
    </html>
  );
}
