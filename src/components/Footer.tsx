import Link from "next/link";
import { Facebook, MessageCircle } from "lucide-react";

export default function Footer() {
    return (
        <footer className="py-12 bg-ocean-950/50 text-center border-t border-white/5">
            <div className="max-w-7xl mx-auto px-4">
                <h2 className="text-3xl font-serif font-bold mb-8 text-white">
                    加入我們
                </h2>
                <p className="mb-10 text-gray-400 max-w-2xl mx-auto">
                    如果您嚮往寧靜的養老生活，歡迎加入潮汐之境。請先加入 Discord 進行審核。
                </p>

                <div className="flex flex-col md:flex-row justify-center gap-6 mb-12">
                    <a
                        href="https://discord.com/invite/QWU3mMDyCy"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#5865F2] hover:bg-[#4752C4] transition-colors text-white font-medium shadow-lg hover:shadow-xl"
                    >
                        <MessageCircle className="w-5 h-5" />
                        加入 Discord 群組
                    </a>

                    <a
                        href="https://www.facebook.com/groups/1661253371995099/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#1877F2] hover:bg-[#166fe5] transition-colors text-white font-medium shadow-lg hover:shadow-xl"
                    >
                        <Facebook className="w-5 h-5" />
                        Facebook 社團
                    </a>
                </div>

                <p className="text-sm text-gray-500">
                    © {new Date().getFullYear()} TiderRealm 潮汐之境 Minecraft Server.
                </p>
            </div>
        </footer>
    );
}
