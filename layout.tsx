import type { Metadata } from "next";
import Script from "next/script";

export const metadata: Metadata = {
  title: "News Nepal — सत्य · निष्पक्ष · तत्काल",
  description: "Nepal's most trusted bilingual digital news platform.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ne">
      <head>
        {/* Cloudinary Upload Widget */}
        <Script
          src="https://upload-widget.cloudinary.com/global/all.js"
          strategy="lazyOnload"
        />
      </head>
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  );
}
