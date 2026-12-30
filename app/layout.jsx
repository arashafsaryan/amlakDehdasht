import { Vazirmatn } from "next/font/google";
import "./globals.css";
import IconSprite from "@/components/ui/IconSprite";
import AppProvider from "@/components/providers/AppProvider";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import BottomNav from "@/components/layout/BottomNav";
import FloatingActions from "@/components/layout/FloatingActions";
import { SITE } from "@/lib/data";

// Variable font: one file covers every weight, which is lighter and faster to load.
const vazirmatn = Vazirmatn({
  subsets: ["arabic", "latin"],
  variable: "--font-vazirmatn",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://amlakdehdasht.ir"),
  title: {
    default: "املاک دهدشت | خرید، فروش، رهن و اجاره ملک در دهدشت",
    template: "%s | املاک دهدشت",
  },
  description: SITE.description,
  keywords: [
    "املاک دهدشت",
    "خرید خانه در دهدشت",
    "فروش ملک دهدشت",
    "اجاره خانه دهدشت",
    "رهن کامل دهدشت",
    "مشاور املاک دهدشت",
    "کهگیلویه و بویراحمد",
  ],
  openGraph: {
    title: "املاک دهدشت | خانه رویایی خود را پیدا کنید",
    description: SITE.description,
    locale: "fa_IR",
    type: "website",
    siteName: SITE.name,
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#eef1ff",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fa" dir="rtl" className={vazirmatn.variable}>
      <body>
        <IconSprite />
        <AppProvider>
          <Header />
          {children}
          <Footer />
          <BottomNav />
          <FloatingActions />
        </AppProvider>
      </body>
    </html>
  );
}
