import "./globals.css";

import type { Metadata } from "next";
import { Inter } from "next/font/google";
import localFont from "next/font/local";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getMessages } from "next-intl/server";

import { Toaster } from "@/components/ui/sonner";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const daysOne = localFont({
  src: "./fonts/DaysOne-Regular.ttf",
  variable: "--font-days-one",
});

export const metadata: Metadata = {
  title: "Coozin",
  description: "Coozin",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getLocale();
  const messages = await getMessages();

  return (
    <html lang={locale} suppressHydrationWarning className="scroll-smooth">
      <body
        className={`${inter.variable}  ${daysOne.variable} antialiased overflow-x-hidden`}
      >
        <NextIntlClientProvider messages={messages}>
          {children}

          <Toaster />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
