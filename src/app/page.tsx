"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";
import { MagneticButton } from "@/components/magnetic-button";
import { CompareSlider } from "@/components/compare-slider";

const testimonials = [
  {
    name: "Sarah Jenkins",
    role: "CEO at TechFlow",
    content: "Laquira completely transformed our online presence. Our lead conversion doubled within the first month.",
  },
  {
    name: "Marcus Aurelius",
    role: "Founder of Stoic Designs",
    content: "Professional, fast, and delivered exactly what was promised. A top-tier web & marketing agency.",
  },
  {
    name: "Elena Rodriguez",
    role: "Marketing Director",
    content: "Their attention to detail and modern design aesthetic put us miles ahead of our competitors.",
  },
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen text-[#111] overflow-hidden pb-32 relative">
      {/* Huge Ambient Lighting Blob to push light out from the center */}
      <div className="absolute top-[-10%] left-[20%] w-[60%] h-[700px] rounded-full bg-[#1E82E0]/15 blur-[160px] pointer-events-none mix-blend-multiply" />

      {/* Hero Section */}
      <section className="relative pt-32 pb-24 md:pt-48 md:pb-32 px-6 lg:px-12 flex flex-col items-center justify-center text-center max-w-5xl mx-auto z-10">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-2 px-3 py-1 mb-8 rounded-full glass-panel text-[#1E82E0] text-[13px] font-semibold tracking-wide uppercase"
        >
          <div className="w-2 h-2 rounded-full bg-[#1E82E0]" />
          Transforming digital experiences
        </motion.div>

        <motion.div
          initial="hidden"
          animate="show"
          variants={{
            hidden: { opacity: 0 },
            show: {
              opacity: 1,
              transition: { staggerChildren: 0.15, delayChildren: 0.1 }
            }
          }}
          className="text-[56px] md:text-7xl lg:text-[80px] font-serif font-medium tracking-[-1px] mb-6 leading-[102%] flex flex-wrap justify-center gap-[0.2em]"
        >
          {/* Line 1 */}
          {["Modernize", "your", "website."].map((word, idx) => (
            <span key={`line1-${idx}`} className="block overflow-hidden pb-2">
              <motion.span
                className="inline-block"
                variants={{
                  hidden: { y: "110%", opacity: 0 },
                  show: { y: "0%", opacity: 1, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
                }}
              >
                {word}
              </motion.span>
            </span>
          ))}
          {/* Line Break simulation via forcing 100% width on flex but retaining gap */}
          <div className="basis-full h-0"></div>
          {/* Line 2 */}
          {["Get", "more", "leads."].map((word, idx) => (
            <span key={`line2-${idx}`} className="block overflow-hidden pb-2">
              <motion.span
                className="inline-block"
                variants={{
                  hidden: { y: "110%", opacity: 0 },
                  show: { y: "0%", opacity: 1, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
                }}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-lg md:text-xl text-[#626275] max-w-2xl mb-10 font-sans leading-relaxed"
        >
          Laquira is a premium Web and Marketing Agency. We craft high-converting, fluid, and professional websites tailored for scale.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row items-center gap-4"
        >
          <MagneticButton strength={0.2}>
            <Link
              href="/contact"
              className="group btn-gradient flex items-center justify-center gap-2 rounded-full px-8 py-4 text-base font-semibold shadow-md transition-shadow hover:shadow-[0px_6px_20px_rgba(30,130,224,0.4)]"
            >
              <span>Get a Custom quote</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </MagneticButton>

          <MagneticButton strength={0.2}>
            <Link
              href="/team"
              className="group flex items-center justify-center gap-2 rounded-full glass-panel px-8 py-4 text-base font-semibold text-[#111] shadow-sm transition-all hover:bg-white/60"
            >
              Meet our team
            </Link>
          </MagneticButton>
        </motion.div>
      </section>

      {/* How it works Section using the custom CompareSlider */}
      <section className="px-6 lg:px-12 py-24 max-w-6xl mx-auto w-full z-10 relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[300px] bg-[#1E82E0]/10 blur-[120px] rounded-full pointer-events-none mix-blend-multiply" />

        <div className="flex flex-col items-center text-center mb-16 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2 px-3 py-1 mb-6 rounded-full glass-panel text-[#1E82E0] text-[13px] font-semibold tracking-wide uppercase"
          >
            <div className="w-2 h-2 rounded-full bg-[#1E82E0]" />
            How it works
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-3xl md:text-5xl lg:text-6xl font-serif font-medium tracking-tight mb-6 max-w-3xl leading-[1.1]"
          >
            Contact us, we modernize your website to help you crush your competitors.
          </motion.h2>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 40 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 w-full"
        >
          {/* Beautiful window container */}
          <div className="glass-card rounded-[2rem] p-2 md:p-4 shadow-[0_20px_40px_rgba(0,0,0,0.08)] border border-white/40">
            {/* Fake browser bar */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-black/5 mb-2">
              <div className="w-3 h-3 rounded-full bg-[#FF5F56]" />
              <div className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
              <div className="w-3 h-3 rounded-full bg-[#27C93F]" />
              <div className="ml-4 flex-1 flex justify-center">
                <div className="text-[10px] md:text-xs font-medium text-black/50 bg-black/5 px-4 py-1.5 rounded-full w-full max-w-[200px] text-center">
                  client-website.com
                </div>
              </div>
            </div>

            <CompareSlider
              beforeImage="/bad_website________.png"
              afterImage="/good_website_________.webp"
            />
          </div>
        </motion.div>
      </section>

      {/* Mock Testimonials Section */}
      <section className="px-6 lg:px-12 py-24 max-w-6xl mx-auto w-full z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-serif font-medium tracking-tight mb-4">Trusted by industry leaders</h2>
          <p className="text-[#626275] text-lg font-sans">See what our clients have to say about working with Laquira.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="glass-card rounded-2xl p-8 hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] transition-shadow duration-300"
            >
              <div className="flex items-center gap-1 text-[#1E82E0] mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-base text-[#2E3038] mb-8 leading-relaxed font-sans">
                "{testimonial.content}"
              </p>
              <div>
                <div className="font-semibold text-[#111] text-sm">{testimonial.name}</div>
                <div className="text-xs text-[#626275] font-sans mt-0.5">{testimonial.role}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
