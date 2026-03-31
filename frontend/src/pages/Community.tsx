import { useEffect, useState } from "react";
import Seo from "../components/Seo";
import SectionHeader from "../components/ui/SectionHeader";
import StatCard from "../components/ui/StatCard";
import { api, Testimonial } from "../lib/api";

const Community = () => {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [stats, setStats] = useState({ totalBookings: 128, activeMembers: 64 });

  useEffect(() => {
    api.testimonials().then((res) => setTestimonials(res.testimonials)).catch(() => setTestimonials([]));
    api.communityStats()
      .then((res) => setStats(res))
      .catch(() => setStats({ totalBookings: 128, activeMembers: 64 }));
  }, []);

  return (
    <section className="section">
      <Seo
        title="Community | Order of Dice"
        description="See community photos, testimonials, and the most active members of the Order."
      />
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeader
          badge="Community"
          title="The Order’s inner circle"
          description="Photos, testimonials, and the most active members of the guild."
        />
        <div className="grid gap-6 md:grid-cols-3">
          <StatCard value={`${stats.activeMembers}+`} label="Active members" />
          <StatCard value={`${stats.totalBookings}+`} label="Total seats booked" />
          <StatCard value="12" label="Partner cafés" />
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="card">
            <h3 className="font-display text-xl">Community Photos</h3>
            <div className="mt-4 grid grid-cols-3 gap-3">
              {Array.from({ length: 6 }).map((_, index) => (
                <div
                  key={index}
                  className="flex h-24 items-center justify-center rounded-xl border border-white/10 bg-obsidian/60 text-xs text-slate-400"
                >
                  Photo {index + 1}
                </div>
              ))}
            </div>
          </div>
          <div className="card">
            <h3 className="font-display text-xl">Instagram Feed</h3>
            <p className="mt-2 text-sm text-slate-300">
              Latest snapshots from @orderofdice. Replace placeholders with live feed integration.
            </p>
            <div className="mt-4 grid grid-cols-3 gap-3">
              {Array.from({ length: 6 }).map((_, index) => (
                <div
                  key={index}
                  className="flex h-20 items-center justify-center rounded-xl border border-ember/20 bg-ember/10 text-xs text-emberSoft"
                >
                  Post {index + 1}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="card">
            <h3 className="font-display text-xl">Testimonials</h3>
            <div className="mt-4 space-y-4">
              {(testimonials.length ? testimonials : fallbackTestimonials).map((item) => (
                <div key={item._id} className="rounded-2xl border border-white/10 bg-obsidian/60 p-4">
                  <p className="text-sm text-slate-200">“{item.quote}”</p>
                  <p className="mt-2 text-xs text-emberSoft">
                    {item.name} {item.socialHandle ? `• ${item.socialHandle}` : ""}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="card">
            <h3 className="font-display text-xl">Leaderboard</h3>
            <p className="mt-2 text-sm text-slate-300">
              Most active members this month. Earn your place by attending weekly sessions.
            </p>
            <ul className="mt-4 space-y-3 text-sm text-slate-200">
              {leaderboard.map((member) => (
                <li key={member.name} className="flex items-center justify-between">
                  <span>{member.name}</span>
                  <span className="text-emberSoft">{member.points} pts</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

const leaderboard = [
  { name: "Arjun M.", points: 120 },
  { name: "Kavya R.", points: 108 },
  { name: "Yash P.", points: 96 },
  { name: "Sana L.", points: 82 }
];

const fallbackTestimonials: Testimonial[] = [
  {
    _id: "1",
    name: "Aditi S.",
    quote: "Order of Dice feels like stepping into a secret club. The hosts are amazing.",
    socialHandle: "@aditi.plays"
  },
  {
    _id: "2",
    name: "Rohit K.",
    quote: "Great games, great people, and the café vibe is perfect.",
    socialHandle: "@rohitrolls"
  },
  {
    _id: "3",
    name: "Neha M.",
    quote: "I found my weekend ritual here. Book, roll, repeat.",
    socialHandle: "@neha.boarding"
  }
];

export default Community;
