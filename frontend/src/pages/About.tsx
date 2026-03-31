import Seo from "../components/Seo";
import SectionHeader from "../components/ui/SectionHeader";

const About = () => {
  return (
    <section className="section">
      <Seo
        title="About | Order of Dice"
        description="Learn the origin story, mission, and vision of Indore's premier board game community."
      />
      <div className="mx-auto max-w-5xl px-4">
        <SectionHeader
          badge="About the Order"
          title="A guild forged in candlelight and cafe glow"
          description="Order of Dice is Indore's secret society for tabletop storytellers, strategists, and curious newcomers."
        />
        <div className="grid gap-8 md:grid-cols-2">
          <div className="card space-y-4">
            <h3 className="font-display text-2xl">The Origin Chronicle</h3>
            <p className="text-sm text-slate-300">
              The Order began as a hidden circle of players who wanted more than a casual cafe
              night. We wanted a ritual - a place where dice rolls felt like oaths, and every table
              became a story.
            </p>
            <p className="text-sm text-slate-300">
              From that circle grew a guild: hosts who guide the uninitiated, veterans who welcome
              new allies, and nights that feel curated, cinematic, and unforgettable.
            </p>
          </div>
          <div className="card space-y-4">
            <h3 className="font-display text-2xl">Mission & Vision</h3>
            <p className="text-sm text-slate-300">
              <span className="text-emberSoft">Mission:</span> Gather people through tabletop play,
              turning every session into a shared legend.
            </p>
            <p className="text-sm text-slate-300">
              <span className="text-emberSoft">Vision:</span> Build Indore's largest board game
              community and inspire future chapters across India.
            </p>
            <p className="text-sm text-slate-300">
              We believe in intentional hosts, cozy sanctuaries, and the power of a well-played
              game.
            </p>
          </div>
        </div>
        <div className="mt-10 rounded-2xl border border-ember/30 bg-ember/10 p-6">
          <p className="font-display text-lg text-emberSoft">Guild Oath</p>
          <p className="mt-2 text-sm text-slate-200">
            "We gather in candlelight and cafe glow. We roll with courage and play with honor. We
            welcome the curious and uphold the Order."
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
