"use client";

import { motion } from "framer-motion";
import { Linkedin, Phone } from "lucide-react";
import Image from "next/image";

const team = [
    {
        name: "Nolann Janvier",
        role: "Management Associate",
        linkedin: "https://www.linkedin.com/in/nolannjanvier/",
        phone: "+33 7 63 77 31 56",
        waLink: "https://wa.me/33763773156",
        image: "/team/nolann.jpg"
    },
    {
        name: "Edward Bauduin",
        role: "Salesman, Frontend & Backend Developer, Specialized in AI integrated Websites",
        linkedin: "https://www.linkedin.com/in/edward-bauduin-b32095357/",
        phone: "+33 7 87 24 76 31",
        waLink: "https://wa.me/33787247631",
        image: "/team/edward.jpg"
    },
];

export default function TeamPage() {
    return (
        <div className="flex flex-col min-h-screen pt-32 pb-24 px-6 md:px-12 items-center text-ink overflow-hidden relative">
            <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="text-center z-10 w-full max-w-3xl mb-16"
            >
                <h1 className="text-4xl md:text-5xl lg:text-7xl font-serif font-medium tracking-tight mb-6 leading-tight">
                    Meet Our Team
                </h1>
                <p className="text-lg md:text-xl text-ink-muted max-w-2xl mx-auto font-sans">
                    The brilliant minds behind Laquira&apos;s premium web and marketing solutions. We combine sales strategy with cutting-edge AI and development.
                </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl z-10">
                {team.map((member, idx) => (
                    <motion.div
                        key={idx}
                        initial={{ y: 30, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.6, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                        className="group relative surface-card rounded-3xl p-8 md:p-10 overflow-hidden"
                    >
                        <div className="flex flex-col h-full relative z-10">
                            <div className="w-20 h-20 rounded-full bg-brand-mass p-[2px] mb-8 relative overflow-hidden">
                                <div className="w-full h-full rounded-full bg-surface-raised flex items-center justify-center relative overflow-hidden">
                                    <Image
                                        src={member.image}
                                        alt={`${member.name} headshot`}
                                        fill
                                        className="object-cover"
                                        sizes="(max-width: 768px) 80px, 80px"
                                        priority
                                    />
                                </div>
                            </div>

                            <h2 className="text-2xl font-serif font-medium mb-3 text-ink">{member.name}</h2>
                            <p className="text-ink-muted font-sans text-[15px] mb-8 flex-grow leading-relaxed">
                                {member.role}
                            </p>

                            <div className="flex items-center gap-3 mt-auto pt-6 border-t border-ink-muted/20">
                                <a
                                    href={member.linkedin}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-2.5 rounded-[6px] bg-surface hover:bg-brand-deep text-ink-muted hover:text-surface-raised transition-colors duration-300"
                                    title="LinkedIn"
                                >
                                    <Linkedin className="w-[18px] h-[18px]" strokeWidth={2.5} />
                                </a>
                                <a
                                    href={member.waLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="px-4 py-2.5 rounded-[6px] bg-surface hover:bg-brand-deep text-ink-muted hover:text-surface-raised transition-colors duration-300 flex items-center gap-2"
                                    title="WhatsApp"
                                >
                                    <Phone className="w-[18px] h-[18px]" strokeWidth={2.5} />
                                    <span className="text-[14px] font-medium">{member.phone}</span>
                                </a>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
