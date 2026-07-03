import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "David Damasus — Filmmaker | Creative Director | Cinematographer",
  description:
    "David Damasus (Dfrostkyng) is a multi-disciplinary filmmaker, video editor, creative director, and cinematographer crafting cinematic visuals and brand stories that move audiences.",
  keywords: [
    "filmmaker",
    "video editor",
    "creative director",
    "cinematographer",
    "David Damasus",
    "Dfrostkyng",
    "film production",
    "commercial campaigns",
    "post-production",
  ],
  openGraph: {
    title: "David Damasus — Filmmaker | Creative Director",
    description:
      "Crafting cinematic visuals, brand stories, and motion-led experiences for audiences that do not scroll past ordinary.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased scroll-smooth">
      <body className="min-h-full flex flex-col noise-bg">{children}</body>
    </html>
  );
}
