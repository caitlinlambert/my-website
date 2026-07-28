import type { Metadata } from "next";
import { IM_Fell_English, Libertinus_Serif_Display } from "next/font/google";
import "./globals.css";

const IMFellEnglish = IM_Fell_English({
  variable: "--font-im-fell-english",
  subsets: ["latin"],
  weight: "400"
});

const libertinusSerifDisplay = Libertinus_Serif_Display({
  variable: "--font-libertinus-serif-display",
  subsets: ["latin"],
  weight: "400"
});

export const metadata: Metadata = {
  title: "Caitlin Lambert",
  description: "Caitlin Lambert's personal website",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${IMFellEnglish.variable} ${libertinusSerifDisplay.variable} h-full`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
