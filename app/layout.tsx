import { Suspense } from "react";
import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import FloatingSocial from "@/app/components/FloatingSocial";
import "./globals.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-[#EBE6DC] text-[#2B3E4A]">
        <Suspense
          fallback={
            <header className="sticky top-0 z-50 w-full h-20 bg-[#417D7A]" />
          }
        >
          <Header />
        </Suspense>

        <main className="flex-1">{children}</main>

        <Footer />

        {/* Global floating social icons — every page */}
        <FloatingSocial />
      </body>
    </html>
  );
}