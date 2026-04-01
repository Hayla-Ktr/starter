// Mini-TP 03 — Plusieurs routes, même réflexe
// Suis les étapes du sujet.md pour compléter ce fichier.
// Tu as déjà écrit ce code 2 fois : essaie de le faire de mémoire !

// Étape 1 : importe les modules http, fs/promises et path
const http = require("http");
const fs = require("fs/promises");
const path = require("path");


// Étape 1 : définis le port
const PORT = 3000;


// Étape 1 : crée les fonctions lireTickets() et lireTechniciens()
async function lireTickets() {
    const cheminFichier = path.join(__dirname, "data", "tickets.json");
    const contenu = await fs.readFile(cheminFichier, "utf8");
    const donnees = JSON.parse(contenu);
    return donnees;
  }
  
  async function lireTechniciens() {
    const cheminFichier = path.join(__dirname, "data", "techniciens.json");
    const contenu = await fs.readFile(cheminFichier, "utf8");
    const donnees = JSON.parse(contenu);
    return donnees;
  }


// Étape 2-5 : crée le serveur avec les 4 routes + 404
const server = http.createServer(async function (req, res) {
  if (req.url === "/") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({
      message: "Serveur de tickets SAV",
      routes: ["/tickets", "/tickets/ouverts", "/tickets/compteur", "/techniciens"]
    }));

  } else if (req.url === "/tickets") {
    try {
      const donnees = await lireTickets();
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify(donnees));
    } catch (erreur) {
      res.writeHead(500, { "Content-Type": "text/plain" });
      res.end("Erreur serveur");
    }
} else if (req.url === "/tickets/ouverts") {
    try {
      const donnees = await lireTickets();
      const ouverts = donnees.tickets.filter(function (ticket) {
        return ticket.statut === "ouvert";
      });
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ tickets: ouverts }));
    } catch (erreur) {
      res.writeHead(500, { "Content-Type": "text/plain" });
      res.end("Erreur serveur");
    }

 } else if (req.url === "/tickets/compteur") {
    try {
      const donnees = await lireTickets();
      const total = donnees.tickets.length;
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ total: total }));
    } catch (erreur) {
      res.writeHead(500, { "Content-Type": "text/plain" });
      res.end("Erreur serveur");
    }

  }
  else if (req.url === "/techniciens") {
    try {
      const donnees = await lireTechniciens();
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify(donnees));
    } catch (erreur) {
      res.writeHead(500, { "Content-Type": "text/plain" });
      res.end("Erreur serveur");
    }

  } else {
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("Page non trouvée");
  }
});

server.listen(PORT, function () {
  console.log("Serveur démarré sur http://localhost:" + PORT);
});
  // Les routes suivantes seront ajoutées ici



// Lance l'écoute du serveur
