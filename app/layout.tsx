import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "My TV Explorer",
  description: "Serien-Explorer mit Next.js und der TVMaze-API",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <header className="flex items-center gap-4 border-b p-4 font-semibold">
          <span>📺 My TV Explorer</span>
          {/* Test: <a> macht Full-Page-Reload, <Link> navigiert clientseitig */}
          <nav className="flex items-center gap-3 text-sm font-normal">
            <Link href="/">Home</Link>
            {" · "}
            <a href="/shows">Shows (a — testweise)</a>
          </nav>
        </header>
        {children}
      </body>
    </html>
  );
}