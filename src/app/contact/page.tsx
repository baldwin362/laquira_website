"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { ArrowRight, Loader2, CheckCircle2 } from "lucide-react";
import { MagneticButton } from "@/components/magnetic-button";

export default function ContactPage() {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        // Simulate API call
        setTimeout(() => {
            setIsSubmitting(false);
            setSubmitted(true);
        }, 1500);
    };

    return (
        <div className="flex flex-col min-h-screen pt-32 pb-24 px-6 md:px-12 items-center text-ink overflow-hidden relative">
            <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="text-center z-10 w-full max-w-2xl mb-12 flex items-center flex-col"
            >
                <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 rounded-full surface-panel text-ink-muted text-[13px] font-semibold uppercase">
                    Contact Us
                </div>
                <h1 className="text-4xl md:text-5xl lg:text-[64px] font-serif font-medium tracking-tight mb-6 leading-tight">
                    Ready to transform?
                </h1>
                <p className="text-lg md:text-xl text-ink-muted font-sans">
                    Fill out the form below to get a custom quote. Our sales team (Nolann & Edward) will get back to you within 24 hours.
                </p>
            </motion.div>

            <motion.div
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="w-full max-w-xl z-10 surface-card rounded-3xl p-8 md:p-10 shadow-lg"
            >
                {submitted ? (
                    <motion.div
                        initial={{ scale: 0.95, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="flex flex-col items-center justify-center text-center py-12"
                    >
                        <div className="w-20 h-20 bg-brand-mass rounded-full flex items-center justify-center text-surface-raised mb-6">
                            <CheckCircle2 className="w-10 h-10" strokeWidth={2.5} />
                        </div>
                        <h2 className="text-[28px] font-serif font-medium mb-4 text-ink">Message Sent!</h2>
                        <p className="text-ink-muted text-[15px] font-sans px-4">
                            Thanks for reaching out. We will review your project details and get back to you shortly.
                        </p>
                    </motion.div>
                ) : (
                    <form onSubmit={handleSubmit} className="flex flex-col gap-6 font-sans">
                        <div className="flex flex-col gap-2">
                            <label htmlFor="email" className="text-[14px] font-medium text-ink">Email <span className="text-accent">*</span></label>
                            <input
                                type="email"
                                id="email"
                                required
                                placeholder="you@company.com"
                                className="w-full px-5 py-3.5 bg-surface-raised border border-ink-muted/30 rounded-xl outline-none focus:border-accent focus:ring-4 focus:ring-accent/20 transition-all placeholder:text-ink-muted text-ink"
                            />
                        </div>

                        <div className="flex flex-col gap-2">
                            <label htmlFor="phone" className="text-[14px] font-medium text-ink">Phone number <span className="text-ink-muted text-xs font-normal ml-1">(Optional)</span></label>
                            <input
                                type="tel"
                                id="phone"
                                placeholder="+1 (555) 000-0000"
                                className="w-full px-5 py-3.5 bg-surface-raised border border-ink-muted/30 rounded-xl outline-none focus:border-accent focus:ring-4 focus:ring-accent/20 transition-all placeholder:text-ink-muted text-ink"
                            />
                        </div>

                        <div className="flex flex-col gap-2">
                            <label htmlFor="website" className="text-[14px] font-medium text-ink">Website URL <span className="text-ink-muted text-xs font-normal ml-1">(Optional)</span></label>
                            <input
                                type="url"
                                id="website"
                                placeholder="https://yourwebsite.com"
                                className="w-full px-5 py-3.5 bg-surface-raised border border-ink-muted/30 rounded-xl outline-none focus:border-accent focus:ring-4 focus:ring-accent/20 transition-all placeholder:text-ink-muted text-ink"
                            />
                        </div>

                        <div className="flex flex-col gap-2">
                            <label htmlFor="message" className="text-[14px] font-medium text-ink">Message <span className="text-accent">*</span></label>
                            <textarea
                                id="message"
                                required
                                rows={4}
                                placeholder="Tell us what you're looking for..."
                                className="w-full px-5 py-3.5 bg-surface-raised border border-ink-muted/30 rounded-xl outline-none focus:border-accent focus:ring-4 focus:ring-accent/20 transition-all placeholder:text-ink-muted text-ink resize-none"
                            />
                        </div>

                        <MagneticButton strength={0.15} className="w-full mt-4 flex">
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="group btn-primary flex w-full justify-center items-center gap-2 rounded-[6px] px-6 py-4 text-base font-semibold shadow-md disabled:opacity-70 disabled:hover:scale-100"
                            >
                                {isSubmitting ? (
                                    <Loader2 className="w-5 h-5 animate-spin" />
                                ) : (
                                    <>
                                        <span>Send details to Laquira</span>
                                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                                    </>
                                )}
                            </button>
                        </MagneticButton>
                    </form>
                )}
            </motion.div>
        </div>
    );
}
