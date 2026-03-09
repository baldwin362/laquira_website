"use client";

import { motion } from "framer-motion";
import { Linkedin, Phone } from "lucide-react";
import Image from "next/image";

const team = [
    {
        name: "Nolann Janvier",
        role: "Salesman, Frontend Developer",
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
        <div className="flex flex-col min-h-screen pt-32 pb-24 px-6 md:px-12 items-center text-[#111] overflow-hidden relative">
            <div className="absolute top-[10%] left-[10%] w-[400px] h-[400px] bg-[#1C38EA]/10 rounded-full blur-[120px] pointer-events-none mix-blend-multiply" />
            <div className="absolute top-[-5%] right-[5%] w-[500px] h-[500px] bg-[#1E82E0]/15 rounded-full blur-[140px] pointer-events-none mix-blend-multiply" />

            <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="text-center z-10 w-full max-w-3xl mb-16"
            >
                <h1 className="text-4xl md:text-5xl lg:text-7xl font-serif font-medium tracking-tight mb-6 leading-tight">
                    Meet Our Team
                </h1>
                <p className="text-lg md:text-xl text-[#626275] max-w-2xl mx-auto font-sans">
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
                        className="group relative glass-card rounded-3xl p-8 md:p-10 transition-shadow duration-500 hover:shadow-[0_12px_40px_rgb(30,130,224,0.08)] overflow-hidden"
                    >
                        <div className="flex flex-col h-full relative z-10">
                            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#1E82E0] to-[#1C38EA] p-[2px] mb-8 shadow-sm relative overflow-hidden">
                                <div className="w-full h-full rounded-full bg-white flex items-center justify-center relative overflow-hidden">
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

                            <h2 className="text-2xl font-serif font-medium mb-3 text-[#111]">{member.name}</h2>
                            <p className="text-[#626275] font-sans text-[15px] mb-8 flex-grow leading-relaxed">
                                {member.role}
                            </p>

                            <div className="flex items-center gap-3 mt-auto pt-6 border-t border-[#E4E4E7]">
                                <a
                                    href={member.linkedin}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-2.5 rounded-full bg-[#F2F2F5] hover:bg-[#1E82E0] text-[#626275] hover:text-white transition-colors duration-300"
                                    title="LinkedIn"
                                >
                                    <Linkedin className="w-[18px] h-[18px]" strokeWidth={2.5} />
                                </a>
                                <a
                                    href={member.waLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="px-4 py-2.5 rounded-full bg-[#F2F2F5] hover:bg-[#25D366] text-[#626275] hover:text-white transition-colors duration-300 flex items-center gap-2"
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
