"use client";

import Section from "./ui/Section";
import { motion } from "framer-motion";

const images = [
    "/images/gallery-1.png",
    "/images/gallery-2.png",
    "/images/gallery-3.png",
    "/images/gallery-4.png",
    "/images/gallery-5.png",
];

export default function Gallery() {
    return (
        <Section id="gallery" className="">
            <h2 className="text-3xl md:text-5xl font-serif font-bold mb-16 text-center text-ocean-100">
                日常光景
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {images.map((src, index) => (
                    <motion.div
                        key={index}
                        className={`relative overflow-hidden rounded-xl aspect-video group ${index === 0 ? "md:col-span-2 lg:col-span-2 md:aspect-auto md:h-full" : ""}`}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        viewport={{ once: true }}
                    >
                        <div
                            className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                            style={{ backgroundImage: `url(${src})` }}
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500" />
                    </motion.div>
                ))}
            </div>
        </Section>
    );
}
