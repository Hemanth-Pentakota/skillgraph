import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SkillGraph",
  description: "Explore developers, skills, projects and technologies.",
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