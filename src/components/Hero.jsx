import { useState } from 'react'
import { motion } from 'framer-motion'
import { Parallax } from 'react-scroll-parallax'
import MagneticButton from './MagneticButton'
import OnboardingForm from './OnboardingForm'

export default function Hero() {
  const [isFormOpen, setIsFormOpen] = useState(false)

  return (
    <section id="hero" className="relative min-h-[85vh] flex items-center overflow-hidden pt-16 pb-20">
      <div className="relative mx-auto max-w-7xl px-6 md:px-8 w-full pointer-events-none">
        <div className="max-w-4xl">
          <Parallax speed={-3}>
            <h1 className="font-serif text-6xl sm:text-7xl md:text-[84px] lg:text-[92px] font-normal tracking-[-0.02em] leading-[1.02] text-brand-charcoal">
              <span className="block">Human Intelligence.</span>
              <em className="block font-normal italic text-[#19325a]">Augmented.</em>
            </h1>
          </Parallax>

          <Parallax speed={-1}>
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="mt-6 max-w-[50ch] text-base md:text-xl text-brand-charcoal/70 leading-[1.75] font-normal"
            >
              We map your operational workflows, redesign the bottlenecks around custom AI agents, and run autonomous execution directly on the systems you already use.
            </motion.p>
          </Parallax>

          <div className="mt-9 flex flex-wrap items-center gap-4 pointer-events-auto">
            <MagneticButton
              onClick={() => setIsFormOpen(true)}
              className="!bg-[#19325a] !text-white !shadow-[0_8px_30px_rgba(25,50,90,0.25)] hover:!shadow-[0_12px_40px_rgba(25,50,90,0.35)] border border-transparent font-medium px-8 py-3.5 text-[14px] tracking-[0.02em] rounded-full group"
            >
              Talk to Us
              <svg
                className="w-4 h-4 ml-1 flex-shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M6 3l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </MagneticButton>

            <a
              href="#about"
              className="inline-flex items-center justify-center rounded-full border border-black/10 bg-white/70 px-7 py-3.5 text-[14px] font-medium text-brand-charcoal hover:bg-white hover:border-black/20 hover:shadow-md transition-all backdrop-blur-md will-change-transform hover:-translate-y-0.5"
            >
              See how it works
            </a>
          </div>
        </div>
      </div>

      <OnboardingForm isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} />
    </section>
  )
}


