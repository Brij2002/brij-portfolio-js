import { Syne, DM_Sans } from "next/font/google";
import "@/styles/globals.css";

const syne = Syne({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-syne",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata = {
  title: "Brij — Frontend Developer",
  description:
    "Portfolio of Brij, a Frontend Developer specialising in React, Next.js, and Tailwind CSS with 2.5+ years of experience.",
  keywords: ["Frontend Developer", "React", "Next.js", "Portfolio"],
  authors: [{ name: "Brij" }],
  openGraph: {
    title: "Brij — Frontend Developer",
    description: "Building fast, beautiful, accessible web experiences.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${syne.variable} ${dmSans.variable} font-dm antialiased`}>
        {children}
      </body>
    </html>
  );
}
