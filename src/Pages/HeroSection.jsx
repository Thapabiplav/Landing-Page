import { motion } from "framer-motion";
import { Music, Calendar } from "lucide-react";
import brotherhoodLogo from "../assets/brotherhood-logo.jpg";
import nltLogo from "../assets/nlt-logo.jpg";
import { Button } from "../components/Button";
import CountdownTimer from "../components/CountdownTimer";
import future from "../assets/future.png";
import img from "../assets/img.png";
import { useEffect, useState } from "react";

const HeroSection = () => {
  const [bgImage, setBgImage] = useState(future);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth <= 768) {
        setBgImage(img); // 📱 Mobile image
        setIsMobile(true);
      } else {
        setBgImage(future); // 💻 Desktop image
        setIsMobile(false);
      }
    };

    handleResize(); // Run once on load
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const scrollToTickets = () => {
    document.getElementById("tickets")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      className="relative h-screen flex items-center justify-center overflow-hidden"
      role="banner"
      aria-label="Event Hero Section"
    >
      {/* Background */}
      <motion.div
        className="absolute inset-0 bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${bgImage})`,
          backgroundSize: isMobile ? "contain" : "contain",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          filter: "brightness(0.95)",
          zIndex: 0,
        }}
        animate={{
          scale: [1, 1.08, 1],
          filter: [
            "brightness(0.7) blur(0.5px)",
            "brightness(0.8) blur(0.3px)",
            "brightness(0.7) blur(0.5px)",
          ],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-hero opacity-80" />
      <div className="absolute inset-0 bg-linear-to-b from-black/40 via-transparent to-black/70" />

      {/* Central light beam */}
      <motion.div
        className="absolute top-0 w-[500px] h-full opacity-30 pointer-events-none"
        style={{
          left: "50%",
          transform: "translateX(-50%)",
          background:
            "linear-gradient(180deg, hsla(45, 100%, 60%, 0.4) 0%, transparent 50%)",
          filter: "blur(60px)",
        }}
        animate={{
          opacity: [0.2, 0.4, 0.2],
          scaleX: [0.8, 1, 0.8],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Spotlight */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          background:
            "radial-gradient(ellipse at top, hsla(45, 100%, 50%, 0.3), transparent 60%)",
        }}
      />

      {/* Light rays */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute top-0 w-px h-full opacity-20"
            style={{
              left: `${20 + i * 20}%`,
              background:
                "linear-gradient(to bottom, hsla(45, 100%, 50%, 0.5), transparent)",
            }}
            animate={{
              opacity: [0.1, 0.3, 0.1],
              scaleY: [0.8, 1, 0.8],
            }}
            transition={{
              duration: 3 + i,
              repeat: Infinity,
              delay: i * 0.5,
            }}
          />
        ))}
      </div>

      {/* Music waves */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={`wave-${i}`}
            className="absolute left-0 right-0 h-px opacity-20"
            style={{
              top: `${20 + i * 15}%`,
              background:
                "linear-gradient(90deg, transparent, hsla(45, 100%, 50%, 0.6), transparent)",
            }}
            animate={{
              x: ["-100%", "100%"],
              opacity: [0, 0.3, 0],
            }}
            transition={{
              duration: 4 + i * 0.5,
              repeat: Infinity,
              delay: i * 0.8,
              ease: "linear",
            }}
          />
        ))}
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(150)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-festival-gold"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${1 + Math.random() * 4}px`,
              height: `${1 + Math.random() * 4}px`,
              filter: "blur(1px)",
            }}
            animate={{
              opacity: [0, 0.9, 0],
              y: [-30, -120],
              x: [0, Math.random() * 60 - 30],
              scale: [0.5, 1.2, 0.5],
            }}
            transition={{
              duration: 3 + Math.random() * 5,
              repeat: Infinity,
              delay: Math.random() * 6,
              ease: "easeOut",
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-2 sm:px-3 md:px-4 text-center max-w-5xl flex flex-col justify-center h-full py-0 hero-content-viewport">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, type: "spring", bounce: 0.6 }}
          className="mb-1 sm:mb-2 md:mb-3 lg:mb-4 music-icon-container"
        >
          <Music
            className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 lg:w-20 lg:h-20 xl:w-24 xl:h-24 mx-auto text-festival-gold music-icon-viewport"
            style={{ filter: "drop-shadow(0 0 25px hsl(45 100% 50% / 0.7))" }}
          />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 1.2,
            delay: 0.2,
            type: "spring",
            bounce: 0.3,
          }}
          className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-black mb-1 sm:mb-2 md:mb-3 lg:mb-4 leading-tight px-1 sm:px-2"
          style={{ fontFamily: "'Poppins', sans-serif" }}
        >
          <motion.span
            className="bg-gradient-gold bg-clip-text text-transparent inline-block"
            style={{
              filter:
                "drop-shadow(0 0 35px hsl(45 100% 50% / 0.8)) drop-shadow(0 0 70px hsl(45 100% 50% / 0.4))",
            }}
            animate={{
              textShadow: [
                "0 0 50px hsla(45, 100%, 50%, 0.6), 0 0 100px hsla(45, 100%, 50%, 0.4)",
                "0 0 70px hsla(45, 100%, 50%, 0.9), 0 0 140px hsla(45, 100%, 50%, 0.6)",
                "0 0 50px hsla(45, 100%, 50%, 0.6), 0 0 100px hsla(45, 100%, 50%, 0.4)",
              ],
            }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          >
            SINDHULI MELODY
          </motion.span>
        </motion.h1>

        {/* Subtitle */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5, rotateX: -90 }}
          animate={{ opacity: 1, scale: 1, rotateX: 0 }}
          transition={{ duration: 1, delay: 0.5, type: "spring", bounce: 0.6 }}
          className="mb-1 sm:mb-2 md:mb-3 lg:mb-4 px-1 sm:px-2"
          style={{ perspective: "1000px" }}
        >
          <h2
            className="text-sm sm:text-base md:text-lg lg:text-xl font-bold text-foreground mb-1 tracking-wide"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            Kuma Sagar & The Khwopa Band
          </h2>
          <motion.p
            className="text-xs sm:text-sm md:text-base lg:text-lg text-festival-gold font-semibold"
            animate={{ opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            style={{ textShadow: "0 0 20px hsla(45, 100%, 50%, 0.6)" }}
          >
            Live in Sindhuli
          </motion.p>
        </motion.div>

        {/* Date */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mb-1 sm:mb-2 md:mb-3 lg:mb-4"
        >
          <motion.div
            className="inline-flex items-center gap-2 sm:gap-2 md:gap-3 px-4 sm:px-5 md:px-6 lg:px-8 py-2 sm:py-2.5 md:py-3 lg:py-3.5 rounded-full bg-black/50 backdrop-blur-md border-2 border-festival-gold/40 relative overflow-hidden cursor-default"
            whileHover={{ scale: 1.05 }}
            style={{ boxShadow: "0 4px 20px rgba(255, 179, 0, 0.2)" }}
          >
            <Calendar className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 lg:w-7 lg:h-7 text-festival-gold relative z-10" />
            <span className="font-bold text-sm sm:text-base md:text-lg lg:text-xl text-festival-gold tracking-wider relative z-10">
              12 Mangsir
            </span>
          </motion.div>
        </motion.div>

        {/* Countdown */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="mb-1 sm:mb-2 md:mb-3 lg:mb-4"
        >
          <CountdownTimer />
        </motion.div>

        {/* Logo Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.1, type: "spring", bounce: 0.3 }}
          className="mb-1 sm:mb-2 md:mb-3 lg:mb-4 flex flex-col items-center"
        >
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4, duration: 0.8 }}
            className="text-[10px] sm:text-xs md:text-sm lg:text-base mb-1 sm:mb-2 tracking-widest uppercase font-semibold text-center"
          >
            Powered & Managed By
          </motion.p>

          {/* Logos: always in one line, responsive sizing */}
          <div className="flex flex-row justify-center items-center gap-2 sm:gap-3 md:gap-4 lg:gap-6 xl:gap-8">
            {/* NLT Productions */}
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                duration: 10,
                delay: 1.3,
                type: "spring",
                bounce: 0.5,
              }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="relative bg-black/90 backdrop-blur-md rounded-lg sm:rounded-xl md:rounded-2xl p-1.5 sm:p-2 md:p-3 lg:p-4 overflow-hidden border-2 border-festival-gold/70 logo-container-spaced"
              style={{
                boxShadow:
                  "0 8px 35px rgba(255, 179, 0, 0.3), inset 0 0 25px rgba(255, 179, 0, 0.1)",
              }}
            >
              <motion.div
                className="absolute inset-0 rounded-xl sm:rounded-xl md:rounded-2xl"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, hsl(45 100% 50% / 0.9), transparent)",
                }}
                animate={{ x: ["-200%", "200%"] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
              />
              <img
                src={brotherhoodLogo}
                alt="NLT Productions"
                className="h-full w-full object-cover relative z-10"
                loading="lazy"
              />
            </motion.div>

            {/* Brotherhood */}
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                duration: 10,
                delay: 1.5,
                type: "spring",
                bounce: 0.4,
              }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="relative bg-black/90 backdrop-blur-md rounded-lg sm:rounded-xl md:rounded-2xl p-1.5 sm:p-2 md:p-3 lg:p-4 overflow-hidden border-2 border-festival-gold/70 logo-container-spaced"
              style={{
                boxShadow:
                  "0 8px 35px rgba(255, 179, 0, 0.3), inset 0 0 25px rgba(255, 179, 0, 0.1)",
              }}
            >
              <motion.div
                className="absolute inset-0 rounded-xl sm:rounded-xl md:rounded-2xl"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, hsl(45 100% 50% / 0.6), transparent)",
                }}
                animate={{ x: ["-200%", "200%"] }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "linear",
                  delay: 0.5,
                }}
              />
              <img
                src={nltLogo}
                alt="Brotherhood Events & Entertainment"
                className="h-full w-full object-cover relative z-10"
                loading="lazy"
              />
            </motion.div>
          </div>
        </motion.div>

        {/* CTA Buttons - Always in one row on mobile and desktop */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 2.0 }}
          className="flex flex-row gap-2 sm:gap-3 md:gap-4 justify-center items-center px-2 sm:px-4 buttons-viewport"
        >
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button
              variant="hero"
              size="lg"
              onClick={scrollToTickets}
              className="group px-4 sm:px-5 md:px-6 lg:px-8 xl:px-10 py-2.5 sm:py-3 md:py-3.5 lg:py-4 xl:py-5 text-xs sm:text-sm md:text-base lg:text-lg font-bold button-desktop-visible"
              style={{ boxShadow: "var(--shadow-glow)" }}
            >
              <span>Book Ticket</span>
              <Music className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 lg:w-6 lg:h-6 group-hover:rotate-12 transition-transform" />
            </Button>
          </motion.div>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button
              variant="outline"
              size="lg"
              className="border-2 border-festival-gold text-festival-gold hover:bg-festival-gold hover:text-festival-dark px-4 sm:px-5 md:px-6 lg:px-8 xl:px-10 py-2.5 sm:py-3 md:py-3.5 lg:py-4 xl:py-5 text-xs sm:text-sm md:text-base lg:text-lg font-bold backdrop-blur-md bg-black/40 hover:bg-festival-gold/90 button-desktop-visible"
              onClick={() =>
                document
                  .getElementById("about")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Learn More
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
