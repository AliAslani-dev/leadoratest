import type { Metadata } from "next";
import Script from "next/script";
import { Vazirmatn } from "next/font/google";
import Nav from "@/src/components/Nav";
import "./globals.css";

const vazir = Vazirmatn({
  variable: "--font-vazir",
  subsets: ["arabic", "latin"],
});

export const metadata: Metadata = {
  title: { default: "نام شرکت", template: "%s | نام شرکت" },
  description: "وب‌سایت معرفی شرکت",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className={`${vazir.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Nav />

        <main className="mx-auto w-full max-w-4xl flex-1 px-5 py-12">
          {children}
        </main>

        <footer className="border-t border-line px-5 py-6 text-center text-sm">
          نام شرکت
        </footer>

        <script
          async
          src="http://localhost:4173/loader.js"
          data-site-id="site_9e1hkaf53y5x9lvz93"
          data-api-base="http://localhost:4000"
        ></script>
      </body>
    </html>
  );
}
