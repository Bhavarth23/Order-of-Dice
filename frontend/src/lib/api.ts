import { getToken } from "./storage";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000/api";

const request = async <T>(path: string, options: RequestInit = {}): Promise<T> => {
  const token = getToken();
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string>)
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.message || "Request failed");
  }

  return response.json();
};

export const api = {
  health: () => request<{ status: string }>("/health"),
  register: (payload: { name: string; email: string; password: string }) =>
    request<{ token: string; user: { name: string; email: string; role?: string } }>("/auth/register", {
      method: "POST",
      body: JSON.stringify(payload)
    }),
  login: (payload: { email: string; password: string }) =>
    request<{ token: string; user: { name: string; email: string; role?: string } }>("/auth/login", {
      method: "POST",
      body: JSON.stringify(payload)
    }),
  events: () => request<{ events: EventItem[] }>("/events"),
  games: () => request<{ games: GameItem[] }>("/games"),
  cafes: () => request<{ cafes: CafeItem[] }>("/cafes"),
  createCafe: (payload: Partial<CafeItem>) =>
    request<{ cafe: CafeItem }>("/cafes", {
      method: "POST",
      body: JSON.stringify(payload)
    }),
  bookings: () => request<{ bookings: BookingItem[] }>("/bookings"),
  createBooking: (payload: { eventId: string; seats: number }) =>
    request<{ booking: BookingItem }>("/bookings", {
      method: "POST",
      body: JSON.stringify(payload)
    }),
  createEvent: (payload: EventInput) =>
    request<{ event: EventItem }>("/events", {
      method: "POST",
      body: JSON.stringify(payload)
    }),
  createGame: (payload: Partial<GameItem>) =>
    request<{ game: GameItem }>("/games", {
      method: "POST",
      body: JSON.stringify(payload)
    }),
  testimonials: () => request<{ testimonials: Testimonial[] }>("/community/testimonials"),
  communityStats: () => request<{ totalBookings: number; activeMembers: number }>(
    "/community/stats"
  )
};

export type EventItem = {
  _id: string;
  title: string;
  description: string;
  date: string;
  timeSlot: string;
  maxPlayers: number;
  cafe?: { name: string; location: string };
  featuredGames?: { _id?: string; name: string }[];
};

export type EventInput = {
  title: string;
  description: string;
  date: string;
  timeSlot: string;
  maxPlayers: number;
  cafe: string;
  featuredGames: string[];
};

export type GameItem = {
  _id: string;
  name: string;
  description: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  players: string;
  playTime?: string;
};

export type CafeItem = {
  _id: string;
  name: string;
  location: string;
  description: string;
};

export type BookingItem = {
  _id: string;
  seats: number;
  status: string;
  event?: {
    title: string;
    date: string;
    timeSlot: string;
    cafe?: { name: string; location: string };
  };
};

export type Testimonial = {
  _id: string;
  name: string;
  quote: string;
  socialHandle?: string;
};

