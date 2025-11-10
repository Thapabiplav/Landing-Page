import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Music, Users, Star } from "lucide-react";

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const features = [
    {
      icon: Music,
      title: "Live Music",
      description: "Experience the magic of live performance",
    },
    {
      icon: Users,
      title: "First Time Ever",
      description: "Historic concert in Sindhuli",
    },
    {
      icon: Star,
      title: "Top Artists",
      description: "Kuma Sagar & The Khwopa Band",
    },
  ];

  return (
    <section
      id="about"
      ref={ref}
      className="py-20 md:py-32 bg-festival-card relative overflow-hidden"
    >
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-gold bg-clip-text text-transparent">
              About the Event
            </span>
          </h2>
          <div className="max-w-3xl mx-auto">
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-6">
              For the first time ever in Sindhuli,{" "}
              <span className="text-primary font-semibold">Brotherhood Nepal</span>{" "}
              brings{" "}
              <span className="text-secondary font-semibold">
                Kuma Sagar & The Khwopa Band
              </span>{" "}
              live in concert!
            </p>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              Powered by{" "}
              <span className="text-primary font-semibold">NLT Productions</span>{" "}
              and{" "}
              <span className="text-primary font-semibold">SindhuliBazar.com</span>, this is a night you won't want to miss.
            </p>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group"
              >
                <div className="bg-card border  rounded-xl p-8 text-center border-primary transition-all duration-300 hover:shadow-gold h-full">
                  <div className="mb-4 inline-block">
                    <div className="w-16 h-16 bg-gradient-gold rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <Icon className="w-8 h-8 text-primary-foreground" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-foreground group-hover:text-primary transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
