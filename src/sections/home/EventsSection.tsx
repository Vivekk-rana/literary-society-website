const EventsSection = () => {
  return (
    <section className="bg-background">
      <div className="container py-section">
        <h2 className="text-2xl font-heading font-semibold sm:text-3xl">
          Events
        </h2>

        <p className="mt-4 max-w-2xl text-muted">
          The Literary Society regularly organises events that bring together
          students to share ideas, express creativity, and engage in dialogue.
        </p>

        <div className="mt-8 space-y-4">
          <div>
            <h3 className="text-lg font-medium text-text">
              Recent Events
            </h3>
            <ul className="mt-2 space-y-1 text-muted">
              <li>• Poetry and Open Mic Session</li>
              <li>• Debate Competition</li>
              <li>• Creative Writing Workshop</li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-medium text-text">
              Upcoming Events
            </h3>
            <ul className="mt-2 space-y-1 text-muted">
              <li>• Literature Week</li>
              <li>• Guest Talk on Modern Writing</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EventsSection;
