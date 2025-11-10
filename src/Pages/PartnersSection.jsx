import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

const PartnersSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const partners = [
    { name: "Brotherhood Events & Entertainment", role: "Event Organizer" },
    { name: "NLT Productions", role: "Production Partner" },
    { name: "SindhuliBazar.com", role: "Food Partner" },
  ];

  return (
    <section ref={ref} className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-4">
            <span className="bg-gradient-gold bg-clip-text text-transparent">
              Our Partners
            </span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Making this event possible
          </p>
        </motion.div>

        <div className="grid md:grid-cols-1 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {partners.map((partner, index) => (
            <motion.div
              key={partner.name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <div className="bg-card border  rounded-xl p-6 text-center border-primary transition-all duration-300 hover:shadow-gold h-full flex flex-col justify-center">
                <div className="mb-3">
                  <div className="w-20 h-20 mx-auto bg-gradient-gold rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <span className="text-3xl font-bold text-primary-foreground">
                      {partner.name.charAt(0)}
                    </span>
                  </div>
                </div>
                <h3 className="font-bold text-foreground mb-1 group-hover:text-primary transition-colors">
                  {partner.name}
                </h3>
                <p className="text-sm text-muted-foreground">{partner.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;
