import { useEffect, useState } from "react";
import Seo from "../components/Seo";
import SectionHeader from "../components/ui/SectionHeader";
import { api, GameItem } from "../lib/api";

const Games = () => {
  const [games, setGames] = useState<GameItem[]>([]);

  useEffect(() => {
    api.games().then((res) => setGames(res.games)).catch(() => setGames([]));
  }, []);

  return (
    <section className="section">
      <Seo
        title="Game Library | Order of Dice"
        description="Explore the curated board game library for beginner to advanced players."
      />
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeader
          badge="Game Library"
          title="The Order's curated collection"
          description="From beginner-friendly favorites to advanced tactical legends."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {(games.length ? games : fallbackGames).map((game, index) => (
            <div key={game.name} className="quest-tile">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span className="quest-badge">Game {String(index + 1).padStart(2, "0")}</span>
                <span className="text-emberSoft">{game.difficulty}</span>
              </div>
              <h3 className="mt-4 font-display text-xl">{game.name}</h3>
              <p className="mt-3 text-sm text-slate-300">{game.description}</p>
              <div className="mt-4 flex flex-wrap gap-3 text-xs text-slate-400">
                <span>Players: {game.players}</span>
                {game.playTime && <span>Play time: {game.playTime}</span>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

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
  },
  {
    _id: "5",
    name: "Exploding Kittens",
    description: "Quick, chaotic, and hilarious card game showdowns.",
    difficulty: "Beginner",
    players: "2-5"
  }
];

export default Games;
