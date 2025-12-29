"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300 py-4 px-6 md:px-12",
                scrolled ? "bg-ocean-950/80 backdrop-blur-md border-b border-white/5 shadow-lg py-3" : "bg-transparent"
            )}
        >
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                <Link href="/" className="text-xl md:text-2xl font-serif font-bold tracking-widest text-white hover:text-ocean-200 transition-colors">
                    潮汐之境
                </Link>
                <div className="hidden md:flex items-center gap-8">
                    <NavLink href="#about">關於</NavLink>
                    <NavLink href="#features">特色</NavLink>
                    <NavLink href="#gallery">畫廊</NavLink>
                    <NavLink href="#join">加入</NavLink>
                </div>
            </div>
        </motion.nav>
    );
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
    return (
        <Link
            href={href}
            className="text-sm font-medium text-gray-300 hover:text-white transition-colors relative group"
        >
            {children}
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-ocean-400 transition-all group-hover:w-full" />
        </Link>
    );
}
