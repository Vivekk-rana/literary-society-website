const ContactSection = () => {
  return (
    <section className="bg-background">
      <div className="container py-section">
        <h2 className="text-2xl font-heading font-semibold sm:text-3xl">
          Contact Us
        </h2>

        <p className="mt-4 max-w-2xl text-muted">
          If you’re interested in joining the Literary Society or collaborating
          with us, feel free to reach out.
        </p>

        <div className="mt-6 space-y-2 text-text">
          <p>Email: literarysociety@example.com</p>
          <p>Location: Electrical Department Block</p>
          <p>Follow us on social platforms for updates.</p>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
