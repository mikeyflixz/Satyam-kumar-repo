import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import Scripts from "./scripts";

const poppins = Poppins({
  weight: ['300', '400', '500', '600', '700', '800'],
  subsets: ['latin'],
  variable: '--font-poppins',
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Zenith Esports | Elevating India's Gaming Talent",
  description: "Zenith Esports is a premier esports organization dedicated to discovering and nurturing gaming talent across India.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" />
        <link rel="stylesheet" href="https://unpkg.com/aos@next/dist/aos.css" />
      </head>
      <body className={`${poppins.variable} font-sans bg-dark text-light antialiased`}>
        {children}
        <Scripts />
      </body>
    </html>
  );
}
