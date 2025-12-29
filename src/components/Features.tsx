"use client";

import Section from "./ui/Section";
import { Leaf, Users, Clock, Anchor } from "lucide-react";

export default function Features() {
    const features = [
        {
            icon: <Leaf className="w-8 h-8 text-green-300" />,
            title: "無需趕路",
            desc: "在這裡，效率不是一切。我們鼓勵您花時間建造精美的建築，而不是追求最高的產出效率。"
        },
        {
            icon: <Users className="w-8 h-8 text-blue-300" />,
            title: "友善社群",
            desc: "透過審核制度，我們聚集了一群熱愛生活、樂於分享的玩家。這裡是你線上的第二個家。"
        },
        {
            icon: <Clock className="w-8 h-8 text-purple-300" />,
            title: "長期營運",
            desc: "您的心血不會白費。我們致力於長期穩定的營運，讓您的建築與故事得以長存。"
        },
        {
            icon: <Anchor className="w-8 h-8 text-amber-300" />,
            title: "隨意生活",
            desc: "無論是釣魚、建築還是探險，這裡沒有既定的目標。您定義自己的遊戲方式。"
        }
    ];

    return (
        <Section id="features">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div>
                    <h2 className="text-3xl md:text-5xl font-serif font-bold mb-8 text-ocean-100 leading-tight">
                        不只是伺服器<br />更是一種生活態度
                    </h2>
                    <p className="text-lg text-gray-300 mb-8 leading-relaxed">
                        潮汐之境建立在一個簡單的理念之上：Minecraft 應該是放鬆的。我們移除了傳統伺服器的競爭壓力，還原遊戲最純粹的樂趣。
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {features.map((item, idx) => (
                            <div key={idx} className="flex flex-col gap-3 p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                                {item.icon}
                                <h3 className="font-bold text-white">{item.title}</h3>
                                <p className="text-sm text-gray-400">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="relative aspect-square rounded-2xl overflow-hidden shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-700">
                    <div
                        className="absolute inset-0 bg-cover bg-center"
                        style={{ backgroundImage: 'url(/images/gallery-2.png)' }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ocean-950/80 to-transparent" />
                    <div className="absolute bottom-6 left-6 right-6">
                        <p className="text-white/80 italic text-sm">"在這片土地上，每一塊方塊都充滿了玩家的故事。"</p>
                    </div>
                </div>
            </div>
        </Section>
    );
}
