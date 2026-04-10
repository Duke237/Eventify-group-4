import { Mail } from "lucide-react";

const NewsletterStrip = () => (
  <section className="bg-secondary py-10 px-5 md:px-16">
    <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-full bg-secondary-foreground/10 flex items-center justify-center flex-shrink-0">
          <Mail className="w-5 h-5 text-secondary-foreground" />
        </div>
        <div>
          <h3 className="font-heading font-bold text-lg text-secondary-foreground">Subscribe to our Newsletter</h3>
          <p className="text-secondary-foreground/60 text-sm">Receive our weekly newsletter & updates with new events from your favourite organizers & venues.</p>
        </div>
      </div>
      <div className="flex w-full md:w-auto border border-secondary-foreground/20 rounded-lg overflow-hidden">
        <input
          type="email"
          placeholder="Enter your e-mail address"
          className="flex-1 md:w-[280px] px-4 py-3 bg-transparent text-secondary-foreground text-sm placeholder:text-secondary-foreground/40 outline-none border-none"
        />
        <button className="bg-primary text-secondary font-heading font-bold text-sm px-6 py-3 border-none flex-shrink-0 hover:brightness-110 transition-all">
          Subscribe
        </button>
      </div>
    </div>
  </section>
);

export default NewsletterStrip;
