"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";
import { MagneticButton } from "@/components/magnetic-button";

const features = [
    "Custom Premium Web Design",
    "Tailwind CSS & Next.js Architecture",
    "Fluid Framer Motion Animations",
    "High Conversion Rate Optimization (CRO)",
    "SEO Best Practices",
    "Dedicated Project Support",
];

export default function PricingPage() {
    return (
        <div className="flex flex-col min-h-screen text-[#111] overflow-hidden pt-32 pb-24 px-6 md:px-12 items-center relative">
            <div className="absolute top-[20%] left-[30%] w-[400px] h-[400px] bg-[#1E82E0]/15 rounded-full blur-[150px] pointer-events-none mix-blend-multiply" />
            <div className="absolute bottom-[10%] right-[10%] w-[300px] h-[300px] bg-[#1C38EA]/10 rounded-full blur-[120px] pointer-events-none mix-blend-multiply" />

            <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="text-center z-10 w-full max-w-3xl mb-16"
            >
                <h1 className="text-4xl md:text-6xl lg:text-[72px] font-medium tracking-tight mb-6 font-serif leading-[1.05]">
                    Premium Solutions. <br /> Tailored for Scale.
                </h1>
                <p className="text-lg md:text-xl text-[#626275] font-sans">
                    At Laquira, we build highly specialized digital experiences. Because every company is different, our pricing is customized to your exact needs.
                </p>
            </motion.div>

            <motion.div
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="w-full max-w-lg z-10"
            >
                <div className="glass-card rounded-[32px] p-8 md:p-12 relative overflow-hidden group hover:border-[#BBC5DD] transition-colors duration-300">
                    <div className="relative z-10 flex flex-col items-start w-full">
                        <h2 className="text-2xl font-serif font-medium mb-2">Agency Engagement</h2>
                        <p className="text-base text-[#626275] mb-8 pb-8 border-b border-[#E4E4E7] w-full">
                            Full-service web design, frontend & backend architecture, and AI integrations.
                        </p>

                        <ul className="flex flex-col gap-5 mb-10 w-full">
                            {features.map((feature, idx) => (
                                <li key={idx} className="flex items-start gap-4 w-full">
                                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#1E82E0]/10 flex items-center justify-center text-[#1E82E0] mt-0.5">
                                        <Check className="w-3.5 h-3.5" strokeWidth={3} />
                                    </div>
                                    <span className="text-base text-[#2E3038]">{feature}</span>
                                </li>
                            ))}
                        </ul>

                        <MagneticButton strength={0.3} className="w-full mt-2">
                            <Link
                                href="/contact"
                                className="btn-gradient w-full flex justify-center items-center gap-2 rounded-full px-6 py-4 text-base font-semibold shadow-md transition-shadow hover:shadow-[0px_6px_20px_rgba(30,130,224,0.4)]"
                            >
                                <span>Get a Custom quote</span>
                                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                            </Link>
                        </MagneticButton>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
