import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { SmoothScroll } from "@/components/smooth-scroll";

const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Utkarsh Chaudhary - AI Engineer & Applied Scientist",
  description: "Portfolio of Utkarsh Chaudhary, AI Engineer, Applied Scientist, and Builder of Intelligent Systems.",
  openGraph: {
    title: "Utkarsh Chaudhary - AI Engineer",
    description: "Portfolio of Utkarsh Chaudhary, AI Engineer, Applied Scientist.",
    url: "https://utkarshchaudhary.dev",
    siteName: "Utkarsh Chaudhary",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Utkarsh Chaudhary - AI Engineer",
    description: "Portfolio of Utkarsh Chaudhary",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <SmoothScroll>
            {children}
          </SmoothScroll>
        </ThemeProvider>
      </body>
    </html>
  );
}
