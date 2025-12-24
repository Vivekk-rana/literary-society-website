const TeamSection = () => {
  return (
    <section className="bg-surface">
      <div className="container py-section">
        <h2 className="text-2xl font-heading font-semibold sm:text-3xl">
          Our Team
        </h2>

        <p className="mt-4 max-w-2xl text-muted">
          The society is driven by a team of students who manage its activities,
          events, and creative direction.
        </p>

        <ul className="mt-6 space-y-2 text-muted">
          <li>• President</li>
          <li>• Vice President</li>
          <li>• Secretary</li>
          <li>• Joint Secretary</li>
          <li>• Content & Creative Team</li>
        </ul>
      </div>
    </section>
  );
};

export default TeamSection;
