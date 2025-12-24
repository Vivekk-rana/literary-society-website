import Button from "@/ui/Button";

const HeroSection = () => {
  return (
    <section className="bg-background">
      <div className="container py-section">
        <h1 className="max-w-3xl text-3xl font-heading font-semibold sm:text-4xl md:text-5xl">
          Literary Society
        </h1>

        <p className="mt-4 max-w-xl text-muted sm:text-lg">
          A space where words find meaning, ideas take form, and stories bring
          people together.
        </p>

        <div className="mt-6">
          <Button>Explore</Button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
