import React from 'react';
import { motion } from 'framer-motion';
import { useIsMobile } from '@/hooks/useIsMobile.js';
import { clientLogos as logos } from '@/data/clientLogos.js';

function ClientLogosSlider() {
  const isMobile = useIsMobile();

  // Duplicate the array to create a seamless infinite loop
  const duplicatedLogos = [...logos, ...logos];

  return (
    <section className="py-16 bg-white overflow-hidden relative border-y border-gray-100">
      <div className="absolute inset-y-0 left-0 bg-gradient-to-r from-white via-white/80 to-transparent z-10 pointer-events-none w-16 md:w-32" />
      <div className="absolute inset-y-0 right-0 bg-gradient-to-l from-white via-white/80 to-transparent z-10 pointer-events-none w-16 md:w-32" />

      <div className="container-custom mb-12 relative z-20">
        <motion.div
          initial={isMobile ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          whileInView={isMobile ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h3 className="text-xl md:text-2xl font-semibold text-foreground">
            Trusted by <span className="text-gradient">200+ leading brands</span>
          </h3>
          <p className="mt-2 text-sm md:text-base text-muted-foreground">
            From ambitious startups to national brands and government agencies
          </p>
        </motion.div>
      </div>

      <div className="flex w-full overflow-hidden">
        <motion.div
          className="flex items-center gap-12 md:gap-20 w-max px-4 md:px-8"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            repeat: Infinity,
            ease: "linear",
            duration: isMobile ? 80 : 60, // Slower on mobile to reduce rendering strain
          }}
          whileHover={{ animationPlayState: "paused" }}
        >
          {duplicatedLogos.map((logo, index) => (
            <div
              key={`${logo.id}-${index}`}
              className="relative flex-shrink-0 flex items-center justify-center h-16 md:h-20 w-[120px] md:w-[160px] group cursor-pointer"
            >
              <img
                src={logo.url}
                alt={logo.alt}
                loading="lazy"
                className="max-h-full max-w-full object-contain grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300 group-hover:scale-105 drop-shadow-sm group-hover:drop-shadow-md"
              />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default ClientLogosSlider;
