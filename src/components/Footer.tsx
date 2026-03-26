const Footer = () => (
  <footer className="bg-primary py-10 px-5 md:px-16">
    <div className="flex items-center justify-between flex-wrap gap-4">
      <span className="font-display text-secondary text-2xl">Eventify</span>
      <p className="text-ev-lgray text-sm">© {new Date().getFullYear()} Eventify. All rights reserved.</p>
    </div>
  </footer>
);

export default Footer;
