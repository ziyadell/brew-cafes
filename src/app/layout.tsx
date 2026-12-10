import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Clarity } from "@/components/Clarity";
import "@fontsource/ibm-plex-sans-arabic/300.css";
import "@fontsource/ibm-plex-sans-arabic/400.css";
import "@fontsource/ibm-plex-sans-arabic/500.css";
import "@fontsource/ibm-plex-sans-arabic/700.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "برو BREW · دليل القهوة المختصة",
  description: "دليل القهوة المختصة في السعودية: أعلى المقاهي تقييمًا في عشر مدن بترتيب موزون",
};

export const viewport: Viewport = { themeColor: "#F5F0E5" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <link rel="preload" href="/fonts/thmanyahsans-Bold.otf" as="font" type="font/otf" crossOrigin="" />
      </head>
      <body className="grain">
        {children}
        <Analytics />
        <Clarity />
      </body>
    </html>
  );
}
