import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "David Damasus | Filmmaker & Cinematographer in Lagos, Nigeria",
  description:
    "David Damasus is a Lagos-based filmmaker, video editor, and cinematographer directing brand films and commercial video that make audiences stop scrolling and pay attention.",
  keywords: [
    "videographer Lagos",
    "cinematographer Nigeria",
    "video editor Lagos",
    "filmmaker Nigeria",
    "brand film production",
    "commercial video Lagos",
    "creative director Lagos",
    "David Damasus",
    "Dfrostkyng",
  ],
  openGraph: {
    title: "David Damasus, Filmmaker & Cinematographer, Lagos",
    description:
      "Directing brand films, commercials, and cinematic video for brands and creators across Nigeria and beyond.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "David Damasus, Filmmaker & Cinematographer, Lagos",
    description:
      "Directing brand films, commercials, and cinematic video for brands and creators across Nigeria and beyond.",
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
