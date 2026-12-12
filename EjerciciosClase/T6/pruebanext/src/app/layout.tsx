import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Base Estelar · Next.js",
  description: "Práctica de enrutamiento y layouts anidados en Next.js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="min-h-screen bg-slate-50 text-slate-900">
        <header className="border-b border-slate-200 bg-white">
          <nav
            aria-label="Navegación principal"
            className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4"
          >
            <span className="font-bold tracking-tight text-indigo-600">
              Mi Base
            </span>

            <div className="flex gap-6 text-sm font-medium text-slate-700">
              <Link href="/" className="transition hover:text-indigo-600">
                Inicio
              </Link>
              <Link href="/mision" className="transition hover:text-indigo-600">
                Misión
              </Link>
              <Link href="/bitacora" className="transition hover:text-indigo-600">
                Bitácora
              </Link>
            </div>
          </nav>
        </header>

        <main className="mx-auto max-w-5xl px-6 py-8">{children}</main>
      </body>
    </html>
  );
}