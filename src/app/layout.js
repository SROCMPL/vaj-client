import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "VAJ Online Services | Next-Gen IT Consulting & Software Development",
  description: "VAJ Online Services is a premier IT consulting and custom software development agency engineering serverless web architectures, programmatic SEO campaigns, and custom API pipelines.",
  keywords: "VAJ Online Services, IT Consulting, Software Development, App Development, Next.js, API Integration, Programmatic SEO, Cloud Systems",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
