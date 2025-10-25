import "./globals.css";
import { Inter } from "next/font/google";
import { cn } from "@/lib/utils";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Anti PMO tracker",
  description: "Hitung streak-mu dan jadilah versi terbaik dirimu",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="{cn(inter.classname, bg-zinc-950 text-zinc-100 min-h-screen flex flex-col)}">
        <main className="flex-1 w-full  max-w-4xl mx-auto px-4 py-8">
          {children}
        </main>
      </body>
    </html>
  );
}
