"use client";

import Section from "./ui/Section";
import { ArrowRight, CheckCircle2, FileText, Send } from "lucide-react";

export default function JoinSteps() {
    const steps = [
        {
            icon: <FileText className="w-6 h-6" />,
            title: "加入 Discord",
            desc: "點擊連結加入我們的 Discord 社群，這是我們交流的主要平台。"
        },
        {
            icon: <CheckCircle2 className="w-6 h-6" />,
            title: "閱讀規範",
            desc: "仔細閱讀伺服器規範。我們重視彼此尊重與和諧的遊戲環境。"
        },
        {
            icon: <Send className="w-6 h-6" />,
            title: "填寫申請",
            desc: "根據指引填寫白名單申請表。告訴我們您為什麼想加入潮汐之境。"
        },
        {
            icon: <ArrowRight className="w-6 h-6" />,
            title: "開啟旅程",
            desc: "通過審核後，您將獲得 IP 位址，正式成為我們的一員！"
        }
    ];

    return (
        <Section id="join" className="relative">
            <div className="absolute inset-0 bg-ocean-500/5 blur-3xl rounded-full" />
            <div className="relative z-10 text-center max-w-4xl mx-auto">
                <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6 text-white">
                    準備好開始了嗎？
                </h2>
                <p className="text-lg text-gray-300 mb-16">
                    加入潮汐之境非常簡單，只需幾個步驟，即可開啟您的慢活之旅。
                </p>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    {steps.map((step, idx) => (
                        <div key={idx} className="relative flex flex-col items-center">
                            <div className="w-16 h-16 rounded-full bg-ocean-800 flex items-center justify-center text-ocean-200 mb-4 border border-ocean-700 shadow-[0_0_15px_rgba(14,165,233,0.3)]">
                                {step.icon}
                            </div>
                            <h3 className="text-lg font-bold text-white mb-2">{step.title}</h3>
                            <p className="text-sm text-gray-400">{step.desc}</p>

                            {/* Connector Line (Desktop Only) */}
                            {idx < steps.length - 1 && (
                                <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-[2px] bg-gradient-to-r from-ocean-800 to-transparent -z-10" />
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </Section>
    );
}
