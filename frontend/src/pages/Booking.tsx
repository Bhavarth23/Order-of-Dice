import { useEffect, useState } from "react";
import Seo from "../components/Seo";
import SectionHeader from "../components/ui/SectionHeader";
import { api, BookingItem, EventItem } from "../lib/api";
import { getToken } from "../lib/storage";

const Booking = () => {
  const [events, setEvents] = useState<EventItem[]>([]);
  const [bookings, setBookings] = useState<BookingItem[]>([]);
  const [message, setMessage] = useState<string>("");

  const token = getToken();

  useEffect(() => {
    api.events().then((res) => setEvents(res.events)).catch(() => setEvents([]));
  }, []);

  useEffect(() => {
    if (!token) return;
    api.bookings().then((res) => setBookings(res.bookings)).catch(() => setBookings([]));
  }, [token]);

  const handleBook = async (eventId: string) => {
    setMessage("");
    try {
      await api.createBooking({ eventId, seats: 1 });
      setMessage("Seat reserved. See your booking history below.");
      const updated = await api.bookings();
      setBookings(updated.bookings);
    } catch (error) {
      setMessage("Please sign in to book a seat.");
    }
  };

  return (
    <section className="section">
      <Seo
        title="Bookings | Order of Dice"
        description="Book game nights, manage your reservations, and see your history."
      />
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeader
          badge="Booking System"
          title="Reserve your seat"
          description="Sign in, choose a session, and track your bookings in one place."
        />
        {message && (
          <div className="mb-6 rounded-2xl border border-ember/40 bg-ember/10 p-4 text-sm text-emberSoft">
            {message}
          </div>
        )}
        {!token && (
          <div className="mb-6 rounded-2xl border border-white/10 bg-obsidian/60 p-5 text-sm text-slate-300">
            You are not signed in. Visit the Auth page to create an account or log in.
          </div>
        )}
        <div className="grid gap-6 md:grid-cols-2">
          <div className="card space-y-4">
            <h3 className="font-display text-xl">Available game nights</h3>
            <div className="space-y-4">
              {(events.length ? events : fallbackEvents).map((event) => (
                <div key={event._id} className="rounded-2xl border border-white/10 bg-obsidian/60 p-4">
                  <p className="text-xs text-emberSoft">
                    {new Date(event.date).toLocaleDateString("en-IN", {
                      weekday: "short",
                      month: "short",
                      day: "numeric"
                    })}
                    {" · "}
                    {event.timeSlot}
                  </p>
                  <h4 className="mt-2 font-display text-lg">{event.title}</h4>
                  <p className="mt-2 text-sm text-slate-300">{event.cafe?.name}</p>
                  <button className="btn-secondary mt-4 text-sm" onClick={() => handleBook(event._id)}>
                    Book Seat
                  </button>
                </div>
              ))}
            </div>
          </div>
          <div className="card space-y-4">
            <h3 className="font-display text-xl">Booking history</h3>
            {token ? (
              bookings.length ? (
                <div className="space-y-4">
                  {bookings.map((booking) => (
                    <div
                      key={booking._id}
                      className="rounded-2xl border border-white/10 bg-obsidian/60 p-4"
                    >
                      <p className="text-xs text-emberSoft">{booking.status}</p>
                      <p className="mt-2 text-sm text-slate-200">
                        {booking.event?.title || "Upcoming game night"}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        {booking.event?.cafe?.name || "Partner café"}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-slate-300">No bookings yet. Reserve your first seat.</p>
              )
            ) : (
              <p className="text-sm text-slate-300">Sign in to see your booking history.</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

const fallbackEvents: EventItem[] = [
  {
    _id: "1",
    title: "Founders Night: Welcome to the Order",
    description: "",
    date: new Date().toISOString(),
    timeSlot: "6:00 PM - 9:00 PM",
    maxPlayers: 24,
    cafe: { name: "Midnight Brew", location: "Vijay Nagar" }
  }
];

export default Booking;
