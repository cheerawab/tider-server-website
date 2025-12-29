import type { Metadata } from "next";
import "./globals.css";
import { cn } from "@/lib/utils";
import Navbar from "@/components/Navbar";
import GlobalBackground from "@/components/GlobalBackground";
import ClarityAnalytics from "@/components/ClarityAnalytics";
import { Analytics } from "@vercel/analytics/next";
import GoogleAnalytics from "@/components/GoogleAnalytics";

export const metadata: Metadata = {
    title: "潮汐之境 TiderRealm | 盡享愜意Minecraft養老生活",
    description: "在潮汐之境，遠離塵囂，回歸純粹的Minecraft樂趣。專注於建築、探索與休閒社交的養老伺服器。不趕路，可隨意生活。",
    openGraph: {
        type: "website",
        locale: "zh_TW",
        url: "https://tider-server-website.vercel.app/",
        siteName: "潮汐之境 TiderRealm",
        title: "潮汐之境 TiderRealm | 盡享愜意Minecraft養老生活",
        description: "在潮汐之境，遠離塵囂，回歸純粹的Minecraft樂趣。專注於建築、探索與休閒社交的養老伺服器。不趕路，可隨意生活。",
        images: [
            {
                url: "/images/hero-bg.png",
                width: 1200,
                height: 630,
                alt: "潮汐之境 TiderRealm",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "潮汐之境 TiderRealm | 盡享愜意Minecraft養老生活",
        description: "在潮汐之境，遠離塵囂，回歸純粹的Minecraft樂趣。專注於建築、探索與休閒社交的養老伺服器。",
        images: ["/images/hero-bg.png"],
    },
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
