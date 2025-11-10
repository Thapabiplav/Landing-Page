import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { MapPin, Calendar } from "lucide-react";

const VenueSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-20 md:py-32 bg-festival-card relative overflow-hidden">
      {/* Decorative gradient orbs */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-secondary/20 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-4">
            <span className="bg-gradient-gold bg-clip-text text-transparent">
              Venue & Date
            </span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Mark your calendars!
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
          {/* Date Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-card border-2 border-primary rounded-2xl p-8 shadow-gold"
          >
            <div className="flex items-center justify-center mb-6">
              <div className="w-16 h-16 bg-gradient-gold rounded-full flex items-center justify-center">
                <Calendar className="w-8 h-8 text-primary-foreground" />
              </div>
            </div>
            <h3 className="text-3xl font-bold text-center mb-4 bg-gradient-gold bg-clip-text text-transparent">
              Save the Date
            </h3>
            <div className="text-center">
              <p className="text-5xl font-bold text-foreground mb-2">12 Mangsir</p>
              <p className="text-xl text-muted-foreground">November 2025</p>
              <div className="mt-6 pt-6 border-t border-border">
                <p className="text-lg text-muted-foreground">Gates Open: 5:00 PM</p>
                <p className="text-lg text-muted-foreground">Show Starts: 6:30 PM</p>
              </div>
            </div>
          </motion.div>

          {/* Location Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-card border-2 border-secondary rounded-2xl p-8 shadow-gold"
          >
            <div className="flex items-center justify-center mb-6">
              <div className="w-16 h-16 bg-gradient-sunset rounded-full flex items-center justify-center">
                <MapPin className="w-8 h-8 text-primary-foreground" />
              </div>
            </div>
            <h3 className="text-3xl font-bold text-center mb-4 bg-gradient-sunset bg-clip-text text-transparent">
              Location
            </h3>
            <div className="text-center">
              <p className="text-2xl font-bold text-foreground mb-2">Sindhuli</p>
              <p className="text-lg text-muted-foreground mb-6">Central Nepal</p>

              {/* Map embed placeholder */}
              <div className="aspect-video rounded-lg overflow-hidden border border-border bg-muted">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2007.4200234707628!2d85.91174049839476!3d27.212459500000005!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb8dc52aec184b%3A0xdc855d83b4121cc4!2sSindhuli%20Ground!5e1!3m2!1sen!2snp!4v1762681531689!5m2!1sen!2snp"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Sindhuli Location"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default VenueSection;
