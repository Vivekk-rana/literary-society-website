import { BookHeart, Users, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import ScrollReveal from "@/components/animations/ScrollReveal";

const features = [
  {
    icon: BookHeart,
    title: "Our Vision",
    description:
      "To cultivate a vibrant community of literary enthusiasts who celebrate the written word and foster intellectual discourse.",
  },
  {
    icon: Users,
    title: "Our Mission",
    description:
      "Creating an inclusive space where students explore literature, enhance creativity, and develop critical thinking through engaging activities.",
  },
  {
    icon: Sparkles,
    title: "Our Purpose",
    description:
      "Promoting literary excellence, cultural enrichment, and creative expression through diverse events, discussions, and collaborative initiatives.",
  },
];

const AboutSection = () => {
  return (
    <section id="about" className="bg-surface py-section">
      <div className="container">

        {/* Heading */}
        <ScrollReveal>
          <div className="mx-auto mb-16 max-w-3xl text-center">
            <motion.h2
              className="font-heading text-3xl font-bold sm:text-4xl"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              About Us
            </motion.h2>

            <motion.p
              className="mt-4 text-muted leading-relaxed"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              The Literary Society at BIT Sindri is more than just a club — it is a
              haven for those who find solace in stories, power in poetry, and joy
              in the written word. We bring together passionate minds to celebrate
              literature in all its forms.
            </motion.p>
          </div>
        </ScrollReveal>

        {/* Features */}
        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <ScrollReveal key={feature.title} delay={index * 0.15}>
                <motion.div
                  className="rounded-xl border border-border bg-background p-8 transition-shadow hover:shadow-lg"
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                    <Icon className="h-7 w-7 text-primary" />
                  </div>

                  <h3 className="mb-3 font-heading text-xl font-semibold">
                    {feature.title}
                  </h3>

                  <p className="text-muted leading-relaxed">
                    {feature.description}
                  </p>
                </motion.div>
              </ScrollReveal>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default AboutSection;
