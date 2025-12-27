import { Image as ImageIcon } from "lucide-react";
import { motion } from "framer-motion";
import ScrollReveal from "@/components/animations/ScrollReveal";

const images = Array.from({ length: 6 }, (_, i) => ({
  id: i + 1,
  alt: `Literary Society event ${i + 1}`,
}));

const GallerySection = () => {
  return (
    <section id="gallery" className="bg-surface py-section">
      <div className="container">

        {/* Heading */}
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <h2 className="font-heading text-3xl font-bold sm:text-4xl">
            Gallery
          </h2>
          <p className="mt-4 text-muted leading-relaxed">
            Moments captured from our literary journey — events, celebrations,
            and the community we’ve built.
          </p>
        </div>

        {/* Grid */}
        <div className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {images.map((image, index) => (
            <ScrollReveal key={image.id} delay={index * 0.1}>
              <motion.div
                className="group aspect-[4/3] rounded-xl border border-border bg-background overflow-hidden cursor-pointer transition-shadow hover:shadow-lg"
                whileHover={{ y: -6, scale: 1.03 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="flex h-full w-full items-center justify-center bg-muted">
                  <motion.div
                    whileHover={{ rotate: 360, scale: 1.15 }}
                    transition={{ duration: 0.6 }}
                  >
                    <ImageIcon className="h-12 w-12 text-muted/40" />
                  </motion.div>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>

        {/* Footer note */}
        <p className="mt-8 text-center text-sm text-muted">
          More photos coming soon. Follow us on social media for updates!
        </p>

      </div>
    </section>
  );
};

export default GallerySection;
