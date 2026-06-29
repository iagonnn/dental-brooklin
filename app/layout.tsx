import type { Metadata } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import "./globals.css";
import Header from "@/components/header";
import Footer from "@/components/footer";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Dental Brooklin | Odontologia de excelência no Brooklin, SP",
  description:
    "Clínica odontológica no coração do Brooklin há mais de 13 anos. Implantes, Invisalign, clareamento e estética dental com especialistas.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${bricolage.variable} h-full`}>
      <body
        className="min-h-full flex flex-col bg-cream text-ink"
        style={{ fontFamily: "var(--font-bricolage), sans-serif" }}
      >
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
