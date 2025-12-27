import { User } from "lucide-react";
import { motion } from "framer-motion";
import ScrollReveal from "@/components/animations/ScrollReveal";

const teamMembers = [
  { name: "Arjun Sharma", role: "President" },
  { name: "Priya Gupta", role: "Vice President" },
  { name: "Rahul Singh", role: "Secretary" },
  { name: "Anjali Verma", role: "Creative Head" },
  { name: "Vikram Kumar", role: "Event Coordinator" },
  { name: "Sneha Patel", role: "Social Media Manager" },
];

const TeamSection = () => {
  return (
    <section id="team" className="bg-surface py-section">
      <div className="container">

        {/* Heading */}
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <h2 className="font-heading text-3xl font-bold sm:text-4xl">
            Our Team
          </h2>
          <p className="mt-4 text-muted leading-relaxed">
            Meet the passionate individuals who guide our literary journey and
            bring our vision to life.
          </p>
        </div>

        {/* Grid */}
        <div className="mx-auto grid max-w-5xl gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {teamMembers.map((member, index) => (
            <ScrollReveal key={member.name} delay={index * 0.1}>
              <motion.div
                className="rounded-xl border border-border bg-background overflow-hidden transition-shadow hover:shadow-lg"
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                {/* Avatar */}
                <div className="flex aspect-square items-center justify-center bg-muted">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                  >
                    <User className="h-20 w-20 text-muted/40" />
                  </motion.div>
                </div>

                {/* Info */}
                <div className="p-6 text-center">
                  <h3 className="mb-1 font-heading text-lg font-semibold">
                    {member.name}
                  </h3>
                  <p className="text-sm text-primary font-medium">
                    {member.role}
                  </p>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>

      </div>
    </section>
  );
};

export default TeamSection;
