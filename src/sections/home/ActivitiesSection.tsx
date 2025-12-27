import {
  BookOpen,
  MessageCircle,
  Mic,
  PenTool,
  BookMarked,
  Award,
} from "lucide-react";
import { motion } from "framer-motion";
import ScrollReveal from "@/components/animations/ScrollReveal";

const activities = [
  {
    icon: BookOpen,
    title: "Reading Sessions",
    description:
      "Curated book discussions exploring diverse genres and literary movements.",
  },
  {
    icon: MessageCircle,
    title: "Literary Debates",
    description:
      "Engaging debates on themes, authors, and contemporary literary issues.",
  },
  {
    icon: Mic,
    title: "Open Mic Nights",
    description:
      "Platform for poetry recitals, storytelling, and creative performances.",
  },
  {
    icon: PenTool,
    title: "Creative Writing",
    description:
      "Workshops and sessions to hone writing skills across various forms.",
  },
  {
    icon: BookMarked,
    title: "Book Club",
    description:
      "Monthly book selections with thoughtful group discussions and reviews.",
  },
  {
    icon: Award,
    title: "Literary Events",
    description:
      "Organizing competitions, festivals, and cultural literary celebrations.",
  },
];

const ActivitiesSection = () => {
  return (
    <section id="activities" className="bg-background py-section">
      <div className="container">

        {/* Heading */}
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <h2 className="font-heading text-3xl font-bold sm:text-4xl">
            Our Activities
          </h2>
          <p className="mt-4 text-muted leading-relaxed">
            From intimate reading circles to vibrant literary festivals, we offer
            diverse opportunities to engage with literature and express your
            creativity.
          </p>
        </div>

        {/* Grid */}
        <div className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {activities.map((activity, index) => {
            const Icon = activity.icon;

            return (
              <ScrollReveal key={activity.title} delay={index * 0.1}>
                <motion.div
                  className="rounded-xl border border-border bg-surface p-6 transition-shadow hover:shadow-lg"
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>

                  <h3 className="mb-2 font-heading text-lg font-semibold">
                    {activity.title}
                  </h3>

                  <p className="text-sm text-muted leading-relaxed">
                    {activity.description}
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

export default ActivitiesSection;
