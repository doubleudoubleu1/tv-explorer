"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// Client-Component: usePathname() ist ein Hook (kennt den aktuellen
// URL-Pfad), deshalb muss hier "use client" stehen. Der aktive Link
// bekommt die Klasse "active" und wird hervorgehoben.
export default function NavLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const active = pathname === href || pathname.startsWith(href + "/");
  return (
    <Link
      href={href}
      className={active ? "active font-bold underline" : "hover:underline"}
    >
      {children}
    </Link>
  );
}