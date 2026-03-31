import { useEffect, useState } from "react";
import Seo from "../components/Seo";
import SectionHeader from "../components/ui/SectionHeader";
import { api, EventItem } from "../lib/api";

const Events = () => {
  const [events, setEvents] = useState<EventItem[]>([]);
  const [message, setMessage] = useState<string>("");

  useEffect(() => {
    api.events().then((res) => setEvents(res.events)).catch(() => setEvents([]));
  }, []);

  const handleBook = async (eventId: string) => {
    setMessage("");
    try {
      await api.createBooking({ eventId, seats: 1 });
      setMessage("Seat reserved. Check your booking history for details.");
    } catch (error) {
      setMessage("Please sign in to book a seat.");
    }
  };

  return (
    <section className="section">
      <Seo
        title="Events | Order of Dice"
        description="Browse upcoming board game nights and reserve your seat at partner cafes."
      />
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeader
          badge="Game Nights"
          title="Upcoming events"
          description="Each session is curated and hosted. Book a seat before the table fills."
        />
        {message && (
          <div className="mb-6 rounded-2xl border border-ember/40 bg-ember/10 p-4 text-sm text-emberSoft">
            {message}
          </div>
        )}
        <div className="grid gap-6 md:grid-cols-2">
          {(events.length ? events : fallbackEvents).map((event, index) => (
            <div key={event._id} className="quest-tile space-y-4">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span className="quest-badge">Event {String(index + 1).padStart(2, "0")}</span>
                <span>
                  {new Date(event.date).toLocaleDateString("en-IN", {
                    weekday: "short",
                    month: "short",
                    day: "numeric"
                  })}
                </span>
              </div>
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>{event.timeSlot}</span>
                <span>Max players: {event.maxPlayers}</span>
              </div>
              <div>
                <h3 className="font-display text-xl">{event.title}</h3>
                <p className="mt-2 text-sm text-slate-300">{event.description}</p>
              </div>
              <div className="grid gap-2 text-xs text-slate-400">
                <p>Location: {event.cafe?.name || "Partner cafe"}</p>
                <p>
                  Featured games:{" "}
                  {event.featuredGames?.length
                    ? event.featuredGames.map((game) => game.name).join(", ")
                    : "Curated mix"}
                </p>
              </div>
              <button className="btn-primary w-full text-sm" onClick={() => handleBook(event._id)}>
                Book Seat
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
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
    cafe: { name: "Midnight Brew", location: "Vijay Nagar" },
    featuredGames: [{ name: "Catan" }, { name: "Codenames" }]
  },
  {
    _id: "2",
    title: "Guild Strategy League",
    description: "Deep tactical games with guided hosts.",
    date: new Date().toISOString(),
    timeSlot: "7:00 PM - 10:00 PM",
    maxPlayers: 20,
    cafe: { name: "Dice & Dusk Cafe", location: "Palasia" },
    featuredGames: [{ name: "Carcassonne" }, { name: "Ticket to Ride" }]
  }
];

export default Events;
