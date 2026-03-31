import { useState } from "react";
import Seo from "../components/Seo";
import SectionHeader from "../components/ui/SectionHeader";
import { api } from "../lib/api";
import { setToken, setUser } from "../lib/storage";

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [message, setMessage] = useState("");
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const handleSubmit = async () => {
    setMessage("");
    try {
      if (isLogin) {
        const res = await api.login({ email: form.email, password: form.password });
        setToken(res.token);
        setUser({ name: res.user.name, email: res.user.email, role: res.user.role });
        window.dispatchEvent(new Event("auth-updated"));
        setMessage("Welcome back to the Order.");
      } else {
        const res = await api.register({
          name: form.name,
          email: form.email,
          password: form.password
        });
        setToken(res.token);
        setUser({ name: res.user.name, email: res.user.email, role: res.user.role });
        window.dispatchEvent(new Event("auth-updated"));
        setMessage("You are now part of the Order.");
      }
    } catch (error) {
      setMessage("Authentication failed. Please check your details.");
    }
  };

  return (
    <section className="section">
      <Seo
        title="Member Portal | Order of Dice"
        description="Sign in or join the Order to reserve seats and access exclusive events."
      />
      <div className="mx-auto max-w-4xl px-4">
        <SectionHeader
          badge="Member Portal"
          title={isLogin ? "Enter the Order" : "Join the Order"}
          description="Sign in to book seats and access exclusive community updates."
        />
        <div className="grid gap-8 md:grid-cols-2">
          <div className="card space-y-4">
            <h3 className="font-display text-xl">Member benefits</h3>
            <ul className="space-y-3 text-sm text-slate-300">
              <li>Priority access to game night reservations</li>
              <li>Member-only events and tournaments</li>
              <li>Early access to new board game drops</li>
            </ul>
            <div className="rounded-2xl border border-ember/30 bg-ember/10 p-4 text-xs text-emberSoft">
              Future: membership plans, AI game recommendations, and player matchmaking.
            </div>
          </div>
          <div className="card space-y-4">
            {message && (
              <div className="rounded-2xl border border-ember/40 bg-ember/10 p-3 text-sm text-emberSoft">
                {message}
              </div>
            )}
            {!isLogin && (
              <div>
                <label className="text-sm text-slate-300">Name</label>
                <input
                  className="mt-2 w-full rounded-xl border border-white/10 bg-obsidian/60 px-4 py-3 text-sm text-white"
                  placeholder="Your name"
                  value={form.name}
                  onChange={(event) => setForm({ ...form, name: event.target.value })}
                />
              </div>
            )}
            <div>
              <label className="text-sm text-slate-300">Email</label>
              <input
                className="mt-2 w-full rounded-xl border border-white/10 bg-obsidian/60 px-4 py-3 text-sm text-white"
                placeholder="you@example.com"
                value={form.email}
                onChange={(event) => setForm({ ...form, email: event.target.value })}
              />
            </div>
            <div>
              <label className="text-sm text-slate-300">Password</label>
              <input
                type="password"
                className="mt-2 w-full rounded-xl border border-white/10 bg-obsidian/60 px-4 py-3 text-sm text-white"
                placeholder="********"
                value={form.password}
                onChange={(event) => setForm({ ...form, password: event.target.value })}
              />
            </div>
            <button className="btn-primary w-full text-sm" type="button" onClick={handleSubmit}>
              {isLogin ? "Sign In" : "Create Account"}
            </button>
            <button
              className="btn-secondary w-full text-sm"
              type="button"
              onClick={() => setIsLogin(!isLogin)}
            >
              {isLogin ? "Need an account? Join the Order" : "Already a member? Sign in"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Auth;
