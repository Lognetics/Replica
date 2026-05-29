import type { Metadata } from "next";
import "./globals.css";
import { ToastHost } from "@/components/Toast";

export const metadata: Metadata = {
  title: "Replica — AI Fashion, Your Body, Your Style",
  description:
    "Replica is an AI-powered fashion ecosystem: virtual try-on, AI styling, a digital closet, social fashion discovery and shopping.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Sora:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body antialiased">
        {children}
        <ToastHost />
      </body>
    </html>
  );
}
