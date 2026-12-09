const { espnFetch } = require("../lib/espn");

const COMPETIZIONI = {
  "ita.1": { nome: "Serie A", paese: "Italia" },
  "ita.2": { nome: "Serie B", paese: "Italia" },
  "ita.coppa_italia": { nome: "Coppa Italia", paese: "Italia" },
  "uefa.nations": { nome: "Nations League", paese: "Europa" },
  "ita.nazionale": { nome: "Nazionale Italiana", paese: "Italia" },
  "usa.1": { nome: "MLS", paese: "Stati Uniti d'America" },
  "bel.1": { nome: "Pro League", paese: "Belgio" },
  "arg.1": { nome: "Primera Division", paese: "Argentina" },
  "tur.1": { nome: "Liga Turca", paese: "Turchia" },
  "eng.1": { nome: "Premier League", paese: "Inghilterra" },
  "bra.1": { nome: "Serie A Brasiliana", paese: "Brasile" },
  "esp.1": { nome: "LaLiga", paese: "Spagna" },
  "ger.1": { nome: "Bundesliga", paese: "Germania" },
  "fra.1": { nome: "Ligue 1", paese: "Francia" },
  "ned.1": { nome: "Eredivisie", paese: "Paesi Bassi" },
  "por.1": { nome: "Liga Portugal", paese: "Portogallo" },
  "ksa.1": { nome: "Saudi Pro League", paese: "Arabia Saudita" },
  "uefa.champions": { nome: "Champions League", paese: "Europa" },
  "uefa.europa": { nome: "Europa League", paese: "Europa" },
  "uefa.europa.conf": { nome: "Conference League", paese: "Europa" }
};

function getCompetizione(codice) {
  return COMPETIZIONI[codice] || { nome: codice, paese: null };
}

function getLogo(team) {
  return team?.logo || team?.logos?.[0]?.href || team?.logos?.[0]?.url || null;
}

function getTeam(competitor) {
  if (!competitor) {
    return { id: null, nome: null, abbreviazione: null, logo: null, gol: 0 };
  }
  return {
    id: competitor.team?.id || null,
    nome:
      competitor.team?.displayName ||
      competitor.team?.name ||
      competitor.team?.shortDisplayName ||
      null,
    abbreviazione: competitor.team?.abbreviation || null,
    logo: getLogo(competitor.team),
    gol:
      competitor.score !== undefined && competitor.score !== null
        ? Number(competitor.score)
        : 0
  };
}

function getStato(evento) {
  const status = evento?.status || {};
  const type = status.type || {};
  return {
    nome: type.name || null,
    descrizione: type.description || type.detail || null,
    stato: type.state || null,
    completata: type.completed === true,
    minuto: status.displayClock || null
  };
}

function getLink(evento, tipo) {
  const links = evento?.links || [];
  if (tipo === "partita") {
    return (
      links.find(
        l => Array.isArray(l.rel) && (l.rel.includes("summary") || l.rel.includes("game"))
      )?.href || null
    );
  }
  if (tipo === "statistiche") {
    return (
      links.find(
        l => Array.isArray(l.rel) && (l.rel.includes("stats") || l.rel.includes("statistics"))
      )?.href || null
    );
  }
  return null;
}

// Data e ora in fuso Europe/Rome: "dd/MM/yyyy" e "HH:mm"
function dataOraRoma(iso) {
  const d = new Date(iso);
  if (!iso || isNaN(d)) return { data: null, ora: null };
  const p = {};
  new Intl.DateTimeFormat("it-IT", {
    timeZone: "Europe/Rome",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23"
  })
    .formatToParts(d)
    .forEach(x => { p[x.type] = x.value; });
  return { data: `${p.day}/${p.month}/${p.year}`, ora: `${p.hour}:${p.minute}` };
}

// Oggi in fuso Europe/Rome: "yyyy-MM-dd"
function oggiRoma() {
  return new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Rome" }).format(new Date());
}

module.exports = async (req, res) => {
  try {
    const competizione = req.query.competizione || "ita.1";
    const data = req.query.data || oggiRoma();

    if (!COMPETIZIONI[competizione]) {
      return res.status(400).json({
        success: false,
        errore: "Competizione non supportata",
        competizione,
        competizioni_disponibili: Object.keys(COMPETIZIONI)
      });
    }

    const dataESPN = data.replace(/-/g, "");
    const path = `/${competizione}/scoreboard?dates=${dataESPN}`;
    const risposta = await espnFetch(path);
    const eventi = risposta.events || [];
    const infoCompetizione = getCompetizione(competizione);

    const partite = eventi.map(evento => {
      const gara = evento.competitions?.[0] || {};
      const squadre = gara.competitors || [];
      const casa = squadre.find(s => s.homeAway === "home");
      const trasferta = squadre.find(s => s.homeAway === "away");
      const dataOra = dataOraRoma(evento.date || gara.date);

      return {
        id: evento.id || null,
        data: dataOra.data,
        ora: dataOra.ora,
        dataISO: evento.date || gara.date || null,
        competizione: {
          id: competizione,
          nome: infoCompetizione.nome,
          paese: infoCompetizione.paese
        },
        stato: getStato(evento),
        casa: getTeam(casa),
        trasferta: getTeam(trasferta),
        stadio:
          gara.venue?.fullName ||
          gara.venue?.displayName ||
          evento.venue?.displayName ||
          null,
        nome:
          evento.name ||
          `${trasferta?.team?.displayName || ""} at ${casa?.team?.displayName || ""}`.trim(),
        link: {
          partita:
            getLink(evento, "partita") ||
            `https://www.espn.com/soccer/match/_/gameId/${evento.id}`,
          statistiche:
            getLink(evento, "statistiche") ||
            `https://www.espn.com/soccer/matchstats/_/gameId/${evento.id}`
        }
      };
    });

    return res.status(200).json({
      success: true,
      competizione: {
        id: competizione,
        nome: infoCompetizione.nome,
        paese: infoCompetizione.paese
      },
      data,
      totale: partite.length,
      partite
    });
  } catch (errore) {
    return res.status(500).json({ success: false, errore: errore.message });
  }
};
