
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Emmy Web Studio | Professional Web Development",
  description:
    "Emmy Web Studio builds modern websites, web applications, and digital solutions for businesses.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
