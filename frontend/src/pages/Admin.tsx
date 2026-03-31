import { useEffect, useState } from "react";
import Seo from "../components/Seo";
import SectionHeader from "../components/ui/SectionHeader";
import { api, CafeItem, EventInput, GameItem } from "../lib/api";

const Admin = () => {
  const [cafes, setCafes] = useState<CafeItem[]>([]);
  const [games, setGames] = useState<GameItem[]>([]);
  const [message, setMessage] = useState("");

  const [gameForm, setGameForm] = useState({
    name: "",
    description: "",
    difficulty: "Beginner",
    players: ""
  });

  const [cafeForm, setCafeForm] = useState({
    name: "",
    location: "",
    description: ""
  });

  const [eventForm, setEventForm] = useState<EventInput>({
    title: "",
    description: "",
    date: "",
    timeSlot: "",
    maxPlayers: 16,
    cafe: "",
    featuredGames: [] as string[]
  });

  useEffect(() => {
    api.cafes().then((res) => setCafes(res.cafes)).catch(() => setCafes([]));
    api.games().then((res) => setGames(res.games)).catch(() => setGames([]));
  }, []);

  const handleCreateGame = async () => {
    setMessage("");
    try {
      await api.createGame(gameForm);
      setMessage("Game created.");
      setGameForm({ name: "", description: "", difficulty: "Beginner", players: "" });
      const res = await api.games();
      setGames(res.games);
    } catch (error) {
      setMessage("Failed to create game. Ensure admin access.");
    }
  };

  const handleCreateCafe = async () => {
    setMessage("");
    try {
      await api.createCafe(cafeForm);
      setMessage("Cafe created.");
      setCafeForm({ name: "", location: "", description: "" });
      const res = await api.cafes();
      setCafes(res.cafes);
    } catch (error) {
      setMessage("Failed to create cafe. Ensure admin access.");
    }
  };

  const handleCreateEvent = async () => {
    setMessage("");
    try {
      await api.createEvent({
        ...eventForm,
        date: new Date(eventForm.date).toISOString()
      });
      setMessage("Event created.");
      setEventForm({
        title: "",
        description: "",
        date: "",
        timeSlot: "",
        maxPlayers: 16,
        cafe: "",
        featuredGames: []
      });
    } catch (error) {
      setMessage("Failed to create event. Ensure admin access and valid fields.");
    }
  };

  return (
    <section className="section">
      <Seo
        title="Admin | Order of Dice"
        description="Admin dashboard to manage game nights, cafés, and the game library."
      />
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeader
          badge="Admin Dashboard"
          title="Manage events, games, and cafés"
          description="Admin-only controls to curate the Order’s experiences."
        />
        {message && (
          <div className="mb-6 rounded-2xl border border-ember/40 bg-ember/10 p-4 text-sm text-emberSoft">
            {message}
          </div>
        )}
        <div className="grid gap-6 md:grid-cols-3">
          <div className="card space-y-3">
            <h3 className="font-display text-lg">Add Game</h3>
            <input
              className="w-full rounded-xl border border-white/10 bg-obsidian/60 px-4 py-2 text-sm"
              placeholder="Game name"
              value={gameForm.name}
              onChange={(event) => setGameForm({ ...gameForm, name: event.target.value })}
            />
            <textarea
              className="w-full rounded-xl border border-white/10 bg-obsidian/60 px-4 py-2 text-sm"
              placeholder="Description"
              rows={3}
              value={gameForm.description}
              onChange={(event) => setGameForm({ ...gameForm, description: event.target.value })}
            />
            <select
              className="w-full rounded-xl border border-white/10 bg-obsidian/60 px-4 py-2 text-sm"
              value={gameForm.difficulty}
              onChange={(event) => setGameForm({ ...gameForm, difficulty: event.target.value })}
            >
              <option>Beginner</option>
              <option>Intermediate</option>
              <option>Advanced</option>
            </select>
            <input
              className="w-full rounded-xl border border-white/10 bg-obsidian/60 px-4 py-2 text-sm"
              placeholder="Players (e.g. 2-5)"
              value={gameForm.players}
              onChange={(event) => setGameForm({ ...gameForm, players: event.target.value })}
            />
            <button className="btn-primary w-full text-sm" type="button" onClick={handleCreateGame}>
              Create Game
            </button>
          </div>

          <div className="card space-y-3">
            <h3 className="font-display text-lg">Add Café</h3>
            <input
              className="w-full rounded-xl border border-white/10 bg-obsidian/60 px-4 py-2 text-sm"
              placeholder="Café name"
              value={cafeForm.name}
              onChange={(event) => setCafeForm({ ...cafeForm, name: event.target.value })}
            />
            <input
              className="w-full rounded-xl border border-white/10 bg-obsidian/60 px-4 py-2 text-sm"
              placeholder="Location"
              value={cafeForm.location}
              onChange={(event) => setCafeForm({ ...cafeForm, location: event.target.value })}
            />
            <textarea
              className="w-full rounded-xl border border-white/10 bg-obsidian/60 px-4 py-2 text-sm"
              placeholder="Description"
              rows={3}
              value={cafeForm.description}
              onChange={(event) => setCafeForm({ ...cafeForm, description: event.target.value })}
            />
            <button className="btn-primary w-full text-sm" type="button" onClick={handleCreateCafe}>
              Create Café
            </button>
          </div>

          <div className="card space-y-3">
            <h3 className="font-display text-lg">Add Event</h3>
            <input
              className="w-full rounded-xl border border-white/10 bg-obsidian/60 px-4 py-2 text-sm"
              placeholder="Event title"
              value={eventForm.title}
              onChange={(event) => setEventForm({ ...eventForm, title: event.target.value })}
            />
            <textarea
              className="w-full rounded-xl border border-white/10 bg-obsidian/60 px-4 py-2 text-sm"
              placeholder="Description"
              rows={2}
              value={eventForm.description}
              onChange={(event) => setEventForm({ ...eventForm, description: event.target.value })}
            />
            <input
              type="date"
              className="w-full rounded-xl border border-white/10 bg-obsidian/60 px-4 py-2 text-sm"
              value={eventForm.date}
              onChange={(event) => setEventForm({ ...eventForm, date: event.target.value })}
            />
            <input
              className="w-full rounded-xl border border-white/10 bg-obsidian/60 px-4 py-2 text-sm"
              placeholder="Time slot (e.g. 7 PM - 10 PM)"
              value={eventForm.timeSlot}
              onChange={(event) => setEventForm({ ...eventForm, timeSlot: event.target.value })}
            />
            <input
              type="number"
              className="w-full rounded-xl border border-white/10 bg-obsidian/60 px-4 py-2 text-sm"
              placeholder="Max players"
              value={eventForm.maxPlayers}
              onChange={(event) =>
                setEventForm({ ...eventForm, maxPlayers: Number(event.target.value) })
              }
            />
            <select
              className="w-full rounded-xl border border-white/10 bg-obsidian/60 px-4 py-2 text-sm"
              value={eventForm.cafe}
              onChange={(event) => setEventForm({ ...eventForm, cafe: event.target.value })}
            >
              <option value="">Select café</option>
              {cafes.map((cafe) => (
                <option key={cafe._id} value={cafe._id}>
                  {cafe.name}
                </option>
              ))}
            </select>
            <div className="space-y-2 text-xs text-slate-300">
              <p>Featured games</p>
              <div className="flex flex-wrap gap-2">
                {games.map((game) => (
                  <button
                    key={game._id}
                    type="button"
                    className={`rounded-full border px-3 py-1 ${
                      eventForm.featuredGames.includes(game._id)
                        ? "border-ember text-emberSoft"
                        : "border-white/10 text-slate-300"
                    }`}
                    onClick={() => {
                      const exists = eventForm.featuredGames.includes(game._id);
                      setEventForm({
                        ...eventForm,
                        featuredGames: exists
                          ? eventForm.featuredGames.filter((id) => id !== game._id)
                          : [...eventForm.featuredGames, game._id]
                      });
                    }}
                  >
                    {game.name}
                  </button>
                ))}
              </div>
            </div>
            <button className="btn-primary w-full text-sm" type="button" onClick={handleCreateEvent}>
              Create Event
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Admin;
