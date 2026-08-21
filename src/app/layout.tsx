import { DM_Sans, Syne } from "next/font/google";
import "./globals.css";
import { defaultMetadata } from "@/lib/seo";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScrollToTop } from "@/components/layout/ScrollToTop";
import { OrganizationJsonLd } from "@/components/seo/JsonLd";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

export const metadata = defaultMetadata;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${dmSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <OrganizationJsonLd />
        <AnnouncementBar />
        <Navbar />
        <main className="flex flex-1 flex-col">{children}</main>
        <Footer />
        <ScrollToTop />
      </body>
    </html>
  );
}
