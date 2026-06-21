"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Compass,
  GitBranch,
  Wand2,
  Video,
  PackageCheck,
  Layout,
  Gauge,
  Clapperboard,
  Cloud,
  Globe,
} from "lucide-react";
import { MagneticButton } from "@/components/magnetic-button";
import { ProcessTimeline } from "@/components/process-timeline";

const processSteps = [
  {
    icon: Compass,
    title: "Pick your direction",
    description:
      "Tell us what you need: a brand-new website built from scratch, or a complete modernization of the one you already have. Either way, we take it from here.",
  },
  {
    icon: GitBranch,
    tag: "Modernizing",
    title: "We clone your repository",
    description:
      "Share your GitHub or GitLab repository and we pull it in, study your codebase, and map out exactly what needs to change.",
  },
  {
    icon: Wand2,
    tag: "Modernizing",
    title: "We modernize everything",
    description:
      "Design, performance, motion, and architecture — we rebuild your site into something fast, fluid, and genuinely modern.",
  },
  {
    icon: Video,
    title: "We hop on a call",
    description:
      "We present the results to you live, walk you through every improvement, and gather your feedback to fine-tune the details.",
  },
  {
    icon: PackageCheck,
    title: "You get the source code",
    description:
      "Happy with the result? The full, clean source code is yours — ready to deploy, own, and grow.",
  },
];

const capabilities = [
  {
    icon: Layout,
    title: "Full UX experience",
    description:
      "Thoughtful, end-to-end user journeys designed to convert visitors into customers.",
    span: "md:col-span-3",
  },
  {
    icon: Gauge,
    title: "Performance optimization",
    description:
      "Blazing-fast load times and buttery interactions, scoring high on every metric that matters.",
    span: "md:col-span-3",
  },
  {
    icon: Clapperboard,
    title: "Motion graphics",
    description:
      "Refined animations and micro-interactions that make your brand feel alive.",
    span: "md:col-span-2",
  },
  {
    icon: Cloud,
    title: "Cloud deployment",
    description:
      "Reliable, scalable hosting set up and shipped for you — no DevOps headaches.",
    span: "md:col-span-2",
  },
  {
    icon: Globe,
    title: "Domains & DNS",
    description:
      "Domain names and DNS records handled end to end, so everything just works.",
    span: "md:col-span-2",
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

      {/* How it works — LinkedIn-style vertical timeline */}
      <section className="px-6 lg:px-12 py-24 max-w-5xl mx-auto w-full z-10 relative">
        <div className="flex flex-col items-center text-center mb-20 relative z-10">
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
            A simple path from where you are, to where you want to be.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-lg text-[#626275] max-w-2xl font-sans leading-relaxed"
          >
            Whether you want a brand-new website built from scratch or a tired one brought
            back to life, the journey is transparent end to end.
          </motion.p>
        </div>

        {/* Timeline */}
        <ProcessTimeline steps={processSteps} />
      </section>

      {/* What we take care of */}
      <section className="px-6 lg:px-12 py-24 max-w-6xl mx-auto w-full z-10 relative">
        <div className="flex flex-col items-center text-center mb-16 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2 px-3 py-1 mb-6 rounded-full glass-panel text-[#1E82E0] text-[13px] font-semibold tracking-wide uppercase"
          >
            <div className="w-2 h-2 rounded-full bg-[#1E82E0]" />
            What we take care of
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-3xl md:text-5xl lg:text-6xl font-serif font-medium tracking-tight mb-6 max-w-3xl leading-[1.1]"
          >
            Everything, handled. So you don&apos;t have to.
          </motion.h2>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-4 md:gap-5 auto-rows-[minmax(180px,auto)] relative z-10">
          {capabilities.map((cap, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.07, ease: [0.16, 1, 0.3, 1] }}
              className={`group relative overflow-hidden glass-card rounded-3xl p-7 md:p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_50px_rgba(30,130,224,0.14)] ${cap.span}`}
            >
              {/* Soft glow that appears on hover */}
              <div className="absolute -top-16 -right-16 w-44 h-44 rounded-full bg-[#1E82E0]/15 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              <div className="relative z-10 w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br from-[#1E82E0] to-[#1C38EA] text-white shadow-[0_6px_18px_rgba(30,130,224,0.35)]">
                <cap.icon className="w-6 h-6" strokeWidth={1.7} />
              </div>

              <div className="relative z-10 mt-6">
                <h3 className="text-xl md:text-2xl font-serif font-medium tracking-tight mb-2 text-[#111]">
                  {cap.title}
                </h3>
                <p className="text-[#626275] font-sans leading-relaxed text-[15px]">
                  {cap.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
