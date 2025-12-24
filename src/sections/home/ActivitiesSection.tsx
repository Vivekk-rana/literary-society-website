const ActivitiesSection = () => {
  return (
    <section className="bg-background">
      <div className="container py-section">
        <h2 className="text-2xl font-heading font-semibold sm:text-3xl">
          Our Activities
        </h2>

        <p className="mt-4 max-w-2xl text-muted">
          We organise a variety of literary and intellectual activities that
          encourage participation, creativity, and dialogue.
        </p>

        <div className="mt-8 space-y-4">
          <div>
            <h3 className="text-lg font-medium text-text">
              Writing Sessions
            </h3>
            <p className="mt-1 text-muted">
              Regular writing practices, prompts, and peer discussions.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-medium text-text">
              Reading Circles
            </h3>
            <p className="mt-1 text-muted">
              Group readings followed by open discussions and interpretations.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-medium text-text">
              Debates & Open Mics
            </h3>
            <p className="mt-1 text-muted">
              Platforms for structured debates, poetry recitals, and spoken word.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ActivitiesSection;
