import type { Metadata } from "next";
import "./globals.css";
import { AppProvider } from "@/context/AppContext";

export const metadata: Metadata = {
  title: "AquaSence | Smart Swimming Safety Band & Connected Ecosystem",
  description: "Intelligent swimming safety through real-time health monitoring, underwater depth awareness, and deployable emergency flotation technology.",
  keywords: ["swimming safety", "smart wearable", "drowning prevention", "health monitor", "inflatable flotation", "IoT swimming band"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased min-h-screen flex flex-col bg-slate-50 text-ocean-900 selection:bg-aquatic selection:text-white">
        <AppProvider>
          {children}
        </AppProvider>
      </body>
    </html>
  );
}
