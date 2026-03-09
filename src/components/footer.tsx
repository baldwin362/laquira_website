import Link from "next/link";
import { Linkedin, Twitter, Instagram } from "lucide-react";

export function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="border-t border-[#E4E4E7] bg-white mt-auto">
            <div className="max-w-7xl mx-auto px-6 py-12 md:py-16">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">

                    {/* Brand & Mission */}
                    <div className="flex flex-col gap-4 col-span-1 md:col-span-2">
                        <Link href="/" className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#1E82E0] to-[#1C38EA] flex items-center justify-center shadow-md">
                                <div className="w-3 h-3 rounded-sm bg-white" />
                            </div>
                            <span className="text-xl font-semibold tracking-tight text-[#111]">
                                Laquira
                            </span>
                        </Link>
                        <p className="text-[#626275] text-sm max-w-sm font-sans mt-2">
                            A premium Web and Marketing Agency. We craft high-converting, fluid, and professional digital experiences tailored for scale.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div className="flex flex-col gap-4">
                        <h3 className="font-semibold text-[#111] text-sm tracking-wide">Company</h3>
                        <ul className="flex flex-col gap-3">
                            <li>
                                <Link href="/" className="text-[#626275] hover:text-[#1E82E0] text-sm transition-colors">Home</Link>
                            </li>
                            <li>
                                <Link href="/pricing" className="text-[#626275] hover:text-[#1E82E0] text-sm transition-colors">Pricing</Link>
                            </li>
                            <li>
                                <Link href="/team" className="text-[#626275] hover:text-[#1E82E0] text-sm transition-colors">Meet our team</Link>
                            </li>
                            <li>
                                <Link href="/contact" className="text-[#626275] hover:text-[#1E82E0] text-sm transition-colors">Get a quote</Link>
                            </li>
                        </ul>
                    </div>

                    {/* Socials */}
                    <div className="flex flex-col gap-4">
                        <h3 className="font-semibold text-[#111] text-sm tracking-wide">Connect</h3>
                        <div className="flex items-center gap-4">
                            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-[#626275] hover:text-[#1E82E0] transition-colors p-2 -ml-2 rounded-full hover:bg-[#F2F2F5]">
                                <Linkedin className="w-5 h-5" />
                            </a>
                            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-[#626275] hover:text-[#1E82E0] transition-colors p-2 rounded-full hover:bg-[#F2F2F5]">
                                <Twitter className="w-5 h-5" />
                            </a>
                            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-[#626275] hover:text-[#1E82E0] transition-colors p-2 rounded-full hover:bg-[#F2F2F5]">
                                <Instagram className="w-5 h-5" />
                            </a>
                        </div>
                        <div className="mt-2">
                            <a href="mailto:hello@laquira.com" className="text-sm text-[#1E82E0] hover:underline transition-all">hello@laquira.com</a>
                        </div>
                    </div>

                </div>

                {/* Bottom Bar */}
                <div className="border-t border-[#E4E4E7] mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-sm text-[#A1A1AA]">
                        &copy; {currentYear} Laquira. All rights reserved.
                    </p>
                    <div className="flex items-center gap-6">
                        <Link href="#" className="text-sm text-[#A1A1AA] hover:text-[#2E3038] transition-colors">Privacy Policy</Link>
                        <Link href="#" className="text-sm text-[#A1A1AA] hover:text-[#2E3038] transition-colors">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
