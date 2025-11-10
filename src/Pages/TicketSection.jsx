import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Ticket } from "lucide-react";
import { Button } from "../components/Button";

const TicketSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const handleBookTicket = () => {
    // You can add the link to Sindhuli Bazar here
    window.open("https://sindhulibazar.com", "_blank");
  };

  return (
    <section
      id="tickets"
      ref={ref}
      className="py-16 md:py-32 bg-gradient-hero relative overflow-hidden"
    >
      {/* Animated background elements */}
      <div className="absolute inset-0">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-primary/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [-20, 20, -20],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center"
        >
          <div className="mb-6">
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="inline-block"
            >
              <Ticket className="w-16 h-16 text-primary mb-4" />
            </motion.div>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-gold bg-clip-text text-transparent">
              Book Ticket
            </span>
          </h2>

          <p className="text-lg sm:text-xl md:text-2xl text-foreground mb-4">
            Be the first to grab your tickets!
          </p>
          <p className="text-base sm:text-lg md:text-lg text-muted-foreground mb-12">
            Tickets are available through Sindhuli Bazar. Book yours today!
          </p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Button
              onClick={handleBookTicket}
              variant="glow"
              size="lg"
              className="h-12 px-8"
            >
              Book Ticket
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default TicketSection;
