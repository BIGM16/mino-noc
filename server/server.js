const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// Permet de servir le frontend
const path = require("path");

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`🚀 Serveur lancé sur http://localhost:${PORT}`);
});

// Servir le dossier client correctement
app.use(express.static(path.join(__dirname, "../client")));

// Connexion client
io.on("connection", (socket) => {
  console.log("✅ Client connecté");

  // Envoi de données simulées toutes les 2 secondes
  setInterval(() => {
    // Données aléatoires simulées
    const disponibilite = Math.random() > 0.1 ? "Disponible" : "Indisponible"; // 90% dispo
    const latence = Math.floor(Math.random() * 150); // ms
    const tauxErreur = parseFloat(Math.random().toFixed(2)); // 0.00 à 0.99
    // Calcul du status basé sur conditions simples
    let status;

    if (disponibilite === "Indisponible") {
      status = "DOWN";
    } else if (latence > 100 || tauxErreur > 0.5) {
      status = "DEGRADED"; // dégradé si latence trop élevée ou trop d'erreurs
    } else {
      status = "UP"; // tout va bien
    }

    const traffic = Math.floor(Math.random() * 1000); // Mbps, pour info

    const data = { traffic, latence, tauxErreur, disponibilite, status };

    socket.emit("networkData", data);
  }, 2000);
});


