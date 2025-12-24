const Footer = () => {
  return (
    <footer className="bg-surface">
      <div className="container py-6 text-sm text-muted">
        © {new Date().getFullYear()} Literary Society. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
