import type { Metadata } from "next";
import "./globals.css";
import { cn } from "@/lib/utils";
import Navbar from "@/components/Navbar";
import GlobalBackground from "@/components/GlobalBackground";
import ClarityAnalytics from "@/components/ClarityAnalytics";
import { Analytics } from "@vercel/analytics/next";
import GoogleAnalytics from "@/components/GoogleAnalytics";

export const metadata: Metadata = {
    title: "潮汐之境 TiderRealm",
    description: "一個養老伺服器。不趕路，可隨意生活。",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="zh-TW">
            <body className={cn("font-sans antialiased overflow-x-hidden relative h-full")}>
                <Navbar />
                <GlobalBackground />
                <div className="relative z-10">
                    {children}
                </div>
                <ClarityAnalytics />
                <Analytics />
                <GoogleAnalytics />
            </body>
        </html>
    );
}
