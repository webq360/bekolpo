import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bekolpo Seller Center | Start Your Online Business",
  description: "Start your online shop on Bekolpo in minutes. Reach thousands of customers and grow your business with zero upfront costs.",
  icons: {
    icon: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-white text-gray-900 min-h-screen">
        {children}
      </body>
    </html>
  );
}
