import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Brett Peterson",
  description: "Builder & creative technologist. I design and ship products, tools, and games — increasingly with AI doing the heavy lifting.",
  metadataBase: new URL("https://brett-peterson.com"),
  openGraph: {
    title: "Brett Peterson",
    description: "Builder & creative technologist. Building Outworked — a desktop app that turns Claude into a team of AI employees.",
    url: "https://brett-peterson.com",
    siteName: "Brett Peterson",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Brett Peterson",
    description: "Builder & creative technologist.",
  },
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
