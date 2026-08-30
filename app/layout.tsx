import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Divya Sri | Software Engineer",
  description: "Divya Sri - Software Engineer Portfolio",

  openGraph: {
    title: "Divya Sri | Software Engineer",
    description: "Divya Sri - Software Engineer Portfolio",
    url: "https://dreva-technologies.vercel.app",
    siteName: "Dreva Technologies",
    images: [
      {
        url: "/images/dreva-logo.png",
        width: 1200,
        height: 630,
        alt: "Dreva Technologies",
      },
    ],
    locale: "en_MY",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Divya Sri | Software Engineer",
    description: "Divya Sri - Software Engineer Portfolio",
    images: ["/images/dreva-logo.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}