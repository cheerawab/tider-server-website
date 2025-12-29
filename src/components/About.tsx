"use client";

import Section from "./ui/Section";
import { motion } from "framer-motion";

export default function About() {
    return (
        <Section id="about" className="text-center relative">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-20 bg-gradient-to-b from-transparent to-white/20" />

            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 1 }}
                className="max-w-3xl mx-auto"
            >
                <span className="text-ocean-300 tracking-[0.2em] text-sm uppercase mb-4 block">Our Philosophy</span>
                <h2 className="text-3xl md:text-5xl font-serif font-bold mb-8 text-white">
                    找回最純粹的感動
                </h2>
                <p className="text-lg md:text-xl text-gray-300 leading-relaxed font-light">
                    在這個快節奏的世界裡，我們常常忘記了停下來看看風景。<br /><br />
                    <strong>潮汐之境</strong> 是一個避風港。這裡沒有強迫性的社交，沒有令人焦慮的進度追趕。有的只是日升月落，潮起潮落，以及您親手搭建的一磚一瓦。
                </p>
            </motion.div>
        </Section>
    );
}
