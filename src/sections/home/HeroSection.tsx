import { motion } from "framer-motion";
import Button from "@/ui/Button";
import heroImage from "@/assets/hero-books.jpg";
import AnimatedLogo from "@/components/animations/AnimatedLogo";

const HeroSection = () => {
  const scrollToSection = (id: string) => {
    const el = document.querySelector(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background"
    >
      {/* Background image + overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Literary books background"
          className="h-full w-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
      </div>

      {/* Content */}
      <div className="container relative z-10 py-32 text-center">
        <div className="mx-auto max-w-4xl space-y-6">

          {/* Logo */}
          <motion.div
            className="flex justify-center"
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <AnimatedLogo />
          </motion.div>

          {/* Heading */}
          <motion.h1
            className="font-heading text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Literary Society
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            className="text-lg font-medium text-secondary sm:text-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            BIT Sindri
          </motion.p>

          {/* Description */}
          <motion.p
            className="mx-auto max-w-2xl text-base leading-relaxed text-muted sm:text-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            A sanctuary for words, ideas, and creative minds. We celebrate
            literature, foster thoughtful discussions, and nurture the art of
            expression.
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            className="flex flex-col items-center justify-center gap-4 pt-4 sm:flex-row"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button onClick={() => scrollToSection("#contact")}>
                Join Our Community
              </Button>
            </motion.div>

            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                onClick={() => scrollToSection("#about")}
                className="bg-transparent text-primary border border-primary hover:bg-primary/10"
              >
                Learn More
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Bottom decorative line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-border" />
    </section>
  );
};

export default HeroSection;
