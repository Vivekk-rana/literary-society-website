const AboutSection = () => {
  return (
    <section className="bg-surface">
      <div className="container py-section">
        <h2 className="text-2xl font-heading font-semibold sm:text-3xl">
          About the Society
        </h2>

        <p className="mt-4 max-w-2xl text-muted">
          The Literary Society is a collective of readers, writers, and thinkers
          who believe in the power of language to inspire thought, expression,
          and connection.
        </p>

        <ul className="mt-6 space-y-2 text-muted">
          <li>• Creative writing and expression</li>
          <li>• Reading circles and discussions</li>
          <li>• Debates, talks, and open mics</li>
          <li>• Celebrating literature and ideas</li>
        </ul>
      </div>
    </section>
  );
};

export default AboutSection;
