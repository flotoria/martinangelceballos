import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Martin Angel Ceballos | Software Engineer & Part-Time Weeb",
  description:
    "Portfolio of Martin Angel Ceballos — Software Engineer, hackathon winner, AI builder, and certified anime enthusiast. SJSU Class of 2026.",
  icons: {
    icon: "/martin.jpeg",
    apple: "/martin.jpeg",
  },
  openGraph: {
    title: "Martin Angel Ceballos | Software Engineer",
    description: "Software Engineer. Hackathon Winner. Anime Connoisseur.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${playfair.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
