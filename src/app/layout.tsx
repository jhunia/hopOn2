import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import { Toaster } from "react-hot-toast";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title: "hopOn — Smart Bus Ticketing & Live Tracking",
  description:
    "Book long-distance bus tickets, track your bus live, and join in-transit across West Africa. The smartest way to travel by road.",
  keywords: ["bus tickets", "Ghana", "live tracking", "West Africa", "transport"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link href="https://api.fontshare.com/v2/css?f[]=satoshi@900,700,500,300,400&display=swap" rel="stylesheet" />
      </head>
      <body className={`${outfit.variable} min-h-full flex flex-col font-sans`}>
        {children}
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              fontFamily: "'Satoshi', sans-serif",
              fontWeight: 600,
              fontSize: '13px',
              borderRadius: '12px',
              boxShadow: '0 4px 24px rgba(0,0,0,0.10)',
            },
            success: {
              iconTheme: { primary: '#2D6A4F', secondary: '#fff' },
            },
            error: {
              iconTheme: { primary: '#C84B11', secondary: '#fff' },
            },
          }}
        />
      </body>
    </html>
  );
}
