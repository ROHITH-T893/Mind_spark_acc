import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MindSpark Spoken English | Speak English Confidently in Coimbatore",
  description:
    "Premium spoken English training in Coimbatore at Hopes College. Practical, personalized classes for beginners to advanced learners. Book your free demo class today.",
  keywords: [
    "spoken english coimbatore",
    "english classes coimbatore",
    "spoken english course",
    "MindSpark english",
    "english training hopes college",
  ],
  openGraph: {
    title: "MindSpark Spoken English | Speak Confidently",
    description:
      "Premium spoken English training in Coimbatore. Join small batches for 1-on-1 attention and real-world practice.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&family=Manrope:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body antialiased bg-surface-900 text-ink-primary overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
