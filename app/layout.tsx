import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Gurkha Pulse - Under Maintenance",
  description: "We are currently upgrading our systems to serve you better. Gurkha Pulse will be back online shortly.",
  keywords: ["Gurkha Pulse", "Maintenance", "Upgrading", "Nepal", "Gurkha"],
  authors: [{ name: "Gurkha Pulse Team" }],
  viewport: "width=device-width, initial-scale=1",
  themeColor: "#111827", // Matches the dark gray background
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
