import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Best List",
  description: "The best ever todo list application in the world",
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
