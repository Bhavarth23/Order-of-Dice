import Seo from "../components/Seo";
import SectionHeader from "../components/ui/SectionHeader";

const Contact = () => {
  return (
    <section className="section">
      <Seo
        title="Contact | Order of Dice"
        description="Get in touch for partnerships, bookings, or community questions."
      />
      <div className="mx-auto max-w-5xl px-4">
        <SectionHeader
          badge="Contact"
          title="Send a message to the Order"
          description="Reach out for partnerships, bookings, or community questions."
        />
        <div className="grid gap-8 md:grid-cols-2">
          <div className="card space-y-4">
            <h3 className="font-display text-xl">Contact details</h3>
            <p className="text-sm text-slate-300">Email: hello@orderofdice.in</p>
            <p className="text-sm text-slate-300">Phone: +91 98765 43210</p>
            <p className="text-sm text-slate-300">Instagram: @orderofdice</p>
            <div className="rounded-2xl border border-ember/30 bg-ember/10 p-4 text-sm text-emberSoft">
              Newsletter signup and updates coming soon.
            </div>
          </div>
          <form className="card space-y-4">
            <div>
              <label className="text-sm text-slate-300">Name</label>
              <input
                className="mt-2 w-full rounded-xl border border-white/10 bg-obsidian/60 px-4 py-3 text-sm text-white"
                placeholder="Your name"
              />
            </div>
            <div>
              <label className="text-sm text-slate-300">Email</label>
              <input
                className="mt-2 w-full rounded-xl border border-white/10 bg-obsidian/60 px-4 py-3 text-sm text-white"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label className="text-sm text-slate-300">Message</label>
              <textarea
                className="mt-2 w-full rounded-xl border border-white/10 bg-obsidian/60 px-4 py-3 text-sm text-white"
                rows={5}
                placeholder="Tell us what you need..."
              />
            </div>
            <button className="btn-primary w-full text-sm" type="button">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
