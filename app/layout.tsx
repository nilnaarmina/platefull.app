import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Platefull - Taste, Share, and Inspire",
  description: "Food recipe sharing application",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
