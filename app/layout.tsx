import type { Metadata } from "next";
import { Archivo, Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { AuthProvider } from "@/components/auth-provider";
import { BackgroundVideo } from "@/components/background-video";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "THE KOLLECTIVE — NYC Music & Culture",
  description:
    "A global community of creative artists blogging about fashion, music, and culture from New York City.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${archivo.variable} ${inter.variable}`}>
      <body>
        {/* DJ Heartstring, Boiler Room: Melbourne (2024), from its most-replayed stretch at 43:12 */}
        <BackgroundVideo id="bRH1iHOs6ew" start={2592} poster="/images/scenes/dancefloor-crowd.jpg" />
        <AuthProvider>
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </AuthProvider>
      </body>
    </html>
  );
}
