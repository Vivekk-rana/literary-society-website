import { Calendar, Clock, MapPin } from "lucide-react";
import { motion } from "framer-motion";
import ScrollReveal from "@/components/animations/ScrollReveal";
import Button from "@/ui/Button";

const EventsSection = () => {
  const upcomingEvents = [
    {
      title: "Annual Literary Fest 2024",
      date: "March 15–17, 2024",
      time: "10:00 AM onwards",
      location: "Main Auditorium, BIT Sindri",
      description:
        "A three-day celebration of literature featuring guest speakers, competitions, and cultural performances.",
    },
    {
      title: "Poetry Open Mic Night",
      date: "February 28, 2024",
      time: "6:00 PM – 8:00 PM",
      location: "Literary Society Hall",
      description:
        "Express yourself through poetry and spoken word in an intimate evening gathering.",
    },
  ];

  const pastEvents = [
    {
      title: "World Book Day Celebration",
      date: "April 23, 2023",
      description:
        "Book exchange, author discussions, and literary quizzes celebrating the joy of reading.",
    },
    {
      title: "Creative Writing Workshop",
      date: "September 15, 2023",
      description:
        "Interactive workshop exploring storytelling and character development.",
    },
  ];

  return (
    <section id="events" className="bg-background py-24">
      <div className="container">
        {/* Heading */}
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <h2 className="font-heading text-3xl font-semibold sm:text-4xl">
            Events
          </h2>
          <p className="mt-4 text-muted">
            Join us in literary celebrations, workshops, and community events.
          </p>
        </div>

        {/* Upcoming Events */}
        <div className="mx-auto mb-20 max-w-5xl">
          <h3 className="mb-8 text-center text-xl font-semibold">
            Upcoming Events
          </h3>

          <div className="grid gap-6 md:grid-cols-2">
            {upcomingEvents.map((event, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
                <motion.div
                  className="rounded-lg border border-border bg-card p-6 shadow-sm"
                  whileHover={{ y: -4 }}
                >
                  <h4 className="mb-4 text-lg font-semibold">
                    {event.title}
                  </h4>

                  <div className="mb-4 space-y-2 text-sm text-muted">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4" />
                      <span>{event.time}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4" />
                      <span>{event.location}</span>
                    </div>
                  </div>

                  <p className="mb-4 text-sm text-muted">
                    {event.description}
                  </p>

                  <Button>
                    Learn More
                  </Button>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>

        {/* Past Events */}
        <div className="mx-auto max-w-5xl">
          <h3 className="mb-8 text-center text-xl font-semibold">
            Past Events
          </h3>

          <div className="grid gap-6 md:grid-cols-2">
            {pastEvents.map((event, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
                <motion.div
                  className="rounded-lg border border-border bg-card p-6 shadow-sm"
                  whileHover={{ y: -3 }}
                >
                  <h4 className="mb-2 font-semibold">{event.title}</h4>
                  <div className="mb-2 flex items-center gap-2 text-sm text-muted">
                    <Calendar className="h-4 w-4" />
                    <span>{event.date}</span>
                  </div>
                  <p className="text-sm text-muted">
                    {event.description}
                  </p>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default EventsSection;
