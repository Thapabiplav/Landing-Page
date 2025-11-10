import { motion } from "framer-motion";
import { Facebook, Instagram, Youtube, Mail } from "lucide-react";

const Footer = () => {
  const socialLinks = [
    { icon: Facebook, href: "https://www.facebook.com/profile.php?id=61563661531647", label: "Facebook" },
  ];

  return (
    <footer className="bg-festival-dark border-t border-border py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl font-bold mb-2"
            >
              <span className="bg-gradient-gold bg-clip-text text-transparent">
                Sindhuli Melody
              </span>
            </motion.h3>
            <p className="text-muted-foreground">
              A Brotherhood Nepal Production
            </p>
          </div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex justify-center gap-6 mb-8"
          >
            {socialLinks.map((social, index) => {
              const Icon = social.icon;
              return (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  aria-label={social.label}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-12 h-12 bg-card border border-border rounded-full flex items-center justify-center hover:border-primary hover:shadow-gold transition-all duration-300"
                >
                  <Icon className="w-5 h-5 text-muted-foreground hover:text-primary transition-colors" />
                </motion.a>
              );
            })}
          </motion.div>

          {/* Credits */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="text-center space-y-4"
          >
            <div className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
              <span>Brotherhood Events & Entertainment</span>
              <span className="text-primary">•</span>
              <span>NLT Productions</span>
            </div>
            
            <div className="text-sm text-muted-foreground">
              Powered by{" "}
              <a
                href="https://sindhulibazar.com"
                className="text-primary hover:underline font-semibold"
                target="_blank"
                rel="noopener noreferrer"
              >
                SindhuliBazar.com
              </a>
            </div>

            <div className="pt-6 border-t border-border text-sm text-muted-foreground">
              © {new Date().getFullYear()} Nepal Leadership Technology. All rights reserved.
            </div>
          </motion.div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
