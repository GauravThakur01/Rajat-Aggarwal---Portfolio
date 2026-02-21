import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Rajat Aggarwal | Supply Chain Data Scientist & ML Engineer",
  description: "Supply Chain Data Scientist specializing in demand forecasting, predictive analytics, and inventory optimization. Expert in transforming supply chain complexity into predictive intelligence.",
  keywords: ["Supply Chain", "Data Science", "Machine Learning", "Demand Forecasting", "Predictive Analytics", "Inventory Optimization"],
  authors: [{ name: "Rajat Aggarwal" }],
  openGraph: {
    title: "Rajat Aggarwal | Supply Chain Data Scientist",
    description: "Transforming Supply Chain Complexity into Predictive Intelligence",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
