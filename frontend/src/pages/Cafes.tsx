import { useEffect, useState } from "react";
import Seo from "../components/Seo";
import SectionHeader from "../components/ui/SectionHeader";
import { api, CafeItem } from "../lib/api";

const Cafes = () => {
  const [cafes, setCafes] = useState<CafeItem[]>([]);

  useEffect(() => {
    api.cafes().then((res) => setCafes(res.cafes)).catch(() => setCafes([]));
  }, []);

  return (
    <section className="section">
      <Seo
        title="Partner Cafes | Order of Dice"
        description="Discover cafes hosting Order of Dice game nights and learn how to partner with us."
      />
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeader
          badge="Partner Cafes"
          title="The sanctuaries of the Order"
          description="We partner with cafes that offer ambience, comfort, and the perfect table space."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {(cafes.length ? cafes : fallbackCafes).map((cafe, index) => (
            <div key={cafe.name} className="quest-tile space-y-3">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span className="quest-badge">Cafe {String(index + 1).padStart(2, "0")}</span>
                <span className="text-emberSoft">Host Venue</span>
              </div>
              <h3 className="font-display text-xl">{cafe.name}</h3>
              <p className="text-sm text-slate-300">{cafe.description}</p>
              <p className="text-xs text-emberSoft">{cafe.location}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 rounded-2xl border border-ember/40 bg-ember/10 p-6">
          <h3 className="font-display text-xl text-emberSoft">Partner with us</h3>
          <p className="mt-2 text-sm text-slate-300">
            Cafe owner? Host dedicated board game nights and join our curated network.
          </p>
          <a className="btn-primary mt-4 inline-flex text-sm" href="/contact">
            Partner With Us
          </a>
        </div>
      </div>
    </section>
  );
};

const fallbackCafes: CafeItem[] = [
  {
    _id: "1",
    name: "Midnight Brew",
    location: "Vijay Nagar, Indore",
    description: "Low-lit cafe with signature cold brews and a cozy corner lounge."
  },
  {
    _id: "2",
    name: "Dice & Dusk Cafe",
    location: "Palasia, Indore",
    description: "Board game friendly cafe with private tables and artisanal snacks."
  },
  {
    _id: "3",
    name: "The Ember Table",
    location: "Bhawarkua, Indore",
    description: "Warm ambience, handcrafted desserts, and a curated game shelf."
  }
];

export default Cafes;
