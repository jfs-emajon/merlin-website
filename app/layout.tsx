import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: "Merlin - AI-Powered Business Intelligence",
  description: "Transforming data into strategic insights with advanced AI technology",
  keywords: "AI, Business Intelligence, Data Analytics, Machine Learning, Strategic Insights",
  openGraph: {
    title: "Merlin - AI-Powered Business Intelligence",
    description: "Transforming data into strategic insights",
    type: "website",
    locale: "en_US",
    siteName: "Merlin",
  },
  twitter: {
    card: "summary_large_image",
    title: "Merlin - AI-Powered Business Intelligence",
    description: "Transforming data into strategic insights",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased min-h-screen bg-merlin-darker">
        {children}
      </body>
    </html>
  );
}