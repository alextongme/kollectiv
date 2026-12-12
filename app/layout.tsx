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

const title = "THE KOLLECTIVE — NYC Music & Culture";
const description =
  "A global community of creative artists blogging about fashion, music, and culture from New York City.";

// The share image is app/opengraph-image.jpg, which Next adds to og:image itself.
// No metadataBase: on Vercel, Next resolves it against the production address.
export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, siteName: "THE KOLLECTIVE", type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${archivo.variable} ${inter.variable}`}>
      <body>
        {/* DJ Heartstring, Boiler Room: Melbourne, 57:08–57:47 (cut to cut, so the loop point
            is a camera cut), zoomed 1.2x to crop off the broadcast logos */}
        <BackgroundVideo
          sources={[
            { src: "/video/background-av1.mp4", type: 'video/mp4; codecs="av01.0.08M.08"' },
            { src: "/video/background.mp4", type: 'video/mp4; codecs="avc1.640029"' },
          ]}
          poster="/video/background-poster.jpg"
        />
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
