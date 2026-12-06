
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const { TikTokLiveConnection } = require("tiktok-live-connector");

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: "*" }
});

const PORT = process.env.PORT || 3000;
const TIKTOK_USERNAME = "fadelstats360";

let scores = {};

app.get("/", (req, res) => {
  res.send("FADEL WORLD LIVE fonctionne !");
});

const countries = [
  "senegal", "mali", "guinee", "gambie",
  "cote d'ivoire", "cameroun", "nigeria",
  "maroc", "algerie", "tunisie", "france",
  "belgique", "canada", "etats-unis",
  "bresil", "congo", "ghana", "togo",
  "benin", "niger", "burkina faso",
  "mauritanie", "gabon", "tchad",
  "rdc", "espagne", "italie"
];

const connection = new TikTokLiveConnection(TIKTOK_USERNAME, {});

connection.connect()
  .then(() => console.log("TikTok LIVE connecté !"))
  .catch(err => console.log("Connexion :", err));

connection.on("chat", data => {
  const message = (data.comment || "").toLowerCase().trim();

  const country = countries.find(
    name => message === name
  );

  if (country) {
    scores[country] = (scores[country] || 0) + 1;

    io.emit("scoreUpdate", {
      country,
      points: scores[country],
      scores
    });

    console.log(country, scores[country]);
  }
});

server.listen(PORT, "0.0.0.0", () => {
  console.log("FADEL WORLD LIVE démarré sur", PORT);
});
