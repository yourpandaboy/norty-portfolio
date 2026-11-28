import { Analytics } from "@vercel/analytics/react"
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { cn } from "@/lib/utils";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

// Load Inter font for non-Apple devices
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Norutado Nakagawa Portfolio",
  description: "Interactive portfolio with an AI-powered interface that answers questions about me, my mobile and backend engineering work, and my experience",
  keywords: [
    "Norutado Nakagawa",
    "Portfolio",
    "Software Engineer",
    "Mobile Engineer",
    "Flutter",
    "Dart",
    "Laravel",
    "PHP",
    "MySQL",
    "Backend",
    "Tokyo",
    "AI",
    "Interactive"
  ],
  authors: [
    {
      name: "Norutado Nakagawa",
      url: "https://norutadonakagawa.dev",
    },
  ],
  creator: "Norutado Nakagawa",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://norutadonakagawa.dev",
    title: "Norutado Nakagawa Portfolio",
    description: "Interactive portfolio with an AI-powered interface that answers questions about me",
    siteName: "Norutado Nakagawa Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Norutado Nakagawa Portfolio",
    description: "Interactive portfolio with an AI-powered interface that answers questions about me",
    creator: "@NorutadoNakagawa",
  },
  icons: {
    icon: [
      {
        url: "/logo.svg",
        sizes: "any",
      }
    ],
    shortcut: "/logo.svg?v=2",
    apple: "/logo.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
        <link rel="icon" href="/logo.svg" sizes="any" />
      </head>
      <body
        className={cn(
          "min-h-screen bg-background font-sans antialiased",
          inter.variable,
        )}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
        >
          <main className="flex min-h-screen flex-col">
            {children}
          </main>
          <Toaster />
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
