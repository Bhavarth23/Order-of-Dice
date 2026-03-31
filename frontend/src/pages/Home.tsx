import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Seo from "../components/Seo";
import SectionHeader from "../components/ui/SectionHeader";
import { api, CafeItem, EventItem, GameItem } from "../lib/api";

const Home = () => {
  const [events, setEvents] = useState<EventItem[]>([]);
  const [games, setGames] = useState<GameItem[]>([]);
  const [cafes, setCafes] = useState<CafeItem[]>([]);

  useEffect(() => {
    api.events().then((res) => setEvents(res.events.slice(0, 3))).catch(() => setEvents([]));
    api.games().then((res) => setGames(res.games.slice(0, 4))).catch(() => setGames([]));
    api.cafes().then((res) => setCafes(res.cafes.slice(0, 3))).catch(() => setCafes([]));
  }, []);

  return (
    <>
      <Seo
        title="Order of Dice | Board Game Community"
        description="Join Indore's secret society of board game enthusiasts. Discover curated game nights, book seats, and connect with fellow players."
      />
      <section className="section hero-overlay hero-sparkles overflow-hidden">
        <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-start gap-8 px-4 lg:flex-row lg:items-center">
          <div className="flex-1 space-y-6">
            <span className="quest-banner">Indore · Secret Society of Play</span>
            <h1 className="font-display text-4xl leading-tight text-white md:text-5xl lg:text-6xl">
              Order of Dice
            </h1>
            <p className="text-xl text-emberSoft">Roll the Dice. Enter the Order.</p>
            <p className="max-w-xl text-slate-300">
              A premium board game community gathering at partner cafes across Indore. Curated
              games, guided hosts, and unforgettable nights of strategy, mystery, and connection.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link className="btn-primary" to="/auth">
                Join the Order
              </Link>
              <Link className="btn-secondary" to="/events">
                Book a Game Night
              </Link>
            </div>
          </div>
          <div className="glass board-edge dice-corner dashboard-panel relative flex-1 rounded-3xl p-6">
            <div className="grid gap-4 md:grid-cols-2">
              {[
                "Curated weekly game nights",
                "Hosts to guide new players",
                "Exclusive cafe partnerships",
                "Secret society themed perks"
              ].map((item) => (
                <div key={item} className="quest-card">
                  <p className="text-sm text-slate-200">{item}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <div className="quest-card">
                <p className="font-display text-base text-emberSoft">Cafe Tabletop</p>
                <p className="mt-2 text-xs text-slate-400">
                  Replace this panel with a photo of players in a partner cafe.
                </p>
              </div>
              <div className="quest-card border-ember/40 bg-ember/10 text-emberSoft">
                Next ritual begins this weekend. Secure your seat before the table fills.
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="mx-auto max-w-6xl px-4">
          <SectionHeader
            badge="How It Works"
            title="Three steps into the Order"
            description="Discover nights, reserve a seat, and connect with fellow strategists."
          />
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                title: "Discover game nights",
                desc: "Browse curated sessions across Indore's coziest cafes."
              },
              {
                title: "Book a seat",
                desc: "Claim your place at the table with a quick reservation."
              },
              {
                title: "Play & connect",
                desc: "Meet new allies, learn new games, and roll together."
              }
            ].map((step, index) => (
              <div key={step.title} className="card board-edge">
                <p className="text-emberSoft">0{index + 1}</p>
                <h3 className="mt-3 font-display text-xl">{step.title}</h3>
                <p className="mt-2 text-sm text-slate-300">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="mx-auto max-w-6xl px-4">
          <SectionHeader
            badge="Upcoming Events"
            title="Game nights on the horizon"
            description="Reserve your seat at the next gathering of the Order."
          />
          <div className="grid gap-6 md:grid-cols-3">
            {(events.length ? events : fallbackEvents).map((event) => (
              <div key={event.title} className="card">
                <p className="text-sm text-emberSoft">
                  {new Date(event.date).toLocaleDateString("en-IN", {
                    weekday: "short",
                    month: "short",
                    day: "numeric"
                  })}
                </p>
                <h3 className="mt-2 font-display text-xl">{event.title}</h3>
                <p className="mt-2 text-sm text-slate-300">{event.description}</p>
                <div className="mt-4 text-xs text-slate-400">
                  {event.cafe?.name || "Partner cafe"} · {event.timeSlot}
                </div>
                <Link className="btn-secondary mt-4 w-full text-sm" to="/events">
                  Book Seat
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="mx-auto max-w-6xl px-4">
          <SectionHeader
            badge="Featured Games"
            title="Our curated game library"
            description="From strategy classics to party favorites, each game is hosted for all levels."
          />
          <div className="grid gap-6 md:grid-cols-4">
            {(games.length ? games : fallbackGames).map((game) => (
              <div key={game.name} className="card">
                <h3 className="font-display text-lg">{game.name}</h3>
                <p className="mt-2 text-xs text-emberSoft">{game.difficulty}</p>
                <p className="mt-2 text-sm text-slate-300">{game.description}</p>
                <div className="mt-4 text-xs text-slate-400">Players: {game.players}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="mx-auto max-w-6xl px-4">
          <SectionHeader
            badge="Partner Cafes"
            title="Where the Order gathers"
            description="We partner with cafes that value ambience, comfort, and late-night strategy."
          />
          <div className="grid gap-6 md:grid-cols-3">
            {(cafes.length ? cafes : fallbackCafes).map((cafe) => (
              <div key={cafe.name} className="card">
                <h3 className="font-display text-lg">{cafe.name}</h3>
                <p className="mt-2 text-sm text-slate-300">{cafe.description}</p>
                <p className="mt-4 text-xs text-emberSoft">{cafe.location}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-ember/40 bg-ember/10 p-6">
            <div>
              <p className="font-display text-lg">Partner with us</p>
              <p className="text-sm text-slate-300">
                Cafe owner? Let's host signature board game nights together.
              </p>
            </div>
            <Link className="btn-primary text-sm" to="/contact">
              Become a Partner
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

const fallbackEvents: EventItem[] = [
  {
    _id: "1",
    title: "Founders Night: Welcome to the Order",
    description: "Strategy meets social deduction at our flagship gathering.",
    date: new Date().toISOString(),
    timeSlot: "6:00 PM - 9:00 PM",
    maxPlayers: 24,
    cafe: { name: "Midnight Brew", location: "Vijay Nagar" }
  },
  {
    _id: "2",
    title: "Guild Strategy League",
    description: "Deep tactical games with guided hosts.",
    date: new Date().toISOString(),
    timeSlot: "7:00 PM - 10:00 PM",
    maxPlayers: 20,
    cafe: { name: "Dice & Dusk Cafe", location: "Palasia" }
  },
  {
    _id: "3",
    title: "Cozy Cafe Social",
    description: "Light games, warm drinks, and new friendships.",
    date: new Date().toISOString(),
    timeSlot: "5:30 PM - 8:30 PM",
    maxPlayers: 18,
    cafe: { name: "The Ember Table", location: "Bhawarkua" }
  }
];

const fallbackGames: GameItem[] = [
  {
    _id: "1",
    name: "Catan",
    description: "Trade, build, and settle across a legendary island.",
    difficulty: "Intermediate",
    players: "3-4"
  },
  {
    _id: "2",
    name: "Carcassonne",
    description: "Build medieval landscapes with clever tile placement.",
    difficulty: "Beginner",
    players: "2-5"
  },
  {
    _id: "3",
    name: "Ticket to Ride",
    description: "Claim rail routes and build your empire.",
    difficulty: "Beginner",
    players: "2-5"
  },
  {
    _id: "4",
    name: "Codenames",
    description: "Word clues and deduction in a party hit.",
    difficulty: "Beginner",
    players: "4-8"
  }
];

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

export default Home;

