import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import { Toaster } from "react-hot-toast";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins",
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
      <body className={`${poppins.variable} min-h-full flex flex-col font-sans`}>
        {children}
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              fontFamily: "var(--font-poppins), sans-serif",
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

