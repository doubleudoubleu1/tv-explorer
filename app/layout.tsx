import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import NavLink from "./NavLink";
import RandomButton from "./RandomButton";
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
          {/* Navbar: interne Links immer als <Link> (clientseitige Navigation,
              kein Full-Reload); NavLinkhighlight via usePathname(),
              RandomButton navigiert programmatisch per router.push(). */}
          <nav className="flex items-center gap-3 text-sm font-normal">
            <NavLink href="/">Home</NavLink>
            <NavLink href="/shows">Shows</NavLink>
            <RandomButton />
          </nav>
        </header>
        {children}
      </body>
    </html>
  );
}
