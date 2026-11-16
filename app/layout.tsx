import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CyberPath Academy",
  description: "Learn cybersecurity from the foundations up.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
