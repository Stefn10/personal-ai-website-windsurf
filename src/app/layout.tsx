import type { Metadata } from "next";
import "./globals.css";
import { dmSans, displayFont } from "./fonts";
import { Toaster } from "@/components/ui/sonner";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

export const metadata: Metadata = {
  title: "Stefan Nestorovic - Digital Solutions & Automation",
  description: "Custom websites, AI chatbots, and automation workflows that help your business grow 24/7.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${dmSans.variable} ${displayFont.variable}`}>
      <body className="font-sans antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
        <Toaster />
      </body>
    </html>
  );
}
