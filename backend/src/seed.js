require("dotenv").config();
const connectDb = require("./config/db");
const User = require("./models/User");
const Game = require("./models/Game");
const Cafe = require("./models/Cafe");
const Event = require("./models/Event");
const Testimonial = require("./models/Testimonial");

const seed = async () => {
  await connectDb(process.env.MONGODB_URI);

  await Promise.all([
    User.deleteMany({}),
    Game.deleteMany({}),
    Cafe.deleteMany({}),
    Event.deleteMany({}),
    Testimonial.deleteMany({})
  ]);

  const adminPassword = await User.hashPassword("Admin123!");
  await User.create({
    name: "Order Admin",
    email: "admin@orderofdice.in",
    passwordHash: adminPassword,
    role: "admin"
  });

  const games = await Game.insertMany([
    {
      name: "Catan",
      description: "Trade, build, and settle your way to victory on a legendary island.",
      difficulty: "Intermediate",
      players: "3-4",
      playTime: "60-90 min",
      tags: ["strategy", "trading"]
    },
    {
      name: "Carcassonne",
      description: "Tile-laying strategy with beautiful medieval landscapes.",
      difficulty: "Beginner",
      players: "2-5",
      playTime: "35-45 min",
      tags: ["tile", "family"]
    },
    {
      name: "Ticket to Ride",
      description: "Build your rail empire and claim the routes.",
      difficulty: "Beginner",
      players: "2-5",
      playTime: "45-60 min",
      tags: ["route", "family"]
    },
    {
      name: "Codenames",
      description: "Wordplay and deduction in a fast-paced party favorite.",
      difficulty: "Beginner",
      players: "4-8",
      playTime: "15-20 min",
      tags: ["party", "word"]
    },
    {
      name: "Exploding Kittens",
      description: "Quick, chaotic, and hilarious card game showdowns.",
      difficulty: "Beginner",
      players: "2-5",
      playTime: "15 min",
      tags: ["party", "cards"]
    }
  ]);

  const cafes = await Cafe.insertMany([
    {
      name: "Midnight Brew",
      location: "Vijay Nagar, Indore",
      description: "Low-lit café with signature cold brews and a cozy corner lounge."
    },
    {
      name: "Dice & Dusk Café",
      location: "Palasia, Indore",
      description: "Board game friendly café with private tables and artisanal snacks."
    },
    {
      name: "The Ember Table",
      location: "Bhawarkua, Indore",
      description: "Warm ambience, handcrafted desserts, and a curated game shelf."
    }
  ]);

  const events = await Event.insertMany([
    {
      title: "Founders Night: Welcome to the Order",
      description: "A curated mix of strategy and social deduction games to meet the community.",
      date: new Date(Date.now() + 1000 * 60 * 60 * 24 * 2),
      timeSlot: "6:00 PM - 9:00 PM",
      maxPlayers: 24,
      featuredGames: [games[0]._id, games[3]._id],
      cafe: cafes[0]._id
    },
    {
      title: "Guild Strategy League",
      description: "A deeper dive into tactical games with guided hosts.",
      date: new Date(Date.now() + 1000 * 60 * 60 * 24 * 5),
      timeSlot: "7:00 PM - 10:00 PM",
      maxPlayers: 20,
      featuredGames: [games[0]._id, games[1]._id],
      cafe: cafes[1]._id
    }
  ]);

  await Testimonial.insertMany([
    {
      name: "Aditi S.",
      quote: "Order of Dice feels like stepping into a secret club. The hosts are amazing.",
      socialHandle: "@aditi.plays"
    },
    {
      name: "Rohit K.",
      quote: "Great games, great people, and the café vibe is perfect.",
      socialHandle: "@rohitrolls"
    },
    {
      name: "Neha M.",
      quote: "I found my weekend ritual here. Book, roll, repeat.",
      socialHandle: "@neha.boarding"
    }
  ]);

  console.log("Seed complete:", {
    games: games.length,
    cafes: cafes.length,
    events: events.length,
    admin: "admin@orderofdice.in / Admin123!"
  });
  process.exit(0);
};

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});
