import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { AppFooter } from "@/components/AppHeader";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: "Arcus • AWS Student Builder Group Attendance Portal",
  description:
    "Real-time event check-in, DynamoDB cloud verification, and CSV attendance reporting for AWS Arcus.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} min-h-dvh overflow-x-clip antialiased`}
    >
      <body 
        className="flex min-h-dvh w-full min-w-0 flex-col overflow-x-clip bg-page pb-12 font-sans text-foreground"
        suppressHydrationWarning
      >
        {children}
        <AppFooter />
      </body>
    </html>
  );
}
