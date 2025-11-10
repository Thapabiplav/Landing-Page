import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const CountdownTimer = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    // Event date: 12 Mangsir (approximately November 28, 2025)
    const eventDate = new Date("2025-11-28T18:00:00").getTime();

    const timer = setInterval(() => {
      const now = new Date().getTime();
      const difference = eventDate - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor(
            (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
          ),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000),
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const timeBlocks = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Minutes", value: timeLeft.minutes },
    { label: "Seconds", value: timeLeft.seconds },
  ];

  return (
    <div className="flex gap-1 sm:gap-1.5 md:gap-2 lg:gap-3 justify-center flex-nowrap countdown-container-spaced">
      {timeBlocks.map((block, index) => (
        <motion.div
          key={block.label}
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          whileHover={{ scale: 1.05, y: -5 }}
          transition={{
            type: "spring",
            stiffness: 300,
            damping: 20,
            delay: index * 0.1,
            duration: 0.3,
          }}
          className="flex flex-col items-center group cursor-default"
        >
          <motion.div
            className="relative backdrop-blur-xl rounded-md sm:rounded-lg md:rounded-xl p-1.5 sm:p-2 md:p-2.5 lg:p-3 xl:p-4 min-w-[40px] sm:min-w-[50px] md:min-w-[65px] lg:min-w-[80px] xl:min-w-[90px] overflow-hidden countdown-block-spaced"
            style={{
              background: "rgba(0, 0, 0, 0.5)",
              border: "1px solid rgba(255, 179, 0, 0.4)",
              boxShadow:
                "0 8px 32px 0 rgba(255, 179, 0, 0.2), inset 0 0 20px rgba(255, 179, 0, 0.08)",
            }}
            whileHover={{
              boxShadow:
                "0 8px 40px 0 rgba(255, 179, 0, 0.4), inset 0 0 30px rgba(255, 179, 0, 0.15)",
            }}
          >
            {/* Glow effect on hover */}
            <motion.div className="absolute inset-0 bg-linear-to-br from-festival-gold/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

            {/* Value with slide-up animation on change */}
            <motion.div
              key={block.value}
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 20, opacity: 0 }}
              transition={{
                type: "spring",
                stiffness: 500,
                damping: 30,
              }}
              className="relative text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl font-black bg-gradient-gold bg-clip-text text-transparent countdown-value-spaced"
              style={{
                fontFamily: "'Poppins', sans-serif",
                textShadow: "0 0 15px rgba(255, 179, 0, 0.6)",
                lineHeight: "1",
              }}
            >
              {block.value.toString().padStart(2, "0")}
            </motion.div>
          </motion.div>
          <div className="text-[8px] sm:text-[9px] md:text-[10px] lg:text-xs text-muted-foreground mt-0.5 sm:mt-1 md:mt-1.5 font-semibold uppercase tracking-wider countdown-label-spaced">
            {block.label}
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default CountdownTimer;
