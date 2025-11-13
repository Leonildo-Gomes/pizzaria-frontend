import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Toaster } from 'sonner';
import "./globals.scss";
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sujeito Pizza - A melhot pizzaria",
  description: "A melhot pizzaria do mundo",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <Toaster 
          position="top-right"
          toastOptions={ {
            style: {
              background: "#f1f1f1",
              color: "#131313",
              border: "rgba(255,255,255,0.5)"
            }

          }}
        />
        {children}
      </body>
    </html>
  );
}
