import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Public_Sans } from "next/font/google";



export const metadata: Metadata = {
  title: 'Maccheroni Republic | Authentic Italian Pasta & Dining',
  description: 'Experience genuine Italian pasta crafted with tradition at Maccheroni Republic. Reserve your table or order our artisanal products online for a true taste of Italy.',
  keywords: ["Italian pasta, authentic Italian, fine dining, artisanal pasta, Italian restaurant, online food order, gourmet pasta, reservations"],
  openGraph: {
    "title": "Maccheroni Republic | Authentic Italian Pasta & Dining",
    "description": "Experience genuine Italian pasta crafted with tradition at Maccheroni Republic. Reserve your table or order our artisanal products online for a true taste of Italy.",
    "url": "https://www.maccheronirepublic.com",
    "siteName": "Maccheroni Republic",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/spaghetti-bolognese-tomato-sesame-parmesan-pepper-top-view_141793-3193.jpg",
        "alt": "Authentic Italian pasta dish"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Maccheroni Republic | Authentic Italian Pasta & Dining",
    "description": "Experience genuine Italian pasta crafted with tradition at Maccheroni Republic. Reserve your table or order our artisanal products online for a true taste of Italy.",
    "images": [
      "http://img.b2bpic.net/free-photo/spaghetti-bolognese-tomato-sesame-parmesan-pepper-top-view_141793-3193.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const publicSans = Public_Sans({
  variable: "--font-public-sans",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${publicSans.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
