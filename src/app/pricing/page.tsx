"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";
import { MagneticButton } from "@/components/magnetic-button";

const plans = [
    {
        name: "Web Development",
        description:
            "Custom premium website with modern architecture and cloud hosting included.",
        oneTime: "129.99",
        monthly: "39.99",
        features: [
            "Custom Premium Web Design",
            "Tailwind CSS & Next.js Architecture",
            "Fluid Framer Motion Animations",
            "Cloud Infrastructure & Hosting",
            "Dedicated Project Support",
            "Ongoing Maintenance",
        ],
        cta: "Get Started",
        href: "https://buy.stripe.com/fZu9ASasK53W1qI3YIdby03",
    },
    {
        name: "Web Development + AI Scheduling",
        description:
            "Everything in Web Development, plus full marketing suite to drive leads and growth.",
        oneTime: "199.99",
        monthly: "39.99",
        features: [
            "Custom Premium Web Design",
            "Tailwind CSS & Next.js Architecture",
            "Fluid Framer Motion Animations",
            "SEO Optimization",
            "Google Business Profile Optimization",
            "Custom AI Integrations",
            "Lead Generation Strategy",
            "Dedicated Project Support",
        ],
        cta: "Get Started",
        href: "https://buy.stripe.com/cNi8wO0Sabskfhy2UEdby04",
        highlighted: true,
    },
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
                    At Laquira, we build highly specialized digital experiences. Choose the plan that fits your ambition.
                </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl z-10">
                {plans.map((plan, index) => (
                    <motion.div
                        key={plan.name}
                        initial={{ y: 30, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{
                            duration: 0.8,
                            delay: 0.1 + index * 0.1,
                            ease: [0.16, 1, 0.3, 1],
                        }}
                    >
                        <div
                            className={`glass-card rounded-[32px] p-8 md:p-10 relative overflow-hidden group hover:border-[#BBC5DD] transition-colors duration-300 h-full flex flex-col ${
                                plan.highlighted
                                    ? "ring-2 ring-[#1E82E0]/30"
                                    : ""
                            }`}
                        >
                            {plan.highlighted && (
                                <div className="absolute top-6 right-6">
                                    <span className="text-xs font-semibold uppercase tracking-wider text-white bg-gradient-to-r from-[#1E82E0] to-[#1C38EA] px-3 py-1 rounded-full">
                                        Popular
                                    </span>
                                </div>
                            )}

                            <div className="relative z-10 flex flex-col items-start w-full flex-1">
                                <h2 className="text-2xl font-serif font-medium mb-2">
                                    {plan.name}
                                </h2>
                                <p className="text-base text-[#626275] mb-6 pb-6 border-b border-[#E4E4E7] w-full">
                                    {plan.description}
                                </p>

                                <div className="mb-8 w-full">
                                    <div className="flex items-baseline gap-1">
                                        <span className="text-4xl font-serif font-medium text-[#111]">
                                            ${plan.oneTime}
                                        </span>
                                        <span className="text-base text-[#626275]">
                                            one-time
                                        </span>
                                    </div>
                                    <div className="flex items-baseline gap-1 mt-1">
                                        <span className="text-lg font-medium text-[#111]">
                                            + ${plan.monthly}
                                        </span>
                                        <span className="text-sm text-[#626275]">
                                            / month
                                        </span>
                                    </div>
                                </div>

                                <ul className="flex flex-col gap-4 mb-10 w-full flex-1">
                                    {plan.features.map((feature, idx) => (
                                        <li
                                            key={idx}
                                            className="flex items-start gap-4 w-full"
                                        >
                                            <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#1E82E0]/10 flex items-center justify-center text-[#1E82E0] mt-0.5">
                                                <Check
                                                    className="w-3.5 h-3.5"
                                                    strokeWidth={3}
                                                />
                                            </div>
                                            <span className="text-base text-[#2E3038]">
                                                {feature}
                                            </span>
                                        </li>
                                    ))}
                                </ul>

                                <MagneticButton
                                    strength={0.3}
                                    className="w-full mt-auto"
                                >
                                    <Link
                                        href={plan.href}
                                        target="_blank"
                                        className="btn-gradient w-full flex justify-center items-center gap-2 rounded-full px-6 py-4 text-base font-semibold shadow-md transition-shadow hover:shadow-[0px_6px_20px_rgba(30,130,224,0.4)]"
                                    >
                                        <span>{plan.cta}</span>
                                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                                    </Link>
                                </MagneticButton>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
