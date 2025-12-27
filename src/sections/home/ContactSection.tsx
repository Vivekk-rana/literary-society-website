import { useState } from "react";
import { Mail, MapPin, Instagram, Facebook } from "lucide-react";
import { motion } from "framer-motion";

import Button from "@/ui/Button";
import ScrollReveal from "@/components/animations/ScrollReveal";

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Temporary UX feedback (no backend yet)
    alert("Message sent! We'll get back to you soon.");

    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="bg-surface py-section">
      <div className="container">
        {/* Heading */}
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <h2 className="font-heading text-3xl font-semibold sm:text-4xl">
            Contact Us
          </h2>
          <p className="mt-4 text-muted">
            Have questions or want to join our literary community? We’d love to
            hear from you.
          </p>
        </div>

        <div className="mx-auto grid max-w-5xl gap-12 md:grid-cols-2">
          {/* Contact Form */}
          <ScrollReveal>
            <motion.div
              className="rounded-xl border border-border bg-background p-8"
              whileHover={{ scale: 1.01 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Name
                  </label>
                  <input
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full rounded-lg border border-border bg-background px-4 py-2 outline-none focus:border-primary"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full rounded-lg border border-border bg-background px-4 py-2 outline-none focus:border-primary"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Message
                  </label>
                  <textarea
                    rows={5}
                    required
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="w-full resize-none rounded-lg border border-border bg-background px-4 py-2 outline-none focus:border-primary"
                  />
                </div>

                <Button type="submit" className="w-full">
                  Send Message
                </Button>
              </form>
            </motion.div>
          </ScrollReveal>

          {/* Contact Info */}
          <ScrollReveal delay={0.2}>
            <div className="space-y-8">
              <div>
                <h3 className="mb-4 text-xl font-semibold">Get in Touch</h3>

                <div className="space-y-4">
                  <div className="flex gap-4">
                    <Mail className="mt-1 h-5 w-5 text-primary" />
                    <div>
                      <p className="text-sm font-medium">Email</p>
                      <p className="text-sm text-muted">
                        literarysociety@bitsindri.ac.in
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <MapPin className="mt-1 h-5 w-5 text-primary" />
                    <div>
                      <p className="text-sm font-medium">Location</p>
                      <p className="text-sm text-muted">
                        BIT Sindri, Dhanbad, Jharkhand
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="mb-4 text-xl font-semibold">Follow Us</h3>
                <div className="flex gap-4">
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    className="rounded-full bg-primary/10 p-3 hover:bg-primary/20"
                  >
                    <Instagram className="h-5 w-5 text-primary" />
                  </a>
                  <a
                    href="https://facebook.com"
                    target="_blank"
                    className="rounded-full bg-primary/10 p-3 hover:bg-primary/20"
                  >
                    <Facebook className="h-5 w-5 text-primary" />
                  </a>
                </div>
              </div>

              <div className="rounded-xl border border-primary/20 bg-primary/5 p-6">
                <h4 className="mb-2 text-lg font-semibold">
                  Join Our Community
                </h4>
                <p className="mb-4 text-sm text-muted">
                  Become part of a vibrant community that celebrates literature,
                  creativity, and ideas.
                </p>
                <Button variant="outline" className="w-full">
                  Membership Information
                </Button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
