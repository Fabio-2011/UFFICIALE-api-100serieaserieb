const { espnFetch } = require("../lib/espn");

/*
============================================================
API CALCIO 100%SERIEA&SERIEB
API PARTITA

Endpoint:

/api/partita?id=ID_PARTITA&competizione=CODICE_ESPN

Esempio:

/api/partita?id=401874945&competizione=ita.1

============================================================
REGOLA FONDAMENTALE FASE/TURNO

1. PRIMA viene controllata FINESTRE_GIORNATE.
2. Se la data della partita rientra in una finestra,
   viene utilizzato ESCLUSIVAMENTE il faseTurno della finestra.
3. SOLO se nessuna finestra corrisponde, viene utilizzato
   il dato della giornata eventualmente fornito da ESPN.
4. Se anche ESPN non fornisce la giornata:
   faseTurno = "".

============================================================
*/

const COMPETIZIONI = {

  "ita.1": {
    nome: "Serie A",
    paese: "Italia"
  },

  "ita.2": {
    nome: "Serie B",
    paese: "Italia"
  },

  "ita.coppa_italia": {
    nome: "Coppa Italia",
    paese: "Italia"
  },

  "uefa.champions": {
    nome: "Champions League",
    paese: "Europa"
  },

  "uefa.europa": {
    nome: "Europa League",
    paese: "Europa"
  },

  "uefa.europa.conf": {
    nome: "Conference League",
    paese: "Europa"
  },

  "uefa.nations": {
    nome: "Nations League",
    paese: "Europa"
  },

  "fra.1": {
    nome: "Ligue 1",
    paese: "Francia"
  },

  "esp.1": {
    nome: "La Liga",
    paese: "Spagna"
  },

   "tur.1": {
    nome: "Super Liga",
    paese: "Turchia"
  },

   "usa.1": {
    nome: "MLS",
    paese: "Stati Uniti d'America"
  },
   
   "bel.1": {
    nome: "Pro League",
    paese: "Belgio"
  },

   "arg.1": {
    nome: "Primera Division",
    paese: "Argentina"
  },

   "bra.1": {
    nome: "Serie A Brasiliana",
    paese: "Brasile"
  },

  "eng.1": {
    nome: "Premier League",
    paese: "Inghilterra"
  },

  "ksa.1": {
    nome: "Saudi Pro League",
    paese: "Arabia Saudita"
  },

  "por.1": {
    nome: "Liga Portugal",
    paese: "Portogallo"
  },

  "ned.1": {
    nome: "Eredivisie",
    paese: "Paesi Bassi"
  },

  "ger.1": {
    nome: "Bundesliga",
    paese: "Germania"
  }

};


/* =========================
   ALIAS SQUADRE
   ESPN → NOMI PERSONALIZZATI
   VALIDI IN TUTTE LE COMPETIZIONI
========================= */

const ALIAS_SQUADRE = {

  /* =========================
     ITALIA
  ========================= */

  "atalanta": "Atalanta",
  "atalanta bc": "Atalanta",

  "bologna": "Bologna",
  "bologna fc": "Bologna",

  "cagliari": "Cagliari",
  "cagliari calcio": "Cagliari",

  "como": "Como",
  "como 1907": "Como",

  "fiorentina": "Fiorentina",
  "acf fiorentina": "Fiorentina",

  "frosinone": "Frosinone",
  "frosinone calcio": "Frosinone",

  "genoa": "Genoa",
  "genoa cfc": "Genoa",

  "inter": "Inter",
  "inter milan": "Inter",
  "internazionale": "Inter",
  "internazionale milano": "Inter",
  "fc internazionale": "Inter",
  "internazionale fc": "Inter",

  "juventus": "Juventus",
  "juventus fc": "Juventus",
  "juventus turin": "Juventus",

  "lazio": "Lazio",
  "ss lazio": "Lazio",

  "lecce": "Lecce",
  "us lecce": "Lecce",

  "milan": "Milan",
  "ac milan": "Milan",
  "milan ac": "Milan",

  "monza": "Monza",
  "ac monza": "Monza",

  "napoli": "Napoli",
  "ssc napoli": "Napoli",

  "parma": "Parma",
  "parma calcio": "Parma",

  "roma": "Roma",
  "as roma": "Roma",

  "sassuolo": "Sassuolo",
  "us sassuolo": "Sassuolo",

  "torino": "Torino",
  "torino fc": "Torino",

  "udinese": "Udinese",
  "udinese calcio": "Udinese",

  "venezia": "Venezia",
  "venezia fc": "Venezia",

  "arezzo": "Arezzo",
  "ss arezzo": "Arezzo",

  "ascoli": "Ascoli",
  "ascoli calcio": "Ascoli",

  "avellino": "Avellino",
  "us avellino": "Avellino",

  "benevento": "Benevento",
  "benevento calcio": "Benevento",

  "carrarese": "Carrarese",

  "catania": "Catania",
  "catania fc": "Catania",

  "catanzaro": "Catanzaro",
  "us catanzaro": "Catanzaro",

  "cesena": "Cesena",
  "ac cesena": "Cesena",

  "cremonese": "Cremonese",
  "us cremonese": "Cremonese",

  "da definire": "Da Definire",

  "empoli": "Empoli",
  "empoli fc": "Empoli",

  "hellas verona": "Hellas Verona",
  "hellas verona fc": "Hellas Verona",
  "verona": "Hellas Verona",

  "juve stabia": "Juve Stabia",
  "ss juve stabia": "Juve Stabia",

  "mantova": "Mantova",
  "mantova 1911": "Mantova",

  "modena": "Modena",
  "modena fc": "Modena",

  "padova": "Padova",
  "calcio padova": "Padova",

  "palermo": "Palermo",
  "palermo fc": "Palermo",

  "pisa": "Pisa",
  "pisa sc": "Pisa",

  "potenza": "Potenza",
  "potenza calcio": "Potenza",

  "ravenna": "Ravenna",

  "sampdoria": "Sampdoria",
  "uc sampdoria": "Sampdoria",

  "sudtirol": "Sudtirol",
  "fc sudtirol": "Sudtirol",

  "vicenza": "Vicenza",
  "l.r. vicenza": "Vicenza",

  "virtus entella": "Virtus Entella",
  "entella": "Virtus Entella",

  "union brescia": "Union Brescia",

  /* =========================
     SPAGNA
  ========================= */

  "alaves": "Alaves",
  "deportivo alaves": "Alaves",

  "athletic club": "Atletico Bilbao",
  "athletic bilbao": "Atletico Bilbao",

  "atletico bilbao": "Atletico Bilbao",

  "atletico madrid": "Atletico Madrid",
  "club atletico de madrid": "Atletico Madrid",

  "barcelona": "Barcellona",
  "fc barcelona": "Barcellona",

  "betis": "Betis",
  "real betis": "Betis",

  "celta vigo": "Celta Vigo",
  "rc celta": "Celta Vigo",

  "deportivo la coruna": "Deportivo La Coruña",
  "deportivo la coruña": "Deportivo La Coruña",

  "elche": "Elche",
  "elche cf": "Elche",

  "espanyol": "Espanyol",
  "rcd espanyol": "Espanyol",

  "getafe": "Getafe",
  "getafe cf": "Getafe",

  "levante": "Levante",
  "levante ud": "Levante",

  "malaga": "Malaga",
  "malaga cf": "Malaga",

  "osasuna": "Osasuna",
  "ca osasuna": "Osasuna",

  "racing santander": "Racing Santander",
  "real racing club": "Racing Santander",

  "rayo vallecano": "Rayo Vallecano",

  "real madrid": "Real Madrid",

  "real sociedad": "Real Sociedad",

  "sevilla": "Siviglia",
  "sevilla fc": "Siviglia",

  "valencia": "Valencia",
  "valencia cf": "Valencia",

  "villarreal": "Villarreal",
  "villarreal cf": "Villarreal",

  /* =========================
     INGHILTERRA
  ========================= */

  "arsenal": "Arsenal",
  "arsenal fc": "Arsenal",

  "aston villa": "Aston Villa",

  "bournemouth": "Bournemouth",
  "afc bournemouth": "Bournemouth",

  "brentford": "Brentford",
  "brentford fc": "Brentford",

  "brighton": "Brighton",
  "brighton and hove albion": "Brighton",

  "chelsea": "Chelsea",
  "chelsea fc": "Chelsea",

  "coventry city": "Coventry City",
  "coventry city fc": "Coventry City",

  "crystal palace": "Crystal Palace",

  "everton": "Everton",
  "everton fc": "Everton",

  "fulham": "Fulham",
  "fulham fc": "Fulham",

  "hull city": "Hull City",

  "ipswich town": "Ipswich Town",
  "ipswich town fc": "Ipswich Town",

  "leeds": "Leeds",
  "leeds united": "Leeds",

  "liverpool": "Liverpool",
  "liverpool fc": "Liverpool",

  "manchester city": "Manchester City",
  "manchester city fc": "Manchester City",

  "manchester united": "Manchester United",
  "manchester united fc": "Manchester United",

  "newcastle": "Newcastle",
  "newcastle united": "Newcastle",

  "nottingham forest": "Nottingham Forest",

  "sunderland": "Sunderland",
  "sunderland afc": "Sunderland",

  "tottenham": "Tottenham",
  "tottenham hotspur": "Tottenham",

  /* =========================
     GERMANIA
  ========================= */

  "hamburg": "Amburgo",
  "hamburger sv": "Amburgo",

  "augsburg": "Augsburg",
  "fc augsburg": "Augsburg",

  "bayer leverkusen": "Bayer Leverkusen",

  "bayern munich": "Bayern Monaco",
  "bayern munchen": "Bayern Monaco",

  "borussia dortmund": "Borussia Dortmund",

  "borussia monchengladbach": "Borussia Monchengladbach",
  "borussia mönchengladbach": "Borussia Monchengladbach",

  "koln": "Colonia",
  "köln": "Colonia",
  "fc koln": "Colonia",
  "1. fc koln": "Colonia",
  "FC Cologne": "Colonia",

  "elversberg": "Elversberg",
  "sv elversberg": "Elversberg",

  "eintracht frankfurt": "Francoforte",
  "frankfurt": "Francoforte",

  "freiburg": "Friburgo",
  "sc freiburg": "Friburgo",

  "hoffenheim": "Hoffenheim",
  "tsg hoffenheim": "Hoffenheim",

  "rb leipzig": "Lipsia",
  "rasenballsport leipzig": "Lipsia",

  "mainz": "Mainz",
  "mainz 05": "Mainz",

  "schalke": "Schalke 04",
  "schalke 04": "Schalke 04",

  "stuttgart": "Stoccarda",
  "vfb stuttgart": "Stoccarda",

  "union berlin": "Union Berlino",
  "1. fc union berlin": "Union Berlino",

  "werder bremen": "Werder Brema",

  "wolfsburg": "Wolfsburg",
  "vfl wolfsburg": "Wolfsburg",

  /* =========================
     FRANCIA
  ========================= */

  "angers": "Angers",
  "angers sco": "Angers",

  "auxerre": "Auxerre",
  "aj auxerre": "Auxerre",

  "brest": "Brest",
  "stade brestois": "Brest",

  "le havre": "Le Havre",
  "le havre ac": "Le Havre",

  "le mans": "Le Mans",
  "le mans fc": "Le Mans",

  "lens": "Lens",
  "rc lens": "Lens",

  "lille": "Lilla",
  "lille osc": "Lilla",

  "lyon": "Lione",
  "olympique lyonnais": "Lione",

  "lorient": "Lorient",
  "fc lorient": "Lorient",

  "marseille": "Marsiglia",
  "olympique marseille": "Marsiglia",

  "monaco": "Monaco",
  "as monaco": "Monaco",

  "nice": "Nizza",
  "ogc nice": "Nizza",

  "psg": "PSG",
  "paris saint-germain": "PSG",
  "paris saint germain": "PSG",
  "paris saint-germain fc": "PSG",

  "paris fc": "Paris FC",

  "rennes": "Rennes",
  "stade rennais": "Rennes",

  "strasbourg": "Strasburgo",
  "rc strasbourg": "Strasburgo",

  "toulouse": "Tolosa",
  "toulouse fc": "Tolosa",

  "troyes": "Troyes",
  "estac troyes": "Troyes",

  /* =========================
     OLANDA
  ========================= */

  "az": "AZ",
  "az alkmaar": "AZ",

  "ajax": "Ajax",
  "afc ajax": "Ajax",

  "cambuur": "Cambuur",
  "sc cambuur": "Cambuur",

  "den haag": "Den Haag",
  "ado den haag": "Den Haag",

  "excelsior": "Excelsior",
  "excelsior rotterdam": "Excelsior",

  "feyenoord": "Feyenoord",
  "feyenoord rotterdam": "Feyenoord",

  "fortuna sittard": "Fortuna Sittard",

  "go ahead eagles": "Go Ahead Eagles",

  "groningen": "Groningen",
  "fc groningen": "Groningen",

  "heerenveen": "Heerenveen",
  "sc heerenveen": "Heerenveen",

  "nec": "NEC",
  "nec nijmegen": "NEC",

  "psv": "PSV Eindhoven",
  "psv eindhoven": "PSV Eindhoven",

  "sparta rotterdam": "Sparta Rotterdam",

  "telstar": "Telstar",

  "twente": "Twente",
  "fc twente": "Twente",

  "utrecht": "Utrecht",
  "fc utrecht": "Utrecht",

  "willem ii": "Willem II",

  "zwolle": "Zwolle",
  "pec zwolle": "Zwolle",

  /* =========================
     PORTOGALLO
  ========================= */

  "academico de viseu": "Académico de Viseu Futebol Clube",
  "académico de viseu": "Académico de Viseu Futebol Clube",
  "academico viseu": "Académico de Viseu Futebol Clube",

  "arouca": "Arouca",
  "fc arouca": "Arouca",

  "benfica": "Benfica",
  "sl benfica": "Benfica",

  "braga": "Braga",
  "sc braga": "Braga",

  "nacional": "CD Nacional",
  "cd nacional": "CD Nacional",

  "casa pia": "Casa Pia",
  "casa pia ac": "Casa Pia",

  "estoril": "Estoril Praia",
  "estoril praia": "Estoril Praia",

  "estrela amadora": "Estrela Amadora",
  "estrela da amadora": "Estrela Amadora",

  "famalicao": "Famalicão",
  "famalicão": "Famalicão",
  "fc famalicao": "Famalicão",

  "alverca": "Futebol Clube de Alverca",
  "fc alverca": "Futebol Clube de Alverca",
  "futebol clube de alverca": "Futebol Clube de Alverca",

  "gil vicente": "Gil Vicente",
  "gil vicente fc": "Gil Vicente",

  "maritimo": "Marítimo",
  "marítimo": "Marítimo",

  "moreirense": "Moreirense",
  "moreirense fc": "Moreirense",

  "porto": "Porto",
  "fc porto": "Porto",

  "rio ave": "Rio Ave",
  "rio ave fc": "Rio Ave",

  "santa clara": "Santa Clara",
  "cd santa clara": "Santa Clara",

  "sporting": "Sporting Lisbona",
  "sporting cp": "Sporting Lisbona",
  "sporting lisbon": "Sporting Lisbona",
  "sporting lisbona": "Sporting Lisbona",

  "vitoria guimaraes": "Vitoria Guimaraes",
  "vitoria sc": "Vitoria Guimaraes",
  "vitoria de guimaraes": "Vitoria Guimaraes",

  /* =========================
     CHAMPIONS / EUROPA / CONFERENCE
  ========================= */

  "aek athens": "AEK Atene",
  "aek": "AEK Atene",

  "bodø/glimt": "Bodø/Glimt",
  "bodo/glimt": "Bodø/Glimt",

  "club brugge": "Club Brugge",
  "club brugge kv": "Club Brugge",

  "fenerbahce": "Fenerbahce",
  "fenerbahçe": "Fenerbahce",

  "galatasaray": "Galatasaray",

  "lask": "LASK",

  "sturm graz": "Sturm Graz",

  "shakhtar donetsk": "Shakhtar Donetsk",

  "slavia prague": "Slavia Praga",
  "slavia praha": "Slavia Praga",

  "slovan bratislava": "Slovan Bratislava",

  "viking": "Viking",

  "lens": "Lens",

  "anderlecht": "Anderlecht",
  "rsc anderlecht": "Anderlecht",

  "ararat-armenia": "Ararat-Armenia",

  "bournemouth": "Bournemouth",

  "celje": "Celje",

  "celtic": "Celtic",

  "crystal palace": "Crystal Palace",

  "dinamo zagreb": "Dinamo Zagabria",

  "ferencvaros": "Ferencváros",
  "ferencváros": "Ferencváros",

  "hapoel beer sheva": "Hapoel Beer-Sheva",

  "jagiellonia": "Jagiellonia",

  "lech poznan": "Lech Poznań",
  "lech poznań": "Lech Poznań",

  "levski sofia": "Levski Sofia",

  "lillestrom": "Lillestrøm",
  "lillestrøm": "Lillestrøm",

  "nec nijmegen": "NEC",

  "ofi": "OFI Creta",
  "ofi crete": "OFI Creta",

  "olympiacos": "Olympiacos",

  "omonia": "Omonia",

  "salzburg": "Salisburgo",
  "red bull salzburg": "Salisburgo",

  "sparta prague": "Sparta Praga",
  "sparta praha": "Sparta Praga",

  "torreense": "Torreense",

  "union saint-gilloise": "Union Saint-Gilloise",
  "union sg": "Union Saint-Gilloise",

  "viktoria plzen": "Viktoria Plzeň",
  "viktoria plzeň": "Viktoria Plzeň",

  "aarhus": "Aarhus",
  "agf": "Aarhus",

  "borac": "Borac",

  "brann": "Brann",

  "copenhagen": "Copenhagen",
  "fc copenhagen": "Copenhagen",

  "egnatia": "Egnatia",

  "gent": "Gent",
  "kaa gent": "Gent",

  "hajduk split": "Hajduk Spalato",

  "hearts": "Hearts",

  "iberia tbilisi": "Iberia Tbilisi",

  "inter escaldes": "Inter Escaldes",

  "jablonec": "Jablonec",

  "kairat almaty": "Kairat Almaty",

  "kauno zalgiris": "Kauno Žalgiris",
  "kauno žalgiris": "Kauno Žalgiris",

  "kups": "KuPS Kuopio",
  "kups kuopio": "KuPS Kuopio",

  "lincoln red imps": "Lincoln Red Imps",

  "lugano": "Lugano",

  "midtjylland": "Midtjylland",
  "fc midtjylland": "Midtjylland",

  "mjallby": "Mjällby",
  "mjällby": "Mjällby",

  "nordsjaelland": "Nordsjælland",
  "nordsjælland": "Nordsjælland",

  "pafos": "Pafos",

  "panathinaikos": "Panathinaikos",

  "riga": "Riga",

  "sint-truiden": "Sint-Truidense",
  "sint-truidense": "Sint-Truidense",

  "red star belgrade": "Stella Rossa",
  "crvena zvezda": "Stella Rossa",
  "stella rossa": "Stella Rossa",

  "thun": "Thun",

  "trabzonspor": "Trabzonspor",

  "universitatea craiova": "Universitatea Craiova",

  /* =========================
     ARABIA SAUDITA
  ========================= */

  "abha": "Abha Club",
  "abha club": "Abha Club",

  "al ahli": "Al Ahli",
  "al-ahli": "Al Ahli",

  "al diriyah": "Al Diriyah",

  "al ettifaq": "Al Ettifaq",

  "al faisaly": "Al Faisaly",

  "al fateh": "Al Fateh",

  "al fayha": "Al Fayha",

  "al hazem": "Al Hazem",

  "al hilal": "Al Hilal",
  "al hilal saudi": "Al Hilal",
  "al hilal saudi fc": "Al Hilal",

  "al ittihad": "Al Ittihad",
  "al ittihad club": "Al Ittihad",

  "al khaleej": "Al Khaleej",

  "al kholood": "Al Kholood",

  "al nassr": "Al Nassr",
  "al nassr fc": "Al Nassr",

  "al qadisiyah": "Al Qadisiyah",
  "al qadsiah": "Al Qadisiyah",

  "al shabab": "Al Shabab",

  "al taawon": "Al Taawon",
  "al taawoun": "Al Taawon",

  "neom": "Neom SC",
  "neom sc": "Neom SC",

  "riyadh": "Riyadh SC",
  "riyadh sc": "Riyadh SC"
};


/* =========================
   NORMALIZZA CHIAVE
========================= */

function normalizzaChiaveSquadra(nome) {
  return String(nome || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/\./g, "")
    .replace(/\s+/g, " ")
    .trim();
}


/* =========================
   TRADUZIONE / NORMALIZZAZIONE
========================= */

function traduciSquadra(nome) {
  if (!nome) return nome;

  const chiave = normalizzaChiaveSquadra(nome);

  return ALIAS_SQUADRE[chiave] || nome;
}


/* ============================================================
   NORMALIZZAZIONE TESTO
============================================================ */

function normalizzaTesto(testo) {

  if (!testo) {
    return "";
  }

  return String(testo)
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[’']/g, "")
    .replace(/\s+/g, " ");

}


/* ============================================================
   NOME SQUADRA
============================================================ */

function normalizzaNomeSquadra(nome) {

  if (!nome) {
    return null;
  }

  const originale = String(nome).trim();

  const chiave = normalizzaTesto(originale);

  if (ALIAS_SQUADRE[chiave]) {
    return ALIAS_SQUADRE[chiave];
  }

  return originale;

}


/* ============================================================
   COGNOME
============================================================ */

function ultimoCognome(nome) {

  if (!nome) {
    return null;
  }

  const testo = String(nome)
    .trim()
    .replace(/\s+/g, " ");

  if (!testo) {
    return null;
  }

  const parti = testo.split(" ");

  // Un solo termine (es. "Neymar"): lo lascia intero
  if (parti.length === 1) {
    return parti[0];
  }

  const primo = parti.shift();

  // Se è già abbreviato ("L."), lo mantiene; altrimenti prende l'iniziale
  const iniziale = primo.endsWith(".")
    ? primo
    : primo.charAt(0).toUpperCase() + ".";

  return iniziale + " " + parti.join(" ");

}


/* ============================================================
   ATLETA
============================================================ */

function estraiAtleta(obj) {

  if (!obj) {
    return null;
  }

  return (
    obj?.athlete ||
    obj?.player ||
    obj?.participant ||
    obj
  );

}


function nomeCompletoAtleta(atleta) {

  if (!atleta) {
    return null;
  }

  return (
    atleta.displayName ||
    atleta.fullName ||
    atleta.shortName ||
    atleta.name ||
    null
  );

}


function cognomeAtleta(obj) {

  const atleta = estraiAtleta(obj);

  return ultimoCognome(
    nomeCompletoAtleta(atleta)
  );

}


function nomeGiocatore(play) {

  return cognomeAtleta(
    play?.athlete ||
    play?.player ||
    play?.athletesInvolved?.[0] ||
    play?.participants?.[0]?.athlete ||
    play?.participants?.[0]?.player
  );

}


function assistGiocatore(play) {

  return cognomeAtleta(
    play?.assistedBy ||
    play?.assist ||
    play?.assistBy ||
    play?.athletesInvolved?.[1] ||
    play?.participants?.[1]?.athlete ||
    play?.participants?.[1]?.player
  );

}


/* ============================================================
   MINUTO EVENTO
============================================================ */

function minutoEvento(play) {

  if (!play) {
    return null;
  }

  return (
    play.clock?.displayValue ||
    play.clock?.value ||
    play.time?.displayValue ||
    play.time?.value ||
    play.displayClock ||
    play.minute ||
    null
  );

}


/* ============================================================
   SQUADRA EVENTO
============================================================ */

function squadraEvento(play) {

  if (!play) {
    return null;
  }

  const nome =
    play.team?.displayName ||
    play.team?.fullName ||
    play.team?.name ||
    play.team?.shortDisplayName ||
    play.team?.abbreviation ||
    null;

  return normalizzaNomeSquadra(nome);

}


/* ============================================================
   TIPO EVENTO
============================================================ */

function tipoEvento(play) {

  if (!play) {
    return "";
  }

  const testo = String(
    play.type?.text ||
    play.type?.description ||
    play.type?.name ||
    play.type?.id ||
    play.alternativeType?.text ||
    play.text ||
    ""
  ).toLowerCase();

  /*
  START DELAY = GIOCO INTERROTTO
  END DELAY   = GIOCO RIPRESO
  */

  if (
    /start delay/i.test(testo)
  ) {
    return "Gioco interrotto";
  }

  if (
    /end delay/i.test(testo)
  ) {
    return "Gioco ripreso";
  }

  if (
    /drinks break|injury delay|match delayed|game delayed|match interrupted|game interrupted|interruption|interrupted/i.test(testo)
  ) {
    return "Gioco interrotto";
  }

  if (
    /delay over|ready to continue|ready to resume|match resumes|game resumes|match resumed|game resumed|resume|resumed/i.test(testo)
  ) {
    return "Gioco ripreso";
  }

  return testo;
}

/* ============================================================
   TRADUZIONE EVENTI
============================================================ */

function traduciEvento(tipo) {

  if (tipo === null || tipo === undefined) {
    return "";
  }

  const t = String(tipo)
    .trim()
    .toLowerCase();

  if (!t) {
    return "";
  }

  // =========================================================
  // GIOCO INTERROTTO / RIPRESO
  // =========================================================

  if (
    t.includes("start delay") ||
    t.includes("game delay") ||
    t.includes("match delay") ||
    t.includes("game interrupted") ||
    t.includes("match interrupted") ||
    t.includes("interruption") ||
    t.includes("interrupted") ||
    t.includes("injury delay") ||
    t.includes("drinks break")
  ) {
    return "Gioco interrotto";
  }

  if (
    t.includes("end delay") ||
    t.includes("game resumed") ||
    t.includes("match resumed") ||
    t.includes("game resumes") ||
    t.includes("match resumes") ||
    t.includes("resume") ||
    t.includes("resumed") ||
    t.includes("delay over")
  ) {
    return "Gioco ripreso";
  }

  // =========================================================
  // INIZIO / FINE PARTITA
  // =========================================================

  if (
    t === "kickoff" ||
    t.includes("kickoff") ||
    t.includes("match begins") ||
    t.includes("game begins") ||
    t.includes("match started") ||
    t.includes("game started") ||
    t.includes("first half begins") ||
    t.includes("second half begins")
  ) {
    if (
      t.includes("second half")
    ) {
      return "Inizio secondo tempo";
    }

    return "Inizio partita";
  }

  if (
    t.includes("first half ends") ||
    t.includes("end of first half") ||
    t.includes("halftime") ||
    t === "half time" ||
    t.includes("half-time")
  ) {
    return "Fine primo tempo";
  }

  if (
    t.includes("second half ends") ||
    t.includes("end of second half")
  ) {
    return "Fine secondo tempo";
  }

  if (
    t === "full time" ||
    t.includes("full time") ||
    t.includes("match ends") ||
    t.includes("game ends") ||
    t.includes("match ended") ||
    t.includes("game ended")
  ) {
    return "Fine partita";
  }

  // =========================================================
  // GOL
  // =========================================================
  // IMPORTANTE:
  // AUTOGOL DEVE ESSERE CONTROLLATO PRIMA DI "GOAL"
  // =========================================================

  if (
    t.includes("own goal") ||
    t.includes("own-goal") ||
    t.includes("autogoal") ||
    t.includes("autogol")
  ) {
    return "Autogol";
  }

  if (
    t === "goal" ||
    t.includes("goal!") ||
    t.includes("goal ") ||
    t.startsWith("goal") ||
    t.includes("score")
  ) {
    return "Gol";
  }

  // =========================================================
  // RIGORE
  // =========================================================

  if (
    t.includes("penalty shootout") ||
    t.includes("penalty shoot-out") ||
    t.includes("penalty shoot out") ||
    t.includes("shootout") ||
    t.includes("shoot-out") ||
    t.includes("series of penalties") ||
    t.includes("calci di rigore") ||
    t.includes("serie di rigori")
  ) {
    return "Calci di rigore";
  }

  if (
    t === "penalty" ||
    t.startsWith("penalty") ||
    t.includes("penalty kick")
  ) {
    return "Rigore";
  }

  // =========================================================
  // CARTELLINI
  // =========================================================

  if (
    t.includes("yellow card") ||
    t.includes("yellow-card") ||
    t.includes("caution") ||
    t.includes("booked") ||
    t.includes("ammonizione")
  ) {
    return "Ammonizione";
  }

  if (
    t.includes("second yellow") ||
    t.includes("second-yellow") ||
    t.includes("second yellow card")
  ) {
    return "Seconda ammonizione";
  }

  if (
    t.includes("red card") ||
    t.includes("red-card") ||
    t.includes("sent off") ||
    t.includes("sent-off") ||
    t.includes("straight red") ||
    t.includes("espulsione")
  ) {
    return "Espulsione";
  }

  // =========================================================
  // SOSTITUZIONI
  // =========================================================

  if (
    t.includes("substitution") ||
    t.includes("substitute") ||
    t.includes("subbed") ||
    t.includes("entra") ||
    t.includes("sostituzione")
  ) {
    return "Sostituzione";
  }

  // =========================================================
  // INFORTUNI
  // =========================================================

  if (
    t.includes("injury") ||
    t.includes("injured") ||
    t.includes("injury stoppage")
  ) {
    return "Infortunio";
  }

  // =========================================================
  // VAR
  // =========================================================

  if (
    t.includes("var") ||
    t.includes("video review") ||
    t.includes("video assistant referee") ||
    t.includes("review")
  ) {
    return "VAR";
  }

  // =========================================================
  // FUORIGIOCO
  // =========================================================

  if (
    t.includes("offside") ||
    t.includes("offsides") ||
    t.includes("fuorigioco")
  ) {
    return "Fuorigioco";
  }

  // =========================================================
  // CALCI D'ANGOLO
  // =========================================================

  if (
    t.includes("corner") ||
    t.includes("corner kick") ||
    t.includes("calcio d'angolo")
  ) {
    return "Calcio d'angolo";
  }

  // =========================================================
  // PUNIZIONI
  // =========================================================

  if (
    t.includes("free kick") ||
    t.includes("free-kick") ||
    t.includes("punizione")
  ) {
    return "Punizione";
  }

  // =========================================================
  // RIMESSE LATERALI
  // =========================================================

  if (
    t.includes("throw-in") ||
    t.includes("throw in") ||
    t.includes("rimessa laterale")
  ) {
    return "Rimessa laterale";
  }

  // =========================================================
  // RINVIO DAL FONDO
  // =========================================================

  if (
    t.includes("goal kick") ||
    t.includes("goal-kick") ||
    t.includes("rinvio dal fondo")
  ) {
    return "Rinvio dal fondo";
  }

  // =========================================================
  // PALLA AL CENTRO
  // =========================================================

  if (
    t.includes("kick off") ||
    t.includes("kick-off")
  ) {
    return "Calcio d'inizio";
  }

  // =========================================================
  // FINE TEMPO SUPPLEMENTARE
  // =========================================================

  if (
    t.includes("extra time") &&
    (
      t.includes("end") ||
      t.includes("ends") ||
      t.includes("ended")
    )
  ) {
    return "Fine tempi supplementari";
  }

  // =========================================================
  // INIZIO TEMPI SUPPLEMENTARI
  // =========================================================

  if (
    t.includes("extra time") &&
    (
      t.includes("start") ||
      t.includes("begin") ||
      t.includes("begins")
    )
  ) {
    return "Inizio tempi supplementari";
  }

  // =========================================================
  // INTERVALLO TEMPI SUPPLEMENTARI
  // =========================================================

  if (
    t.includes("extra time") &&
    (
      t.includes("half time") ||
      t.includes("halftime") ||
      t.includes("half-time")
    )
  ) {
    return "Intervallo tempi supplementari";
  }

  // =========================================================
  // AMMONIZIONE / FALLI GENERICI
  // =========================================================

  if (
    t === "foul" ||
    t.includes("foul")
  ) {
    return "Fallo";
  }

  // =========================================================
  // MANO
  // =========================================================

  if (
    t.includes("handball") ||
    t.includes("hand ball") ||
    t.includes("mano")
  ) {
    return "Fallo di mano";
  }

  // =========================================================
  // SALVATAGGIO DEL PORTIERE
  // =========================================================

  if (
    t.includes("save") ||
    t.includes("saved")
  ) {
    return "Parata";
  }

  // =========================================================
  // TIRO BLOCCATO
  // =========================================================

  if (
    t.includes("blocked shot") ||
    t.includes("shot blocked") ||
    t.includes("blocked")
  ) {
    return "Tiro bloccato";
  }

  // =========================================================
  // TIRO FUORI
  // =========================================================

  if (
    t.includes("shot off target") ||
    t.includes("shot wide") ||
    t.includes("missed") ||
    t.includes("wide")
  ) {
    return "Tiro fuori";
  }

  // =========================================================
  // TIRO IN PORTA
  // =========================================================

  if (
    t.includes("shot on target") ||
    t.includes("shot on goal") ||
    t.includes("on target")
  ) {
    return "Tiro in porta";
  }

  // =========================================================
  // PALO / TRAVERSA
  // =========================================================

  if (
    t.includes("hit the post") ||
    t.includes("hits the post") ||
    t.includes("post")
  ) {
    return "Palo";
  }

  if (
    t.includes("crossbar") ||
    t.includes("bar")
  ) {
    return "Traversa";
  }

  // =========================================================
  // PARI
  // =========================================================

  if (
    t.includes("equalizer") ||
    t.includes("equaliser")
  ) {
    return "Pareggio";
  }

  // =========================================================
  // ASSIST
  // =========================================================

  if (
    t.includes("assist")
  ) {
    return "Assist";
  }

  // =========================================================
  // RIGORE PARATO
  // =========================================================

  if (
    t.includes("penalty saved") ||
    t.includes("penalty save")
  ) {
    return "Rigore parato";
  }

  // =========================================================
  // RIGORE SBAGLIATO
  // =========================================================

  if (
    t.includes("penalty missed") ||
    t.includes("penalty miss")
  ) {
    return "Rigore sbagliato";
  }

  // =========================================================
  // TECNICI / PAUSE
  // =========================================================

  if (
    t.includes("water break") ||
    t.includes("drinks break")
  ) {
    return "Pausa per rinfrescarsi";
  }

  // =========================================================
  // CASI GIÀ IN ITALIANO
  // =========================================================

  if (
    t === "gol" ||
    t === "autogol" ||
    t === "ammonizione" ||
    t === "espulsione" ||
    t === "sostituzione" ||
    t === "rigore" ||
    t === "calci di rigore" ||
    t === "gioco interrotto" ||
    t === "gioco ripreso" ||
    t === "fine partita" ||
    t === "fine primo tempo" ||
    t === "inizio partita" ||
    t === "inizio secondo tempo" ||
    t === "fuorigioco" ||
    t === "calcio d'angolo" ||
    t === "fallo" ||
    t === "infortunio" ||
    t === "var"
  ) {
    return String(tipo);
  }

  // =========================================================
  // FALLBACK
  // =========================================================
  // Se ESPN manda un tipo che non conosciamo,
  // non inventiamo una traduzione.
  // Manteniamo il testo originale.
  // =========================================================

  return String(tipo);
}

/* ============================================================
   DATI SQUADRA
============================================================ */

function datiSquadra(x) {

  if (!x) {

    return {
      id: null,
      nome: null,
      abbreviazione: null,
      logo: null,
      gol: null
    };

  }

  let gol = null;

  if (
    typeof x.score === "object" &&
    x.score !== null
  ) {

    gol =
      x.score.value ??
      x.score.displayValue ??
      null;

  } else {

    gol =
      x.score ??
      null;

  }

  const numeroGol = Number(gol);

  return {

    id:
      x.team?.id ||
      null,

    nome:
      normalizzaNomeSquadra(
        x.team?.displayName ||
        x.team?.fullName ||
        x.team?.name ||
        null
      ),

    abbreviazione:
      x.team?.abbreviation ||
      x.team?.shortDisplayName ||
      null,

    logo:
      x.team?.logo ||
      x.team?.logos?.[0]?.href ||
      null,

    gol:
      Number.isFinite(numeroGol)
        ? numeroGol
        : null

  };

}


/* ============================================================
   MARCATORI
============================================================ */

function creaMarcatori(plays) {

  if (!Array.isArray(plays)) {
    return [];
  }

  return plays

    .filter(function (p) {

      const tipo = tipoEvento(p);

      return (
        p?.scoringPlay === true ||
        p?.isScoringPlay === true ||
        tipo.includes("goal") ||
        tipo.includes("gol") ||
        tipo.includes("score")
      );

    })

    .map(function (p) {

      const testoRaw = String(
        p?.text ||
        p?.description ||
        p?.type?.text ||
        ""
      ).toLowerCase();

      /*
      AUTOGOL:
      controllato per primo, dato che
      un autogol non deve mai ricevere
      il suffisso (Rig.).
      */

      const autorete =
        testoRaw.includes("own goal") ||
        p?.ownGoal === true ||
        p?.ownGoal === "true" ||
        tipoEvento(p).toLowerCase().includes("own goal");

      /*
      RIGORE:
      solo se non è un autogol.
      */

      const rigore =
        !autorete &&
        (
          testoRaw.includes("penalty") ||
          p?.penaltyKick === true ||
          p?.scoringType?.name === "penalty" ||
          p?.scoringType?.abbreviation === "PK"
        );

      let giocatore =
        nomeGiocatore(p);

      if (giocatore) {

        if (autorete) {

          giocatore =
            giocatore + " (AG.)";

        } else if (rigore) {

          giocatore =
            giocatore + " (Rig.)";

        }

      }

      return {

        minuto:
          minutoEvento(p),

        squadra:
          squadraEvento(p),

        giocatore:
          giocatore

      };

    });

}


/* ============================================================
   CARTELLINI
============================================================ */

function creaCartellini(plays) {

  if (!Array.isArray(plays)) {
    return [];
  }

  return plays

    .filter(function (p) {

      const tipo = tipoEvento(p);

      return (
        tipo.includes("yellow") ||
        tipo.includes("red") ||
        tipo.includes("giallo") ||
        tipo.includes("rosso")
      );

    })

    .map(function (p) {

      const tipo = tipoEvento(p);

      return {

        minuto:
          minutoEvento(p),

        squadra:
          squadraEvento(p),

        giocatore:
          nomeGiocatore(p),

        tipo:
          tipo.includes("red") ||
          tipo.includes("rosso")
            ? "rosso"
            : "giallo"

      };

    });

}


/* ============================================================
   SOSTITUZIONI
============================================================ */

function creaSostituzioni(plays) {

  if (!Array.isArray(plays)) {
    return [];
  }

  const risultati = [];

  for (const p of plays) {

    const tipo = tipoEvento(p);

    const testo = String(
      p?.text ||
      p?.description ||
      p?.type?.text ||
      ""
    ).toLowerCase();

    const eSostituzione =
      tipo.includes("substitution") ||
      tipo.includes("sostituzione") ||
      tipo.includes("sub") ||
      testo.includes("substitution") ||
      testo.includes("sostituzione") ||
      testo.includes("entra") ||
      testo.includes("esce") ||
      testo.includes("replaces") ||
      testo.includes("replaced");

    if (!eSostituzione) {
      continue;
    }

    let entrato =
      p?.substitution?.in ||
      p?.substitution?.entered ||
      p?.substitution?.playerIn ||
      p?.substitution?.incoming ||
      null;

    let uscito =
      p?.substitution?.out ||
      p?.substitution?.exited ||
      p?.substitution?.playerOut ||
      p?.substitution?.outgoing ||
      null;


    if (
      (!entrato || !uscito) &&
      Array.isArray(p?.athletesInvolved)
    ) {

      const lista =
        p.athletesInvolved;

      for (const atleta of lista) {

        const ruolo = String(
          atleta?.role ||
          atleta?.type ||
          atleta?.status ||
          atleta?.substitutionType ||
          ""
        ).toLowerCase();

        if (
          ruolo.includes("in") ||
          ruolo.includes("entered")
        ) {
          entrato = atleta;
        }

        if (
          ruolo.includes("out") ||
          ruolo.includes("exited")
        ) {
          uscito = atleta;
        }

      }

      if (
        (!entrato || !uscito) &&
        lista.length >= 2
      ) {

        if (!entrato) {
          entrato = lista[0];
        }

        if (!uscito) {
          uscito = lista[1];
        }

      }

    }


    if (
      (!entrato || !uscito) &&
      Array.isArray(p?.participants)
    ) {

      const lista =
        p.participants;

      for (const partecipante of lista) {

        const ruolo = String(
          partecipante?.role ||
          partecipante?.type ||
          partecipante?.status ||
          partecipante?.substitutionType ||
          ""
        ).toLowerCase();

        if (
          ruolo.includes("in") ||
          ruolo.includes("entered")
        ) {
          entrato = partecipante;
        }

        if (
          ruolo.includes("out") ||
          ruolo.includes("exited")
        ) {
          uscito = partecipante;
        }

      }

      if (
        (!entrato || !uscito) &&
        lista.length >= 2
      ) {

        if (!entrato) {
          entrato = lista[0];
        }

        if (!uscito) {
          uscito = lista[1];
        }

      }

    }


    risultati.push({

      minuto:
        minutoEvento(p),

      squadra:
        squadraEvento(p),

      entra:
        cognomeAtleta(entrato),

      esce:
        cognomeAtleta(uscito)

    });

  }

  return risultati;

}


/* ============================================================
   ARBITRI
============================================================ */

function puliviNomeArbitro(nome) {

  if (!nome) {
    return null;
  }

  let testo = String(nome);

  testo = testo
    .replace(/\(.*?\)/g, " ")
    .replace(/\[.*?\]/g, " ")
    .replace(/[0-9]/g, " ")
    .replace(/[_#*]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  if (!testo) {
    return null;
  }

  return testo;

}


function nomeUfficiale(ufficiale) {

  return (
    ufficiale?.displayName ||
    ufficiale?.fullName ||
    ufficiale?.name ||
    ufficiale?.athlete?.displayName ||
    ufficiale?.athlete?.fullName ||
    null
  );

}


function ruoloUfficiale(ufficiale) {

  /*
  In ESPN "position" può essere una stringa oppure
  un oggetto { name, displayName }: gestiamo entrambi.
  */

  const pos = ufficiale?.position;

  const candidati = [
    typeof pos === "string" ? pos : null,
    pos?.displayName,
    pos?.name,
    ufficiale?.role,
    ufficiale?.type?.text,
    ufficiale?.type?.name
  ];

  return candidati
    .filter(Boolean)
    .join(" ")
    .toLowerCase();

}


function creaArbitri(data, competition) {

  const ufficiali =
    data?.gameInfo?.officials ||
    competition?.officials ||
    data?.officials ||
    data?.header?.competitions?.[0]?.officials ||
    [];

  const risultati = {

    arbitro: null,
    assistente1: null,
    assistente2: null,
    quartoUfficiale: null,
    var: null,
    avar: null

  };

  if (!Array.isArray(ufficiali) || ufficiali.length === 0) {
    return risultati;
  }

  /*
  Ruoli da escludere: assistenti, quarto uomo, VAR, AVAR.
  */

  const nonArbitro = [
    "assistant",
    "assistente",
    "fourth",
    "4th",
    "quarto",
    "var",
    "video",
    "avar"
  ];

  /*
  1) Cerca chi ha ruolo "referee" / "arbitro"
     escludendo tutti gli altri ufficiali.
  */

  let scelto = ufficiali.find(u => {

    const ruolo = ruoloUfficiale(u);

    if (!ruolo || !nomeUfficiale(u)) {
      return false;
    }

    const eArbitro =
      ruolo.includes("referee") ||
      ruolo.includes("arbitro");

    const escluso = nonArbitro.some(
      parola => ruolo.includes(parola)
    );

    return eArbitro && !escluso;

  });

  /*
  2) Fallback: ufficiale con order = 1,
     poi il primo della lista.
  */

  if (!scelto) {

    scelto =
      ufficiali.find(
        u => Number(u?.order) === 1 && nomeUfficiale(u)
      ) ||
      ufficiali.find(u => nomeUfficiale(u)) ||
      null;

  }

  risultati.arbitro = puliviNomeArbitro(
    nomeUfficiale(scelto)
  );

  return risultati;

}

/* ============================================================
   STATO
============================================================ */

function traduciStato(stato) {

  if (!stato) {
    return "In programma";
  }

  if (
    stato.completed === true ||
    stato.completata === true
  ) {
    return "Finita";
  }

  const nome =
    String(stato.name || "")
      .toLowerCase();

  const descrizione =
    String(stato.description || "")
      .toLowerCase();

  const statoInterno =
    String(stato.state || "")
      .toLowerCase();


  if (
    statoInterno === "in" ||
    statoInterno === "live" ||
    statoInterno === "inprogress" ||
    nome.includes("progress") ||
    nome.includes("live") ||
    descrizione.includes("live") ||
    descrizione.includes("progress")
  ) {

    return "Live";

  }


  if (
    statoInterno === "post" ||
    nome.includes("final") ||
    nome.includes("post") ||
    descrizione.includes("final")
  ) {

    return "Finita";

  }


  if (
    nome.includes("postponed") ||
    nome.includes("posticip") ||
    descrizione.includes("postponed") ||
    descrizione.includes("posticip")
  ) {

    return "Posticipata";

  }


  if (
    nome.includes("canceled") ||
    nome.includes("cancelled") ||
    descrizione.includes("canceled") ||
    descrizione.includes("cancelled")
  ) {

    return "Annullata";

  }

  return "In programma";

}


/* ============================================================
   DATA E ORA ITALIANA
============================================================ */

function convertiDataOraItaliana(valore) {

  if (!valore) {

    return {
      data: "",
      ora: ""
    };

  }

  try {

    const data =
      new Date(valore);

    if (isNaN(data.getTime())) {

      return {
        data: "",
        ora: ""
      };

    }

    return {

      data:
        new Intl.DateTimeFormat(
          "it-IT",
          {
            timeZone: "Europe/Rome",
            day: "2-digit",
            month: "2-digit",
            year: "numeric"
          }
        ).format(data),

      ora:
        new Intl.DateTimeFormat(
          "it-IT",
          {
            timeZone: "Europe/Rome",
            hour: "2-digit",
            minute: "2-digit",
            hour12: false
          }
        ).format(data)

    };

  }

  catch (errore) {

    return {
      data: "",
      ora: ""
    };

  }

}


/* ============================================================
   DATA ISO ITALIANA
   Necessaria per controllare le finestre.
============================================================ */

function dataISOItalia(valore) {

  if (!valore) {
    return null;
  }

  try {

    const data =
      new Date(valore);

    if (isNaN(data.getTime())) {
      return null;
    }

    const parti =
      new Intl.DateTimeFormat(
        "en-CA",
        {
          timeZone: "Europe/Rome",
          year: "numeric",
          month: "2-digit",
          day: "2-digit"
        }
      ).formatToParts(data);

    const m = {};

    for (const parte of parti) {
      if (parte.type !== "literal") {
        m[parte.type] = parte.value;
      }
    }

    if (
      !m.year ||
      !m.month ||
      !m.day
    ) {
      return null;
    }

    return (
      m.year +
      "-" +
      m.month +
      "-" +
      m.day
    );

  }

  catch (errore) {

    return null;

  }

}


/* ============================================================
   FINESTRE GIORNATE
============================================================ */

const FINESTRE_GIORNATE = {


  /* =========================
     SERIE A
  ========================= */

  "ita.1": [

    { inizio:"2026-08-20", fine:"2026-08-25", faseTurno:"Giornata 1" },
    { inizio:"2026-08-27", fine:"2026-09-01", faseTurno:"Giornata 2" },
    { inizio:"2026-09-03", fine:"2026-09-08", faseTurno:"Giornata 3" },
    { inizio:"2026-09-10", fine:"2026-09-15", faseTurno:"Giornata 4" },
    { inizio:"2026-09-17", fine:"2026-09-22", faseTurno:"Giornata 5" },
    { inizio:"2026-10-08", fine:"2026-10-13", faseTurno:"Giornata 6" },
    { inizio:"2026-10-15", fine:"2026-10-20", faseTurno:"Giornata 7" },
    { inizio:"2026-10-22", fine:"2026-10-26", faseTurno:"Giornata 8" },
    { inizio:"2026-10-27", fine:"2026-10-30", faseTurno:"Giornata 9" },
    { inizio:"2026-10-31", fine:"2026-11-03", faseTurno:"Giornata 10" },
    { inizio:"2026-11-05", fine:"2026-11-10", faseTurno:"Giornata 11" },
    { inizio:"2026-11-19", fine:"2026-11-24", faseTurno:"Giornata 12" },
    { inizio:"2026-11-26", fine:"2026-12-01", faseTurno:"Giornata 13" },
    { inizio:"2026-12-03", fine:"2026-12-08", faseTurno:"Giornata 14" },
    { inizio:"2026-12-10", fine:"2026-12-15", faseTurno:"Giornata 15" },
    { inizio:"2026-12-17", fine:"2026-12-22", faseTurno:"Giornata 16" },
    { inizio:"2026-12-31", fine:"2027-01-05", faseTurno:"Giornata 17" },
    { inizio:"2027-01-06", fine:"2027-01-09", faseTurno:"Giornata 18" },
    { inizio:"2027-01-10", fine:"2027-01-12", faseTurno:"Giornata 19" },
    { inizio:"2027-01-14", fine:"2027-01-19", faseTurno:"Giornata 20" },
    { inizio:"2027-01-21", fine:"2027-01-26", faseTurno:"Giornata 21" },
    { inizio:"2027-01-28", fine:"2027-02-02", faseTurno:"Giornata 22" },
    { inizio:"2027-02-04", fine:"2027-02-09", faseTurno:"Giornata 23" },
    { inizio:"2027-02-11", fine:"2027-02-16", faseTurno:"Giornata 24" },
    { inizio:"2027-02-18", fine:"2027-02-23", faseTurno:"Giornata 25" },
    { inizio:"2027-02-25", fine:"2027-03-02", faseTurno:"Giornata 26" },
    { inizio:"2027-03-04", fine:"2027-03-09", faseTurno:"Giornata 27" },
    { inizio:"2027-03-11", fine:"2027-03-16", faseTurno:"Giornata 28" },
    { inizio:"2027-03-18", fine:"2027-03-23", faseTurno:"Giornata 29" },
    { inizio:"2027-04-01", fine:"2027-04-06", faseTurno:"Giornata 30" },
    { inizio:"2027-04-08", fine:"2027-04-13", faseTurno:"Giornata 31" },
    { inizio:"2027-04-15", fine:"2027-04-20", faseTurno:"Giornata 32" },
    { inizio:"2027-04-22", fine:"2027-04-27", faseTurno:"Giornata 33" },
    { inizio:"2027-04-29", fine:"2027-05-04", faseTurno:"Giornata 34" },
    { inizio:"2027-05-06", fine:"2027-05-11", faseTurno:"Giornata 35" },
    { inizio:"2027-05-13", fine:"2027-05-18", faseTurno:"Giornata 36" },
    { inizio:"2027-05-20", fine:"2027-05-25", faseTurno:"Giornata 37" },
    { inizio:"2027-05-27", fine:"2027-06-01", faseTurno:"Giornata 38" }

  ],

/* =========================
     COPPA ITALIA
  ========================= */

  "ita.coppa_italia": [

    { inizio:"2026-09-01", fine:"2026-09-18", faseTurno:"Sedicesimi di finale" },
    { inizio:"2026-12-02", fine:"2026-12-25", faseTurno:"Ottavi di finale" },
    { inizio:"2027-02-02", fine:"2027-02-20", faseTurno:"Quarti di finale" },
    { inizio:"2027-03-02", fine:"2027-04-23", faseTurno:"Semifinali" },
    { inizio:"2027-05-17", fine:"2027-05-22", faseTurno:"Finale" }

     ],

/* =========================
     NATIONS LEAGUE
  ========================= */

  "uefa.nations": [

    { inizio:"2026-09-24", fine:"2026-09-26", faseTurno:"Giornata 1" },
    { inizio:"2026-09-27", fine:"2026-09-30", faseTurno:"Giornata 2" },
    { inizio:"2026-09-31", fine:"2026-10-04", faseTurno:"Giornata 3" },
    { inizio:"2026-10-05", fine:"2026-10-10", faseTurno:"Giornata 4" },
    { inizio:"2026-11-12", fine:"2026-11-14", faseTurno:"Giornata 5" },
    { inizio:"2026-11-15", fine:"2026-11-17", faseTurno:"Giornata 6" }

     ],
   
/* =========================
     MLS
  ========================= */

  "usa.1": [

    { inizio:"2026-11-12", fine:"2026-11-14", faseTurno:"Giornata 5" },
    { inizio:"2026-11-15", fine:"2026-11-17", faseTurno:"Giornata 6" }

     ],

/* =========================
     PRO LEAGUE
  ========================= */

  "bel.1": [

    { inizio: "2026-08-07", fine: "2026-08-09", faseTurno: "Giornata 1" },
    { inizio: "2026-08-14", fine: "2026-08-16", faseTurno: "Giornata 2" },
    { inizio: "2026-08-21", fine: "2026-08-23", faseTurno: "Giornata 3" },
    { inizio: "2026-08-28", fine: "2026-08-30", faseTurno: "Giornata 4" },
    { inizio: "2026-09-04", fine: "2026-09-06", faseTurno: "Giornata 5" },
    { inizio: "2026-09-11", fine: "2026-09-13", faseTurno: "Giornata 6" },
    { inizio: "2026-09-18", fine: "2026-09-20", faseTurno: "Giornata 7" },
    { inizio: "2026-10-09", fine: "2026-10-11", faseTurno: "Giornata 8" },
    { inizio: "2026-10-23", fine: "2026-10-25", faseTurno: "Giornata 9" },
    { inizio: "2026-10-30", fine: "2026-11-01", faseTurno: "Giornata 10" },
    { inizio: "2026-11-06", fine: "2026-11-08", faseTurno: "Giornata 11" },
    { inizio: "2026-11-20", fine: "2026-11-22", faseTurno: "Giornata 12" },
    { inizio: "2026-11-27", fine: "2026-11-29", faseTurno: "Giornata 13" },
    { inizio: "2026-12-11", fine: "2026-12-13", faseTurno: "Giornata 14" },
    { inizio: "2026-12-18", fine: "2026-12-20", faseTurno: "Giornata 15" },
    { inizio: "2026-12-26", fine: "2026-12-27", faseTurno: "Giornata 16" },
    { inizio: "2027-01-15", fine: "2027-01-17", faseTurno: "Giornata 17" },
    { inizio: "2027-01-22", fine: "2027-01-24", faseTurno: "Giornata 18" },
    { inizio: "2027-01-29", fine: "2027-01-31", faseTurno: "Giornata 19" },
    { inizio: "2027-02-05", fine: "2027-02-07", faseTurno: "Giornata 20" },
    { inizio: "2027-02-12", fine: "2027-02-14", faseTurno: "Giornata 21" },
    { inizio: "2027-02-19", fine: "2027-02-21", faseTurno: "Giornata 22" },
    { inizio: "2027-02-26", fine: "2027-02-28", faseTurno: "Giornata 23" },
    { inizio: "2027-03-05", fine: "2027-03-07", faseTurno: "Giornata 24" },
    { inizio: "2027-03-12", fine: "2027-03-14", faseTurno: "Giornata 25" },
    { inizio: "2027-03-19", fine: "2027-03-21", faseTurno: "Giornata 26" },
    { inizio: "2027-04-02", fine: "2027-04-04", faseTurno: "Giornata 27" },
    { inizio: "2027-04-09", fine: "2027-04-11", faseTurno: "Giornata 28" },
    { inizio: "2027-04-16", fine: "2027-04-18", faseTurno: "Giornata 29" },
    { inizio: "2027-04-23", fine: "2027-04-25", faseTurno: "Giornata 30" },
    { inizio: "2027-04-30", fine: "2027-05-02", faseTurno: "Giornata 31" },
    { inizio: "2027-05-07", fine: "2027-05-09", faseTurno: "Giornata 32" },
    { inizio: "2027-05-14", fine: "2027-05-16", faseTurno: "Giornata 33" },
    { inizio: "2027-05-21", fine: "2027-05-23", faseTurno: "Giornata 34" }

     ],

/* =========================
     PRIMERA DIVISION
  ========================= */

  "arg.1": [

    { inizio:"2026-11-12", fine:"2026-11-14", faseTurno:"Giornata 5" },
    { inizio:"2026-11-15", fine:"2026-11-17", faseTurno:"Giornata 6" }

     ],

/* =========================
     SERIE A BRASILIANA
  ========================= */

  "bra.1": [

    { inizio:"2026-11-12", fine:"2026-11-14", faseTurno:"Giornata 5" },
    { inizio:"2026-11-15", fine:"2026-11-17", faseTurno:"Giornata 6" }

     ],

/* =========================
     LIGA TURCA
  ========================= */

  "tur.1": [

    { inizio: "2026-08-14", fine: "2026-08-17", faseTurno: "Giornata 1" },
    { inizio: "2026-08-21", fine: "2026-08-24", faseTurno: "Giornata 2" },
    { inizio: "2026-08-28", fine: "2026-08-31", faseTurno: "Giornata 3" },
    { inizio: "2026-09-04", fine: "2026-09-07", faseTurno: "Giornata 4" },
    { inizio: "2026-09-11", fine: "2026-09-14", faseTurno: "Giornata 5" },
    { inizio: "2026-09-18", fine: "2026-09-21", faseTurno: "Giornata 6" },
    { inizio: "2026-09-25", fine: "2026-09-28", faseTurno: "Giornata 7" },
    { inizio: "2026-10-16", fine: "2026-10-19", faseTurno: "Giornata 8" },
    { inizio: "2026-10-23", fine: "2026-10-26", faseTurno: "Giornata 9" },
    { inizio: "2026-10-30", fine: "2026-11-02", faseTurno: "Giornata 10" },
    { inizio: "2026-11-06", fine: "2026-11-09", faseTurno: "Giornata 11" },
    { inizio: "2026-11-20", fine: "2026-11-23", faseTurno: "Giornata 12" }, 
    { inizio: "2026-11-27", fine: "2026-11-30", faseTurno: "Giornata 13" },
    { inizio: "2026-12-04", fine: "2026-12-07", faseTurno: "Giornata 14" },
    { inizio: "2026-12-11", fine: "2026-12-14", faseTurno: "Giornata 15" },
    { inizio: "2026-12-18", fine: "2026-12-21", faseTurno: "Giornata 16" },
    { inizio: "2027-01-15", fine: "2027-01-18", faseTurno: "Giornata 17" },
    { inizio: "2027-01-22", fine: "2027-01-25", faseTurno: "Giornata 18" },
    { inizio: "2027-01-29", fine: "2027-02-01", faseTurno: "Giornata 19" },
    { inizio: "2027-02-05", fine: "2027-02-08", faseTurno: "Giornata 20" },
    { inizio: "2027-02-12", fine: "2027-02-15", faseTurno: "Giornata 21" },
    { inizio: "2027-02-19", fine: "2027-02-22", faseTurno: "Giornata 22" },
    { inizio: "2027-02-26", fine: "2027-03-01", faseTurno: "Giornata 23" },
    { inizio: "2027-03-05", fine: "2027-03-08", faseTurno: "Giornata 24" },
    { inizio: "2027-03-12", fine: "2027-03-15", faseTurno: "Giornata 25" },
    { inizio: "2027-03-19", fine: "2027-03-22", faseTurno: "Giornata 26" },
    { inizio: "2027-04-02", fine: "2027-04-05", faseTurno: "Giornata 27" },
    { inizio: "2027-04-09", fine: "2027-04-12", faseTurno: "Giornata 28" },
    { inizio: "2027-04-16", fine: "2027-04-19", faseTurno: "Giornata 29" },
    { inizio: "2027-04-23", fine: "2027-04-26", faseTurno: "Giornata 30" },
    { inizio: "2027-04-30", fine: "2027-05-03", faseTurno: "Giornata 31" },
    { inizio: "2027-05-07", fine: "2027-05-10", faseTurno: "Giornata 32" },
    { inizio: "2027-05-14", fine: "2027-05-17", faseTurno: "Giornata 33" },
    { inizio: "2027-05-21", fine: "2027-05-23", faseTurno: "Giornata 34" }

     ],
   
  /* =========================
     SERIE B
  ========================= */

  "ita.2": [

    { inizio:"2026-08-20", fine:"2026-08-25", faseTurno:"Giornata 1" },
    { inizio:"2026-08-27", fine:"2026-09-01", faseTurno:"Giornata 2" },
    { inizio:"2026-09-03", fine:"2026-09-08", faseTurno:"Giornata 3" },
    { inizio:"2026-09-10", fine:"2026-09-15", faseTurno:"Giornata 4" },
    { inizio:"2026-09-16", fine:"2026-09-22", faseTurno:"Giornata 5" },
    { inizio:"2026-10-08", fine:"2026-10-13", faseTurno:"Giornata 6" },
    { inizio:"2026-10-15", fine:"2026-10-20", faseTurno:"Giornata 7" },
    { inizio:"2026-10-22", fine:"2026-10-26", faseTurno:"Giornata 8" },
    { inizio:"2026-10-27", fine:"2026-10-30", faseTurno:"Giornata 9" },
    { inizio:"2026-10-31", fine:"2026-11-03", faseTurno:"Giornata 10" },
    { inizio:"2026-11-05", fine:"2026-11-10", faseTurno:"Giornata 11" },
    { inizio:"2026-11-19", fine:"2026-11-23", faseTurno:"Giornata 12" },
    { inizio:"2026-11-24", fine:"2026-11-27", faseTurno:"Giornata 13" },
    { inizio:"2026-11-28", fine:"2026-12-01", faseTurno:"Giornata 14" },
    { inizio:"2026-12-03", fine:"2026-12-07", faseTurno:"Giornata 15" },
    { inizio:"2026-12-08", fine:"2026-12-11", faseTurno:"Giornata 16" },
    { inizio:"2026-12-12", fine:"2026-12-15", faseTurno:"Giornata 17" },
    { inizio:"2026-12-17", fine:"2026-12-22", faseTurno:"Giornata 18" },
    { inizio:"2026-12-24", fine:"2026-12-29", faseTurno:"Giornata 19" },
    { inizio:"2027-01-07", fine:"2027-01-12", faseTurno:"Giornata 20" },
    { inizio:"2027-01-14", fine:"2027-01-19", faseTurno:"Giornata 21" },
    { inizio:"2027-01-21", fine:"2027-01-26", faseTurno:"Giornata 22" },
    { inizio:"2027-01-28", fine:"2027-02-02", faseTurno:"Giornata 23" },
    { inizio:"2027-02-04", fine:"2027-02-09", faseTurno:"Giornata 24" },
    { inizio:"2027-02-11", fine:"2027-02-16", faseTurno:"Giornata 25" },
    { inizio:"2027-02-18", fine:"2027-02-23", faseTurno:"Giornata 26" },
    { inizio:"2027-02-25", fine:"2027-03-01", faseTurno:"Giornata 27" },
    { inizio:"2027-03-02", fine:"2027-03-05", faseTurno:"Giornata 28" },
    { inizio:"2027-03-06", fine:"2027-03-09", faseTurno:"Giornata 29" },
    { inizio:"2027-03-11", fine:"2027-03-16", faseTurno:"Giornata 30" },
    { inizio:"2027-03-18", fine:"2027-03-23", faseTurno:"Giornata 31" },
    { inizio:"2027-04-01", fine:"2027-04-06", faseTurno:"Giornata 32" },
    { inizio:"2027-04-08", fine:"2027-04-13", faseTurno:"Giornata 33" },
    { inizio:"2027-04-15", fine:"2027-04-20", faseTurno:"Giornata 34" },
    { inizio:"2027-04-22", fine:"2027-04-27", faseTurno:"Giornata 35" },
    { inizio:"2027-04-29", fine:"2027-05-04", faseTurno:"Giornata 36" },
    { inizio:"2027-05-06", fine:"2027-05-11", faseTurno:"Giornata 37" },
    { inizio:"2027-05-13", fine:"2027-05-18", faseTurno:"Giornata 38" }

  ],


  /* =========================
     LA LIGA
  ========================= */

  "esp.1": [

    { inizio:"2026-08-13", fine:"2026-08-27", faseTurno:"Giornata 1" },
    { inizio:"2026-08-20", fine:"2026-08-25", faseTurno:"Giornata 2" },
    { inizio:"2026-08-27", fine:"2026-09-01", faseTurno:"Giornata 3" },
    { inizio:"2026-09-03", fine:"2026-09-08", faseTurno:"Giornata 4" },
    { inizio:"2026-09-11", fine:"2026-09-14", faseTurno:"Giornata 5" },
    { inizio:"2026-09-15", fine:"2026-09-18", faseTurno:"Giornata 6" },
    { inizio:"2026-09-19", fine:"2026-09-22", faseTurno:"Giornata 7" },
    { inizio:"2026-10-09", fine:"2026-10-13", faseTurno:"Giornata 8" },
    { inizio:"2026-10-16", fine:"2026-10-20", faseTurno:"Giornata 9" },
    { inizio:"2026-10-23", fine:"2026-10-27", faseTurno:"Giornata 10" },
    { inizio:"2026-10-30", fine:"2026-11-03", faseTurno:"Giornata 11" },
    { inizio:"2026-11-06", fine:"2026-11-10", faseTurno:"Giornata 12" },
    { inizio:"2026-11-19", fine:"2026-11-24", faseTurno:"Giornata 13" },
    { inizio:"2026-11-26", fine:"2026-12-01", faseTurno:"Giornata 14" },
    { inizio:"2026-12-03", fine:"2026-12-08", faseTurno:"Giornata 15" },
    { inizio:"2026-12-10", fine:"2026-12-15", faseTurno:"Giornata 16" },
    { inizio:"2026-12-17", fine:"2026-12-22", faseTurno:"Giornata 17" },
    { inizio:"2026-12-31", fine:"2027-01-05", faseTurno:"Giornata 18" },
    { inizio:"2027-01-07", fine:"2027-01-12", faseTurno:"Giornata 19" },
    { inizio:"2027-01-14", fine:"2027-01-19", faseTurno:"Giornata 20" },
    { inizio:"2027-01-21", fine:"2027-01-26", faseTurno:"Giornata 21" },
    { inizio:"2027-01-28", fine:"2027-02-02", faseTurno:"Giornata 22" },
    { inizio:"2027-02-04", fine:"2027-02-09", faseTurno:"Giornata 23" },
    { inizio:"2027-02-11", fine:"2027-02-16", faseTurno:"Giornata 24" },
    { inizio:"2027-02-18", fine:"2027-02-23", faseTurno:"Giornata 25" },
    { inizio:"2027-02-25", fine:"2027-03-02", faseTurno:"Giornata 26" },
    { inizio:"2027-03-04", fine:"2027-03-09", faseTurno:"Giornata 27" },
    { inizio:"2027-03-11", fine:"2027-03-16", faseTurno:"Giornata 28" },
    { inizio:"2027-03-18", fine:"2027-03-23", faseTurno:"Giornata 29" },
    { inizio:"2027-04-01", fine:"2027-04-06", faseTurno:"Giornata 30" },
    { inizio:"2027-04-08", fine:"2027-04-13", faseTurno:"Giornata 31" },
    { inizio:"2027-04-15", fine:"2027-04-20", faseTurno:"Giornata 32" },
    { inizio:"2027-04-22", fine:"2027-04-27", faseTurno:"Giornata 33" },
    { inizio:"2027-04-29", fine:"2027-05-04", faseTurno:"Giornata 34" },
    { inizio:"2027-05-06", fine:"2027-05-11", faseTurno:"Giornata 35" },
    { inizio:"2027-05-13", fine:"2027-05-18", faseTurno:"Giornata 36" },
    { inizio:"2027-05-20", fine:"2027-05-25", faseTurno:"Giornata 37" },
    { inizio:"2027-05-27", fine:"2027-05-31", faseTurno:"Giornata 38" }

  ],


  /* =========================
     PREMIER LEAGUE
  ========================= */

  "eng.1": [

    { inizio:"2026-08-20", fine:"2026-08-25", faseTurno:"Giornata 1" },
    { inizio:"2026-08-27", fine:"2026-09-01", faseTurno:"Giornata 2" },
    { inizio:"2026-09-03", fine:"2026-09-08", faseTurno:"Giornata 3" },
    { inizio:"2026-09-10", fine:"2026-09-15", faseTurno:"Giornata 4" },
    { inizio:"2026-09-17", fine:"2026-09-22", faseTurno:"Giornata 5" },
    { inizio:"2026-10-08", fine:"2026-10-13", faseTurno:"Giornata 6" },
    { inizio:"2026-10-15", fine:"2026-10-20", faseTurno:"Giornata 7" },
    { inizio:"2026-10-22", fine:"2026-10-27", faseTurno:"Giornata 8" },
    { inizio:"2026-10-29", fine:"2026-11-03", faseTurno:"Giornata 9" },
    { inizio:"2026-11-05", fine:"2026-11-10", faseTurno:"Giornata 10" },
    { inizio:"2026-11-19", fine:"2026-11-24", faseTurno:"Giornata 11" },
    { inizio:"2026-11-26", fine:"2026-12-01", faseTurno:"Giornata 12" },
    { inizio:"2026-12-01", fine:"2026-12-04", faseTurno:"Giornata 13" },
    { inizio:"2026-12-05", fine:"2026-12-08", faseTurno:"Giornata 14" },
    { inizio:"2026-12-10", fine:"2026-12-15", faseTurno:"Giornata 15" },
    { inizio:"2026-12-17", fine:"2026-12-22", faseTurno:"Giornata 16" },
    { inizio:"2026-12-24", fine:"2026-12-28", faseTurno:"Giornata 17" },
    { inizio:"2026-12-29", fine:"2027-01-01", faseTurno:"Giornata 18" },
    { inizio:"2027-01-01", fine:"2027-01-04", faseTurno:"Giornata 19" },
    { inizio:"2027-01-05", fine:"2027-01-08", faseTurno:"Giornata 20" },
    { inizio:"2027-01-16", fine:"2027-01-19", faseTurno:"Giornata 21" },
    { inizio:"2027-01-21", fine:"2027-01-26", faseTurno:"Giornata 22" },
    { inizio:"2027-01-28", fine:"2027-02-02", faseTurno:"Giornata 23" },
    { inizio:"2027-02-04", fine:"2027-02-09", faseTurno:"Giornata 24" },
    { inizio:"2027-02-09", fine:"2027-02-12", faseTurno:"Giornata 25" },
    { inizio:"2027-02-20", fine:"2027-02-23", faseTurno:"Giornata 26" },
    { inizio:"2027-02-25", fine:"2027-03-02", faseTurno:"Giornata 27" },
    { inizio:"2027-03-02", fine:"2027-03-05", faseTurno:"Giornata 28" },
    { inizio:"2027-03-11", fine:"2027-03-16", faseTurno:"Giornata 29" },
    { inizio:"2027-03-18", fine:"2027-03-23", faseTurno:"Giornata 30" },
    { inizio:"2027-04-08", fine:"2027-04-13", faseTurno:"Giornata 31" },
    { inizio:"2027-04-15", fine:"2027-04-20", faseTurno:"Giornata 32" },
    { inizio:"2027-04-22", fine:"2027-04-27", faseTurno:"Giornata 33" },
    { inizio:"2027-04-29", fine:"2027-05-04", faseTurno:"Giornata 34" },
    { inizio:"2027-05-06", fine:"2027-05-11", faseTurno:"Giornata 35" },
    { inizio:"2027-05-13", fine:"2027-05-18", faseTurno:"Giornata 36" },
    { inizio:"2027-05-20", fine:"2027-05-25", faseTurno:"Giornata 37" },
    { inizio:"2027-05-27", fine:"2027-05-30", faseTurno:"Giornata 38" }

  ],


  /* =========================
     LIGUE 1
  ========================= */

  "fra.1": [

    { inizio:"2026-08-20", fine:"2026-08-25", faseTurno:"Giornata 1" },
    { inizio:"2026-08-27", fine:"2026-09-01", faseTurno:"Giornata 2" },
    { inizio:"2026-09-03", fine:"2026-09-08", faseTurno:"Giornata 3" },
    { inizio:"2026-09-10", fine:"2026-09-15", faseTurno:"Giornata 4" },
    { inizio:"2026-09-17", fine:"2026-09-22", faseTurno:"Giornata 5" },
    { inizio:"2026-10-08", fine:"2026-10-13", faseTurno:"Giornata 6" },
    { inizio:"2026-10-15", fine:"2026-10-20", faseTurno:"Giornata 7" },
    { inizio:"2026-10-22", fine:"2026-10-27", faseTurno:"Giornata 8" },
    { inizio:"2026-10-29", fine:"2026-11-03", faseTurno:"Giornata 9" },
    { inizio:"2026-11-05", fine:"2026-11-10", faseTurno:"Giornata 10" },
    { inizio:"2026-11-19", fine:"2026-11-24", faseTurno:"Giornata 11" },
    { inizio:"2026-11-26", fine:"2026-12-01", faseTurno:"Giornata 12" },
    { inizio:"2026-12-03", fine:"2026-12-08", faseTurno:"Giornata 13" },
    { inizio:"2026-12-10", fine:"2026-12-15", faseTurno:"Giornata 14" },
    { inizio:"2026-12-31", fine:"2027-01-05", faseTurno:"Giornata 15" },
    { inizio:"2027-01-14", fine:"2027-01-19", faseTurno:"Giornata 16" },
    { inizio:"2027-01-21", fine:"2027-01-26", faseTurno:"Giornata 17" },
    { inizio:"2027-01-28", fine:"2027-02-02", faseTurno:"Giornata 18" },
    { inizio:"2027-02-04", fine:"2027-02-09", faseTurno:"Giornata 19" },
    { inizio:"2027-02-11", fine:"2027-02-16", faseTurno:"Giornata 20" },
    { inizio:"2027-02-18", fine:"2027-02-23", faseTurno:"Giornata 21" },
    { inizio:"2027-02-25", fine:"2027-03-02", faseTurno:"Giornata 22" },
    { inizio:"2027-03-04", fine:"2027-03-09", faseTurno:"Giornata 23" },
    { inizio:"2027-03-11", fine:"2027-03-16", faseTurno:"Giornata 24" },
    { inizio:"2027-03-18", fine:"2027-03-23", faseTurno:"Giornata 25" },
    { inizio:"2027-04-01", fine:"2027-04-06", faseTurno:"Giornata 26" },
    { inizio:"2027-04-08", fine:"2027-04-13", faseTurno:"Giornata 27" },
    { inizio:"2027-04-15", fine:"2027-04-20", faseTurno:"Giornata 28" },
    { inizio:"2027-04-22", fine:"2027-04-27", faseTurno:"Giornata 29" },
    { inizio:"2027-04-29", fine:"2027-05-04", faseTurno:"Giornata 30" },
    { inizio:"2027-05-06", fine:"2027-05-11", faseTurno:"Giornata 31" },
    { inizio:"2027-05-13", fine:"2027-05-18", faseTurno:"Giornata 32" },
    { inizio:"2027-05-20", fine:"2027-05-25", faseTurno:"Giornata 33" },
    { inizio:"2027-05-27", fine:"2027-05-31", faseTurno:"Giornata 34" }

  ],


  /* =========================
     BUNDESLIGA
  ========================= */

  "ger.1": [

    { inizio:"2026-08-27", fine:"2026-09-01", faseTurno:"Giornata 1" },
    { inizio:"2026-09-03", fine:"2026-09-08", faseTurno:"Giornata 2" },
    { inizio:"2026-09-10", fine:"2026-09-15", faseTurno:"Giornata 3" },
    { inizio:"2026-09-17", fine:"2026-09-22", faseTurno:"Giornata 4" },
    { inizio:"2026-10-08", fine:"2026-10-13", faseTurno:"Giornata 5" },
    { inizio:"2026-10-15", fine:"2026-10-20", faseTurno:"Giornata 6" },
    { inizio:"2026-10-22", fine:"2026-10-27", faseTurno:"Giornata 7" },
    { inizio:"2026-10-29", fine:"2026-11-03", faseTurno:"Giornata 8" },
    { inizio:"2026-11-05", fine:"2026-11-10", faseTurno:"Giornata 9" },
    { inizio:"2026-11-19", fine:"2026-11-24", faseTurno:"Giornata 10" },
    { inizio:"2026-11-26", fine:"2026-12-01", faseTurno:"Giornata 11" },
    { inizio:"2026-12-03", fine:"2026-12-08", faseTurno:"Giornata 12" },
    { inizio:"2026-12-10", fine:"2026-12-15", faseTurno:"Giornata 13" },
    { inizio:"2026-12-17", fine:"2026-12-22", faseTurno:"Giornata 14" },
    { inizio:"2027-01-07", fine:"2027-01-11", faseTurno:"Giornata 15" },
    { inizio:"2027-01-12", fine:"2027-01-15", faseTurno:"Giornata 16" },
    { inizio:"2027-01-16", fine:"2027-01-19", faseTurno:"Giornata 17" },
    { inizio:"2027-01-21", fine:"2027-01-26", faseTurno:"Giornata 18" },
    { inizio:"2027-01-28", fine:"2027-02-02", faseTurno:"Giornata 19" },
    { inizio:"2027-02-04", fine:"2027-02-09", faseTurno:"Giornata 20" },
    { inizio:"2027-02-11", fine:"2027-02-16", faseTurno:"Giornata 21" },
    { inizio:"2027-02-18", fine:"2027-02-23", faseTurno:"Giornata 22" },
    { inizio:"2027-02-25", fine:"2027-03-02", faseTurno:"Giornata 23" },
    { inizio:"2027-03-02", fine:"2027-03-05", faseTurno:"Giornata 24" },
    { inizio:"2027-03-06", fine:"2027-03-09", faseTurno:"Giornata 25" },
    { inizio:"2027-03-11", fine:"2027-03-16", faseTurno:"Giornata 26" },
    { inizio:"2027-03-18", fine:"2027-03-23", faseTurno:"Giornata 27" },
    { inizio:"2027-04-01", fine:"2027-04-06", faseTurno:"Giornata 28" },
    { inizio:"2027-04-08", fine:"2027-04-13", faseTurno:"Giornata 29" },
    { inizio:"2027-04-15", fine:"2027-04-20", faseTurno:"Giornata 30" },
    { inizio:"2027-04-22", fine:"2027-04-27", faseTurno:"Giornata 31" },
    { inizio:"2027-05-06", fine:"2027-05-11", faseTurno:"Giornata 32" },
    { inizio:"2027-05-13", fine:"2027-05-18", faseTurno:"Giornata 33" },
    { inizio:"2027-05-20", fine:"2027-05-25", faseTurno:"Giornata 34" }

  ],


  /* =========================
     LIGA PORTUGAL
  ========================= */

  "por.1": [

    { inizio:"2026-08-06", fine:"2026-08-11", faseTurno:"Giornata 1" },
    { inizio:"2026-08-13", fine:"2026-08-18", faseTurno:"Giornata 2" },
    { inizio:"2026-08-20", fine:"2026-08-25", faseTurno:"Giornata 3" },
    { inizio:"2026-08-27", fine:"2026-09-01", faseTurno:"Giornata 4" },
    { inizio:"2026-09-03", fine:"2026-09-09", faseTurno:"Giornata 5" },
    { inizio:"2026-09-10", fine:"2026-09-16", faseTurno:"Giornata 6" },
    { inizio:"2026-09-17", fine:"2026-09-24", faseTurno:"Giornata 7" },
    { inizio:"2026-10-08", fine:"2026-10-15", faseTurno:"Giornata 8" },
    { inizio:"2026-10-22", fine:"2026-10-28", faseTurno:"Giornata 9" },
    { inizio:"2026-10-29", fine:"2026-11-04", faseTurno:"Giornata 10" },
    { inizio:"2026-11-05", fine:"2026-11-12", faseTurno:"Giornata 11" },
    { inizio:"2026-11-26", fine:"2026-12-02", faseTurno:"Giornata 12" },
    { inizio:"2026-12-03", fine:"2026-12-09", faseTurno:"Giornata 13" },
    { inizio:"2026-12-10", fine:"2026-12-16", faseTurno:"Giornata 14" },
    { inizio:"2026-12-17", fine:"2026-12-23", faseTurno:"Giornata 15" },
    { inizio:"2026-12-24", fine:"2026-12-31", faseTurno:"Giornata 16" },
    { inizio:"2027-01-07", fine:"2027-01-13", faseTurno:"Giornata 17" },
    { inizio:"2027-01-14", fine:"2027-01-20", faseTurno:"Giornata 18" },
    { inizio:"2027-01-21", fine:"2027-01-27", faseTurno:"Giornata 19" },
    { inizio:"2027-01-28", fine:"2027-02-03", faseTurno:"Giornata 20" },
    { inizio:"2027-02-04", fine:"2027-02-10", faseTurno:"Giornata 21" },
    { inizio:"2027-02-11", fine:"2027-02-17", faseTurno:"Giornata 22" },
    { inizio:"2027-02-18", fine:"2027-02-24", faseTurno:"Giornata 23" },
    { inizio:"2027-02-25", fine:"2027-03-03", faseTurno:"Giornata 24" },
    { inizio:"2027-03-04", fine:"2027-03-10", faseTurno:"Giornata 25" },
    { inizio:"2027-03-11", fine:"2027-03-17", faseTurno:"Giornata 26" },
    { inizio:"2027-03-18", fine:"2027-03-25", faseTurno:"Giornata 27" },
    { inizio:"2027-04-01", fine:"2027-04-08", faseTurno:"Giornata 28" },
    { inizio:"2027-04-09", fine:"2027-04-15", faseTurno:"Giornata 29" },
    { inizio:"2027-04-16", fine:"2027-04-21", faseTurno:"Giornata 30" },
    { inizio:"2027-04-22", fine:"2027-04-28", faseTurno:"Giornata 31" },
    { inizio:"2027-04-29", fine:"2027-05-05", faseTurno:"Giornata 32" },
    { inizio:"2027-05-06", fine:"2027-05-12", faseTurno:"Giornata 33" },
    { inizio:"2027-05-13", fine:"2027-05-18", faseTurno:"Giornata 34" }

  ],


  /* =========================
     EREDIVISIE
  ========================= */

  "ned.1": [

    { inizio:"2026-08-06", fine:"2026-08-12", faseTurno:"Giornata 1" },
    { inizio:"2026-08-13", fine:"2026-08-19", faseTurno:"Giornata 2" },
    { inizio:"2026-08-20", fine:"2026-08-26", faseTurno:"Giornata 3" },
    { inizio:"2026-08-27", fine:"2026-09-02", faseTurno:"Giornata 4" },
    { inizio:"2026-09-03", fine:"2026-09-09", faseTurno:"Giornata 5" },
    { inizio:"2026-09-10", fine:"2026-09-16", faseTurno:"Giornata 6" },
    { inizio:"2026-09-17", fine:"2026-09-25", faseTurno:"Giornata 7" },
    { inizio:"2026-10-08", fine:"2026-10-14", faseTurno:"Giornata 8" },
    { inizio:"2026-10-15", fine:"2026-10-21", faseTurno:"Giornata 9" },
    { inizio:"2026-10-22", fine:"2026-10-28", faseTurno:"Giornata 10" },
    { inizio:"2026-10-29", fine:"2026-11-04", faseTurno:"Giornata 11" },
    { inizio:"2026-11-05", fine:"2026-11-12", faseTurno:"Giornata 12" },
    { inizio:"2026-11-19", fine:"2026-11-25", faseTurno:"Giornata 13" },
    { inizio:"2026-11-26", fine:"2026-12-02", faseTurno:"Giornata 14" },
    { inizio:"2026-12-03", fine:"2026-12-09", faseTurno:"Giornata 15" },
    { inizio:"2026-12-10", fine:"2026-12-16", faseTurno:"Giornata 16" },
    { inizio:"2026-12-17", fine:"2026-12-25", faseTurno:"Giornata 17" },
    { inizio:"2027-01-07", fine:"2027-01-13", faseTurno:"Giornata 18" },
    { inizio:"2027-01-14", fine:"2027-01-20", faseTurno:"Giornata 19" },
    { inizio:"2027-01-21", fine:"2027-01-27", faseTurno:"Giornata 20" },
    { inizio:"2027-01-28", fine:"2027-02-04", faseTurno:"Giornata 21" },
    { inizio:"2027-02-11", fine:"2027-02-17", faseTurno:"Giornata 22" },
    { inizio:"2027-02-18", fine:"2027-02-24", faseTurno:"Giornata 23" },
    { inizio:"2027-02-25", fine:"2027-03-03", faseTurno:"Giornata 24" },
    { inizio:"2027-03-04", fine:"2027-03-10", faseTurno:"Giornata 25" },
    { inizio:"2027-03-11", fine:"2027-03-17", faseTurno:"Giornata 26" },
    { inizio:"2027-03-18", fine:"2027-03-25", faseTurno:"Giornata 27" },
    { inizio:"2027-04-01", fine:"2027-04-07", faseTurno:"Giornata 28" },
    { inizio:"2027-04-08", fine:"2027-04-15", faseTurno:"Giornata 29" },
    { inizio:"2027-04-22", fine:"2027-04-28", faseTurno:"Giornata 30" },
    { inizio:"2027-04-29", fine:"2027-05-05", faseTurno:"Giornata 31" },
    { inizio:"2027-05-06", fine:"2027-05-12", faseTurno:"Giornata 32" },
    { inizio:"2027-05-13", fine:"2027-05-19", faseTurno:"Giornata 33" },
    { inizio:"2027-05-20", fine:"2027-05-25", faseTurno:"Giornata 34" }

  ],


   /* =========================
     SAUDI PRO LEAGUE
  ========================= */

  "ksa.1": [

    { inizio:"2026-08-13", fine:"2026-08-15", faseTurno:"Giornata 1" },
    { inizio:"2026-11-20", fine:"2026-11-20", faseTurno:"Giornata 9" },
    { inizio:"2026-08-20", fine:"2026-08-22", faseTurno:"Giornata 2" },
    { inizio:"2026-08-24", fine:"2026-08-26", faseTurno:"Giornata 3" },
    { inizio:"2026-08-28", fine:"2026-08-30", faseTurno:"Giornata 4" },
    { inizio:"2026-09-03", fine:"2026-09-05", faseTurno:"Giornata 5" },
    { inizio:"2026-09-07", fine:"2026-09-09", faseTurno:"Giornata 6" },
    { inizio:"2026-09-11", fine:"2026-09-13", faseTurno:"Giornata 7" },
    { inizio:"2026-10-09", fine:"2026-10-11", faseTurno:"Giornata 8" },
    { inizio:"2026-10-15", fine:"2026-10-17", faseTurno:"Giornata 9" },
    { inizio:"2026-10-18", fine:"2026-10-20", faseTurno:"Giornata 10" },
    { inizio:"2026-10-22", fine:"2026-10-24", faseTurno:"Giornata 11" },
    { inizio:"2026-10-29", fine:"2026-10-31", faseTurno:"Giornata 12" },
    { inizio:"2026-11-26", fine:"2026-11-28", faseTurno:"Giornata 13" },
    { inizio:"2026-12-03", fine:"2026-12-05", faseTurno:"Giornata 14" },
    { inizio:"2026-12-10", fine:"2026-12-12", faseTurno:"Giornata 15" },
    { inizio:"2026-12-15", fine:"2026-12-18", faseTurno:"Giornata 16" },
    { inizio:"2026-12-31", fine:"2027-01-02", faseTurno:"Giornata 17" },
    { inizio:"2027-01-07", fine:"2027-01-09", faseTurno:"Giornata 18" },
    { inizio:"2027-01-14", fine:"2027-01-16", faseTurno:"Giornata 19" },
    { inizio:"2027-01-21", fine:"2027-01-23", faseTurno:"Giornata 20" },
    { inizio:"2027-01-28", fine:"2027-01-30", faseTurno:"Giornata 21" },
    { inizio:"2027-03-10", fine:"2027-03-12", faseTurno:"Giornata 22" },
    { inizio:"2027-03-17", fine:"2027-03-19", faseTurno:"Giornata 23" },
    { inizio:"2027-04-01", fine:"2027-04-03", faseTurno:"Giornata 24" },
    { inizio:"2027-04-07", fine:"2027-04-09", faseTurno:"Giornata 25" },
    { inizio:"2027-04-14", fine:"2027-04-16", faseTurno:"Giornata 26" },
    { inizio:"2027-04-17", fine:"2027-04-19", faseTurno:"Giornata 27" },
    { inizio:"2027-04-21", fine:"2027-04-23", faseTurno:"Giornata 28" },
    { inizio:"2027-04-28", fine:"2027-04-30", faseTurno:"Giornata 29" },
    { inizio:"2027-05-05", fine:"2027-05-07", faseTurno:"Giornata 30" },
    { inizio:"2027-05-11", fine:"2027-05-13", faseTurno:"Giornata 31" },
    { inizio:"2027-05-19", fine:"2027-05-21", faseTurno:"Giornata 32" },
    { inizio:"2027-05-23", fine:"2027-05-25", faseTurno:"Giornata 33" },
    { inizio:"2027-05-29", fine:"2027-05-29", faseTurno:"Giornata 34" }

  ]

};


/* ============================================================
   FINESTRE UEFA
============================================================ */

FINESTRE_GIORNATE["uefa.champions"] = [

  { inizio:"2026-09-08", fine:"2026-09-11", faseTurno:"Giornata 1" },
  { inizio:"2026-10-13", fine:"2026-10-16", faseTurno:"Giornata 2" },
  { inizio:"2026-10-20", fine:"2026-10-23", faseTurno:"Giornata 3" },
  { inizio:"2026-11-03", fine:"2026-11-06", faseTurno:"Giornata 4" },
  { inizio:"2026-11-24", fine:"2026-11-27", faseTurno:"Giornata 5" },
  { inizio:"2026-12-08", fine:"2026-12-11", faseTurno:"Giornata 6" },
  { inizio:"2027-01-19", fine:"2027-01-22", faseTurno:"Giornata 7" },
  { inizio:"2027-01-27", fine:"2027-01-30", faseTurno:"Giornata 8" }

];


FINESTRE_GIORNATE["uefa.europa"] = [

  { inizio:"2026-09-15", fine:"2026-09-18", faseTurno:"Giornata 1" },
  { inizio:"2026-10-13", fine:"2026-10-16", faseTurno:"Giornata 2" },
  { inizio:"2026-10-20", fine:"2026-10-23", faseTurno:"Giornata 3" },
  { inizio:"2026-11-03", fine:"2026-11-06", faseTurno:"Giornata 4" },
  { inizio:"2026-11-24", fine:"2026-11-27", faseTurno:"Giornata 5" },
  { inizio:"2026-12-08", fine:"2026-12-11", faseTurno:"Giornata 6" },
  { inizio:"2027-01-19", fine:"2027-01-22", faseTurno:"Giornata 7" },
  { inizio:"2027-01-27", fine:"2027-01-30", faseTurno:"Giornata 8" }

];


FINESTRE_GIORNATE["uefa.europa.conf"] = [

  { inizio:"2026-10-13", fine:"2026-10-16", faseTurno:"Giornata 1" },
  { inizio:"2026-10-20", fine:"2026-10-23", faseTurno:"Giornata 2" },
  { inizio:"2026-11-03", fine:"2026-11-06", faseTurno:"Giornata 3" },
  { inizio:"2026-11-24", fine:"2026-11-27", faseTurno:"Giornata 4" },
  { inizio:"2026-12-08", fine:"2026-12-11", faseTurno:"Giornata 5" },
  { inizio:"2026-12-15", fine:"2026-12-18", faseTurno:"Giornata 6" }

];


/* ============================================================
   CERCA GIORNATA NELLE TUE FINESTRE

   QUESTA FUNZIONE HA PRIORITÀ ASSOLUTA.

   Se una partita rientra in una tua finestra,
   NON viene utilizzata la giornata ESPN.
============================================================ */

function trovaFinestraGiornata(
  competizione,
  dataPartita
) {

  const finestre =
    FINESTRE_GIORNATE[
      competizione
    ];

  if (
    !Array.isArray(finestre) ||
    !dataPartita
  ) {
    return null;
  }

  const data =
    dataISOItalia(dataPartita);

  if (!data) {
    return null;
  }

  /*
  Nel caso improbabile di finestre sovrapposte,
  controlliamo tutte le finestre e scegliamo
  quella con l'intervallo più corto.
  Questo evita che una finestra molto ampia
  copra una finestra specifica.
  */

  const corrispondenti =
    finestre.filter(function (finestra) {

      return (
        data >= finestra.inizio &&
        data <= finestra.fine
      );

    });

  if (corrispondenti.length === 0) {
    return null;
  }

corrispondenti.sort(function (a, b) {

  const start =
    String(b.inizio).localeCompare(
      String(a.inizio)
    );

  if (start !== 0) {
    return start;
  }

  return String(a.fine).localeCompare(
    String(b.fine)
  );

});

  return corrispondenti[0].faseTurno;
}


/* ============================================================
   FALLBACK ESPN

   UTILIZZATO SOLO SE NON ESISTE UNA FINESTRA.
============================================================ */

function estraiGiornataDaNote(
  competition,
  data
) {

  const liste = [

    competition?.notes,

    data?.header?.competitions?.[0]?.notes

  ];

  for (const lista of liste) {

    if (!Array.isArray(lista)) {
      continue;
    }

    for (const nota of lista) {

      const testo =
        nota?.headline ||
        nota?.text ||
        null;

      if (!testo) {
        continue;
      }

      const match =
        String(testo).match(
          /(matchday|giornata|round|week)\s*(\d+)/i
        );

      if (match) {

        return (
          "Giornata " +
          match[2]
        );

      }

    }

  }

  return null;

}


function getFaseTurnoESPN(
  data,
  competition
) {

  /*
  PRIORITÀ:
  proviamo prima a leggere la giornata
  dalle "notes" ESPN (es. "Matchday 5"),
  che è la fonte più affidabile quando
  presente.
  */

  const daNote =
    estraiGiornataDaNote(
      competition,
      data
    );

  if (daNote) {
    return daNote;
  }

  const valori = [];

  function aggiungi(valore) {

    if (
      valore === null ||
      valore === undefined
    ) {
      return;
    }

    if (
      typeof valore !== "string" &&
      typeof valore !== "number"
    ) {
      return;
    }

    const testo =
      String(valore).trim();

    if (!testo) {
      return;
    }

    if (!valori.includes(testo)) {
      valori.push(testo);
    }

  }


  function analizza(
    obj,
    profondita
  ) {

    if (
      obj === null ||
      obj === undefined ||
      profondita > 12
    ) {
      return;
    }

    if (Array.isArray(obj)) {

      obj.forEach(
        function (elemento) {

          analizza(
            elemento,
            profondita + 1
          );

        }
      );

      return;

    }

    if (
      typeof obj !== "object"
    ) {
      return;
    }


    [
      "round",
      "phase",
      "stage"
    ].forEach(function (campo) {

      const valore =
        obj[campo];

      if (
        valore &&
        typeof valore === "object"
      ) {

        aggiungi(valore.displayName);
        aggiungi(valore.name);
        aggiungi(valore.label);
        aggiungi(valore.description);
        aggiungi(valore.shortName);
        aggiungi(valore.text);

      }

    });


    const week =
      obj.week;

    if (
      week &&
      typeof week === "object"
    ) {

      aggiungi(week.text);
      aggiungi(week.displayName);
      aggiungi(week.label);
      aggiungi(week.name);
      aggiungi(week.description);
      aggiungi(week.shortName);

    }


    Object.keys(obj)
      .forEach(function (chiave) {

        const valore =
          obj[chiave];

        if (
          valore &&
          typeof valore === "object"
        ) {

          analizza(
            valore,
            profondita + 1
          );

        }

      });

  }


  analizza(
    competition,
    0
  );


  if (
    valori.length === 0
  ) {

    analizza(
      data,
      0
    );

  }


  const numeroGiornata =
    competition?.week?.number ??
    data?.header?.competitions?.[0]?.week?.number ??
    null;


  const esclusi = [

    "regular season",
    "regular-season",
    "season",
    "week",
    "matchday",
    "round",
    "stage",
    "phase"

  ];


  for (
    const valore of valori
  ) {

    if (
      !esclusi.includes(
        String(valore)
          .toLowerCase()
          .trim()
      )
    ) {

      /*
      Se ESPN restituisce già
      "Giornata 5", lo manteniamo.
      */

      if (
        /^giornata\s+\d+$/i.test(
          String(valore).trim()
        )
      ) {

        return String(valore).trim();

      }

      /*
      Se restituisce solamente un numero,
      trasformiamolo in Giornata X.
      */

      if (
        /^\d+$/.test(
          String(valore).trim()
        )
      ) {

        return (
          "Giornata " +
          String(valore).trim()
        );

      }

      return valore;

    }

  }


  if (
    numeroGiornata !== null &&
    numeroGiornata !== undefined &&
    String(numeroGiornata).trim() !== ""
  ) {

    return (
      "Giornata " +
      numeroGiornata
    );

  }


  return "";

}


/* ============================================================
   FASE / TURNO DEFINITIVO

   ORDINE:

   1. DATA + TUE FINESTRE
   2. ESPN
   3. ""

============================================================ */

function getFaseTurno(
  data,
  competition,
  competizione
) {

const dataPartita =
  competition?.date ||
  competition?.startDate ||
  data?.header?.competitions?.[0]?.date ||
  data?.header?.date ||
  null;


  /*
  PRIORITÀ 1:
  finestre personalizzate
  */

const finestra =
  trovaFinestraGiornata(
    competizione,
    dataPartita
  );

/*
IMPORTANTE:
trovaFinestraGiornata restituisce già
la stringa del faseTurno (es. "Giornata 5"),
NON un oggetto. Controlliamo quindi
direttamente la stringa.
*/

if (finestra) {

  return {

    valore:
      finestra,

    fonte:
      "FINESTRE_GIORNATE"

  };

}


  /*
  PRIORITÀ 2:
  ESPN
  */

  const espn =
    getFaseTurnoESPN(
      data,
      competition
    );


  if (espn) {

    return {

      valore:
        espn,

      fonte:
        "ESPN"

    };

  }


  /*
  Nessuna informazione.
  */

  return {

    valore: "",

    fonte: "NESSUNA"

  };

}


/* ============================================================
   STATISTICHE
============================================================ */

function normalizzaNomeStatistica(nome) {

  if (!nome) {
    return "";
  }

  return String(nome)
    .toLowerCase()
    .normalize("NFD")
    .replace(
      /[\u0300-\u036f]/g,
      ""
    )
    .replace(
      /[\s_\-\/.%]+/g,
      ""
    )
    .replace(
      /[^\w]/g,
      ""
    );

}


function trovaStatistica(
  lista,
  possibiliNomi
) {

  if (!Array.isArray(lista)) {
    return null;
  }

  const nomi =
    possibiliNomi.map(
      normalizzaNomeStatistica
    );


  for (
    const stat of lista
  ) {

    const nome =
      normalizzaNomeStatistica(
        stat?.name
      );

    const label =
      normalizzaNomeStatistica(
        stat?.label
      );

    const abbreviazione =
      normalizzaNomeStatistica(
        stat?.abbreviation
      );


    if (
      nomi.includes(nome) ||
      nomi.includes(label) ||
      nomi.includes(abbreviazione)
    ) {

      return (
        stat?.displayValue ??
        stat?.value ??
        null
      );

    }

  }

  return null;

}


/* ============================================================
   STATISTICHE COMPLETE
============================================================ */

function creaStatistiche(data) {

  const risultato = {

    casa: [],
    trasferta: [],

    valori: {

      possessoCasa: null,
      possessoTrasferta: null,

      tiriCasa: null,
      tiriTrasferta: null,

      tiriInPortaCasa: null,
      tiriInPortaTrasferta: null,

      calciDangoloCasa: null,
      calciDangoloTrasferta: null,

      passaggiCasa: null,
      passaggiTrasferta: null,

      fuorigiocoCasa: null,
      fuorigiocoTrasferta: null

    }

  };


  const teams =
    data?.boxscore?.teams ||
    [];


  if (!Array.isArray(teams)) {
    return risultato;
  }


  for (
    const team of teams
  ) {

    const lista =
      Array.isArray(
        team?.statistics
      )
        ? team.statistics
        : [];


    const statistiche =
      lista.map(function (x) {

        return {

          nome:
            x?.name ||
            null,

          label:
            x?.label ||
            null,

          valore:
            x?.displayValue ??
            x?.value ??
            null

        };

      });


    const valori = {

      possesso:
        trovaStatistica(
          lista,
          [
            "possessionPct",
            "possessionPercentage",
            "possessionPercent",
            "possession",
            "ballPossession",
            "possesso"
          ]
        ),

      tiri:
        trovaStatistica(
          lista,
          [
            "totalShots",
            "shots",
            "shotsTotal",
            "totalShotsTaken",
            "shotAttempts",
            "tiri"
          ]
        ),

      tiriInPorta:
        trovaStatistica(
          lista,
          [
            "shotsOnTarget",
            "shotsOnGoal",
            "shotsOnTargetTotal",
            "shotsOnGoalTotal",
            "onTarget",
            "tiriInPorta"
          ]
        ),

      angoli:
        trovaStatistica(
          lista,
          [
            "corners",
            "cornerKicks",
            "totalCorners",
            "wonCorners",
            "calciDangolo"
          ]
        ),

      passaggi:
        trovaStatistica(
          lista,
          [
            "passes",
            "totalPasses",
            "completedPasses",
            "totalPass",
            "passaggi"
          ]
        ),

      fuorigioco:
        trovaStatistica(
          lista,
          [
            "offsides",
            "offside",
            "fuorigioco"
          ]
        )

    };


    if (
      team?.homeAway === "home"
    ) {

      risultato.casa =
        statistiche;

      risultato.valori.possessoCasa =
        valori.possesso;

      risultato.valori.tiriCasa =
        valori.tiri;

      risultato.valori.tiriInPortaCasa =
        valori.tiriInPorta;

      risultato.valori.calciDangoloCasa =
        valori.angoli;

      risultato.valori.passaggiCasa =
        valori.passaggi;

      risultato.valori.fuorigiocoCasa =
        valori.fuorigioco;

    }


    if (
      team?.homeAway === "away"
    ) {

      risultato.trasferta =
        statistiche;

      risultato.valori.possessoTrasferta =
        valori.possesso;

      risultato.valori.tiriTrasferta =
        valori.tiri;

      risultato.valori.tiriInPortaTrasferta =
        valori.tiriInPorta;

      risultato.valori.calciDangoloTrasferta =
        valori.angoli;

      risultato.valori.passaggiTrasferta =
        valori.passaggi;

      risultato.valori.fuorigiocoTrasferta =
        valori.fuorigioco;

    }

  }

  return risultato;

}


/* ============================================================
   FORMAZIONI

   SIGLE DEI RUOLI:

   PT   Portiere
   DD   Difensore destro (terzino destro)
   DC   Difensore centrale
   DS   Difensore sinistro (terzino sinistro)
   ADA  Ala destra arretrata (esterno destro a tutta fascia)
   ASA  Ala sinistra arretrata (esterno sinistro a tutta fascia)
   CDC  Centrocampista difensivo centrale
   CC   Centrocampista centrale
   ED   Esterno destro
   ES   Esterno sinistro
   COC  Centrocampista offensivo centrale
   CDA  Ala destra avanzata
   CSA  Ala sinistra avanzata
   ATT  Attaccante

   NOTA: il sistema dei ruoli sotto (MODULI_RUOLI, ecc.) è
   conservato ma NON è più usato da creaFormazioni, che ora
   ordina i giocatori in base al modulo ESPN (portiere, poi
   le righe del modulo, ognuna da sinistra a destra).
============================================================ */

/*
Ordine di riserva dei ruoli (usato solo quando il modulo non
è riconosciuto): portiere, difesa, centrocampo, attacco.
"P" è il codice interno del portiere (la sigla scritta è PT).
*/

const ORDINE_RUOLI_FORMAZIONE = [
  "P",
  "DD",
  "DC",
  "DS",
  "ADA",
  "ASA",
  "CDC",
  "CC",
  "ED",
  "COC",
  "ES",
  "CDA",
  "ATT",
  "CSA"
];


const NOMI_RUOLI_FORMAZIONE = {

  P: "Portiere",
  DD: "Difensore destro",
  DC: "Difensore centrale",
  DS: "Difensore sinistro",
  ADA: "Ala destra arretrata",
  ASA: "Ala sinistra arretrata",
  CDC: "Centrocampista difensivo centrale",
  CC: "Centrocampista centrale",
  ED: "Esterno destro",
  ES: "Esterno sinistro",
  COC: "Centrocampista offensivo centrale",
  CDA: "Ala destra avanzata",
  CSA: "Ala sinistra avanzata",
  ATT: "Attaccante"

};


/*
ABBREVIAZIONI ESPN -> CODICE ITALIANO
*/

const RUOLI_ESPN_A_CODICE = {

  // PORTIERE
  G: "P",
  GK: "P",

  // DIFESA
  RB: "DD",
  LB: "DS",
  CD: "DC",
  "CD-L": "DC",
  "CD-R": "DC",
  CB: "DC",
  LCB: "DC",
  RCB: "DC",
  SW: "DC",
  RWB: "ADA",
  LWB: "ASA",

  // CENTROCAMPO
  DM: "CDC",
  CDM: "CDC",
  "DM-L": "CDC",
  "DM-R": "CDC",
  CM: "CC",
  "CM-L": "CC",
  "CM-R": "CC",
  RM: "ED",
  "AM-R": "ED",
  LM: "ES",
  "AM-L": "ES",
  AM: "COC",
  CAM: "COC",
  SS: "COC",

  // ATTACCO
  RW: "CDA",
  RF: "CDA",
  LW: "CSA",
  LF: "CSA",
  CF: "ATT",
  "CF-L": "ATT",
  "CF-R": "ATT",
  F: "ATT",
  FW: "ATT",
  ST: "ATT"

};


/*
Trova il codice italiano partendo dall'abbreviazione ESPN
(es. "CD-L") oppure, se non è in tabella, dal nome esteso
in inglese (es. "Center Left Defender").
*/

function codiceRuoloFormazione(abbreviazione, nomeEsteso) {

  const abbr =
    String(abbreviazione || "")
      .trim()
      .toUpperCase();

  if (abbr && RUOLI_ESPN_A_CODICE[abbr]) {
    return RUOLI_ESPN_A_CODICE[abbr];
  }

  const n =
    String(nomeEsteso || abbreviazione || "")
      .toLowerCase();

  if (!n) {
    return null;
  }

  const sx = n.includes("left");
  const dx = n.includes("right");
  const centro =
    n.includes("center") ||
    n.includes("centre");

  if (n.includes("goalkeeper")) {
    return "P";
  }

  if (
    n.includes("wing back") ||
    n.includes("wing-back") ||
    n.includes("wingback")
  ) {
    return sx ? "ASA" : dx ? "ADA" : null;
  }

  if (n.includes("sweeper")) {
    return "DC";
  }

  if (n.includes("back") && !centro) {
    return sx ? "DS" : dx ? "DD" : "DC";
  }

  if (
    n.includes("defender") ||
    n.includes("back")
  ) {
    return "DC";
  }

  if (n.includes("defensive mid")) {
    return "CDC";
  }

  if (n.includes("second striker")) {
    return "COC";
  }

  if (n.includes("attacking mid")) {
    return (sx && !centro)
      ? "ES"
      : (dx && !centro)
        ? "ED"
        : "COC";
  }

  if (n.includes("midfield")) {
    return centro
      ? "CC"
      : sx
        ? "ES"
        : dx
          ? "ED"
          : "CC";
  }

  if (n.includes("winger")) {
    return sx ? "CSA" : dx ? "CDA" : "ATT";
  }

  if (
    n.includes("forward") ||
    n.includes("striker")
  ) {
    return centro
      ? "ATT"
      : sx
        ? "CSA"
        : dx
          ? "CDA"
          : "ATT";
  }

  return null;

}


/*
Lato (sinistra = -1, centro = 0, destra = 1),
letto dal suffisso ESPN (-L / -R) o dal nome esteso.
*/

function latoRuoloFormazione(abbreviazione, nomeEsteso) {

  const abbr =
    String(abbreviazione || "")
      .trim()
      .toUpperCase();

  if (abbr.endsWith("-L")) {
    return -1;
  }

  if (abbr.endsWith("-R")) {
    return 1;
  }

  const n =
    String(nomeEsteso || "")
      .toLowerCase();

  if (n.includes("left")) {
    return -1;
  }

  if (n.includes("right")) {
    return 1;
  }

  return 0;

}


/*
Reparto per ordinare le riserve:
0 = portieri, 1 = difensori,
2 = centrocampisti, 3 = attaccanti, 9 = sconosciuto.
*/

function repartoRuoloFormazione(abbreviazione, nomeEsteso) {

  const a =
    String(abbreviazione || "")
      .trim()
      .toUpperCase();

  if (a === "G") return 0;
  if (a === "D") return 1;
  if (a === "M") return 2;
  if (a === "F") return 3;

  const codice =
    codiceRuoloFormazione(
      abbreviazione,
      nomeEsteso
    );

  if (!codice) {
    return 9;
  }

  const indice =
    ORDINE_RUOLI_FORMAZIONE.indexOf(codice);

  if (indice === 0) return 0;
  if (indice <= 5) return 1;
  if (indice <= 10) return 2;

  return 3;

}


/*
SIGLA VISIBILE:
il portiere si scrive "PT"; tutte le altre sigle
coincidono con il codice (DD, DC, COC, ATT, ...).
*/

function siglaVisibileRuolo(codice) {

  if (codice === "P") {
    return "PT";
  }

  return codice;

}


/*
Ruoli "generici" (solo reparto): se ESPN non fornisce
il ruolo preciso, viene usata una sigla di reparto:
D = difensore, C = centrocampista, A = attaccante.
*/

const RUOLI_GENERICI_REPARTO = {

  D: { sigla: "D", indice: 3 },
  M: { sigla: "C", indice: 7 },
  F: { sigla: "A", indice: 13 }

};


/*
Raccoglie TUTTI i possibili campi in cui ESPN
potrebbe scrivere il ruolo del giocatore.
*/

function candidatiRuoloPartita(p, atleta) {

  const lista = [];

  function aggiungi(abbreviazione, nome) {

    if (!abbreviazione && !nome) {
      return;
    }

    lista.push({

      abbr:
        abbreviazione
          ? String(abbreviazione)
          : null,

      nome:
        nome
          ? String(nome)
          : null

    });

  }

  function aggiungiCampo(valore) {

    if (!valore) {
      return;
    }

    if (typeof valore === "string") {

      aggiungi(valore, valore);

      return;

    }

    if (typeof valore === "object") {

      aggiungi(
        valore.abbreviation ||
        valore.shortName ||
        null,
        valore.displayName ||
        valore.name ||
        valore.text ||
        null
      );

    }

  }

  // 1. ruolo che il giocatore ha in QUESTA partita
  aggiungiCampo(p?.position);

  aggiungiCampo(p?.formationPosition);

  aggiungiCampo(p?.lineupPosition);

  aggiungiCampo(p?.positionName);

  aggiungiCampo(p?.positionAbbreviation);

  aggiungiCampo(p?.role);

  aggiungiCampo(p?.roleName);

  // 2. ruolo "abituale" del giocatore (ultima spiaggia)
  aggiungiCampo(atleta?.position);

  return lista;

}


/*
Ruolo del giocatore in questa partita.

Restituisce:
  codice : codice interno (P, DD, DC, ...) oppure null
  sigla  : sigla da scrivere davanti al nome (PT, DD, ...)
  abbr   : abbreviazione originale ESPN
  indice : posizione nell'ordine dei ruoli
  lato   : -1 sinistra, 0 centro, 1 destra
  preciso: true se il ruolo è quello esatto
*/

function trovaRuoloPartita(p, atleta) {

  const candidati =
    candidatiRuoloPartita(p, atleta);

  let generico = null;

  for (const c of candidati) {

    const abbr =
      String(c.abbr || "")
        .trim()
        .toUpperCase();

    const nome =
      String(c.nome || "")
        .trim()
        .toLowerCase();

    // le riserve hanno "SUB" / "Substitute": non è un ruolo
    if (
      abbr === "SUB" ||
      nome.includes("substitute")
    ) {
      continue;
    }

    const eGenerico =
      abbr === "M" ||
      abbr === "D" ||
      abbr === "F" ||
      nome === "midfielder" ||
      nome === "defender" ||
      nome === "forward" ||
      nome === "striker" ||
      nome === "attacker";

    if (!eGenerico) {

      const codice =
        codiceRuoloFormazione(
          c.abbr,
          c.nome
        );

      if (codice) {

        return {

          codice,

          sigla:
            siglaVisibileRuolo(codice),

          abbr:
            c.abbr || c.nome,

          indice:
            ORDINE_RUOLI_FORMAZIONE.indexOf(
              codice
            ),

          lato:
            latoRuoloFormazione(
              c.abbr,
              c.nome
            ),

          preciso: true

        };

      }

    } else if (!generico) {

      generico = c;

    }

  }

  /*
  Il portiere ha SEMPRE formationPlace = 1:
  regola sicura anche quando ESPN scrive solo "M".
  */

  if (
    p?.starter === true &&
    Number(p?.formationPlace) === 1
  ) {

    return {

      codice: "P",

      sigla: "PT",

      abbr:
        (candidati[0] && candidati[0].abbr) ||
        "formationPlace=1",

      indice: 0,

      lato: 0,

      preciso: true

    };

  }

  if (generico) {

    const abbr =
      String(generico.abbr || "")
        .trim()
        .toUpperCase();

    const nome =
      String(generico.nome || "")
        .trim()
        .toLowerCase();

    let chiave = "F";

    if (abbr === "M" || nome.startsWith("mid")) {
      chiave = "M";
    } else if (abbr === "D" || nome.startsWith("def")) {
      chiave = "D";
    }

    return {

      codice: null,

      sigla:
        RUOLI_GENERICI_REPARTO[chiave].sigla,

      abbr:
        generico.abbr || generico.nome,

      indice:
        RUOLI_GENERICI_REPARTO[chiave].indice,

      lato: 0,

      preciso: false

    };

  }

  return {

    codice: null,

    sigla: null,

    abbr: null,

    indice: 99,

    lato: 0,

    preciso: false

  };

}


/* ============================================================
   TABELLA DEI MODULI E DEI RUOLI

   Per ogni modulo: le righe (difesa - centrocampo - attacco)
   e i 10 ruoli di movimento, scritti da destra verso sinistra
   (il portiere PT è sempre presente e non è nell'elenco).
============================================================ */

const MODULI_RUOLI = [

  /* ---------- DIFESA A 4 ---------- */

  {
    nome: "4-4-2 Classico",
    righe: [4, 4, 2],
    ruoli: ["DD", "DC", "DC", "DS", "ED", "CC", "CC", "ES", "ATT", "ATT"]
  },

  {
    nome: "4-4-2 a Rombo (4-1-2-1-2)",
    righe: [4, 1, 2, 1, 2],
    ruoli: ["DD", "DC", "DC", "DS", "CDC", "CC", "CC", "COC", "ATT", "ATT"]
  },

  {
    nome: "4-3-3 Classico",
    righe: [4, 3, 3],
    ruoli: ["DD", "DC", "DC", "DS", "CC", "CDC", "CC", "CDA", "ATT", "CSA"]
  },

  {
    nome: "4-3-3 Falso Nueve",
    righe: [4, 3, 3],
    ruoli: ["DD", "DC", "DC", "DS", "CC", "CDC", "CC", "CDA", "COC", "CSA"]
  },

  {
    nome: "4-3-3 Offensivo",
    righe: [4, 3, 3],
    ruoli: ["DD", "DC", "DC", "DS", "CC", "CC", "COC", "CDA", "ATT", "CSA"]
  },

  {
    nome: "4-3-3 Difensivo (Doppio Mediano)",
    righe: [4, 3, 3],
    ruoli: ["DD", "DC", "DC", "DS", "CDC", "CDC", "CC", "CDA", "ATT", "CSA"]
  },

  {
    nome: "4-2-3-1 Classico",
    righe: [4, 2, 3, 1],
    ruoli: ["DD", "DC", "DC", "DS", "CDC", "CDC", "ED", "COC", "ES", "ATT"]
  },

  {
    nome: "4-2-3-1 Stretto",
    righe: [4, 2, 3, 1],
    ruoli: ["DD", "DC", "DC", "DS", "CDC", "CDC", "COC", "COC", "COC", "ATT"]
  },

  {
    nome: "4-3-1-2",
    righe: [4, 3, 1, 2],
    ruoli: ["DD", "DC", "DC", "DS", "CC", "CDC", "CC", "COC", "ATT", "ATT"]
  },

  {
    nome: "4-3-2-1 (Albero di Natale)",
    righe: [4, 3, 2, 1],
    ruoli: ["DD", "DC", "DC", "DS", "CC", "CDC", "CC", "COC", "COC", "ATT"]
  },

  {
    nome: "4-1-4-1",
    righe: [4, 1, 4, 1],
    ruoli: ["DD", "DC", "DC", "DS", "CDC", "ED", "CC", "CC", "ES", "ATT"]
  },

  {
    nome: "4-5-1 Classico",
    righe: [4, 5, 1],
    ruoli: ["DD", "DC", "DC", "DS", "ED", "CC", "CDC", "CC", "ES", "ATT"]
  },

  {
    nome: "4-2-2-2",
    righe: [4, 2, 2, 2],
    ruoli: ["DD", "DC", "DC", "DS", "CDC", "CDC", "COC", "COC", "ATT", "ATT"]
  },

  {
    nome: "4-2-4",
    righe: [4, 2, 4],
    ruoli: ["DD", "DC", "DC", "DS", "CC", "CC", "CDA", "ATT", "ATT", "CSA"]
  },

  /* ---------- DIFESA A 3 ---------- */

  {
    nome: "3-5-2 Classico",
    righe: [3, 5, 2],
    ruoli: ["DC", "DC", "DC", "ADA", "CC", "CDC", "CC", "ASA", "ATT", "ATT"]
  },

  {
    nome: "3-5-2 Offensivo",
    righe: [3, 5, 2],
    ruoli: ["DC", "DC", "DC", "ADA", "CC", "CC", "COC", "ASA", "ATT", "ATT"]
  },

  {
    nome: "3-5-1-1",
    righe: [3, 5, 1, 1],
    ruoli: ["DC", "DC", "DC", "ADA", "CC", "CDC", "CC", "ASA", "COC", "ATT"]
  },

  {
    nome: "3-4-3 Classico",
    righe: [3, 4, 3],
    ruoli: ["DC", "DC", "DC", "ED", "CC", "CC", "ES", "CDA", "ATT", "CSA"]
  },

  {
    nome: "3-4-3 Stretto",
    righe: [3, 4, 3],
    ruoli: ["DC", "DC", "DC", "ED", "CC", "CC", "ES", "COC", "COC", "ATT"]
  },

  {
    nome: "3-4-1-2",
    righe: [3, 4, 1, 2],
    ruoli: ["DC", "DC", "DC", "ED", "CC", "CC", "ES", "COC", "ATT", "ATT"]
  },

  {
    nome: "3-4-2-1",
    righe: [3, 4, 2, 1],
    ruoli: ["DC", "DC", "DC", "ED", "CC", "CC", "ES", "COC", "COC", "ATT"]
  },

  {
    nome: "3-1-4-2",
    righe: [3, 1, 4, 2],
    ruoli: ["DC", "DC", "DC", "CDC", "ED", "CC", "CC", "ES", "ATT", "ATT"]
  },

  {
    nome: "3-3-3-1 (Bielsista)",
    righe: [3, 3, 3, 1],
    ruoli: ["DC", "DC", "DC", "CDC", "CC", "CC", "COC", "CDA", "CSA", "ATT"]
  },

  /* ---------- DIFESA A 5 ---------- */

  {
    nome: "5-3-2 Classico",
    righe: [5, 3, 2],
    ruoli: ["ADA", "DC", "DC", "DC", "ASA", "CC", "CDC", "CC", "ATT", "ATT"]
  },

  {
    nome: "5-3-2 Offensivo",
    righe: [5, 3, 2],
    ruoli: ["ADA", "DC", "DC", "DC", "ASA", "CC", "CC", "COC", "ATT", "ATT"]
  },

  {
    nome: "5-2-1-2",
    righe: [5, 2, 1, 2],
    ruoli: ["ADA", "DC", "DC", "DC", "ASA", "CC", "CC", "COC", "ATT", "ATT"]
  },

  {
    nome: "5-2-3 (5-2-1-2 Variante)",
    righe: [5, 2, 3],
    ruoli: ["ADA", "DC", "DC", "DC", "ASA", "CC", "CC", "CDA", "ATT", "CSA"]
  },

  {
    nome: "5-4-1 Classico (Catenaccio)",
    righe: [5, 4, 1],
    ruoli: ["ADA", "DC", "DC", "DC", "ASA", "ED", "CC", "CC", "ES", "ATT"]
  },

  {
    nome: "5-4-1 a Diamante",
    righe: [5, 4, 1],
    ruoli: ["ADA", "DC", "DC", "DC", "ASA", "CDC", "CC", "CC", "COC", "ATT"]
  },

  {
    nome: "5-1-3-1",
    righe: [5, 1, 3, 1],
    ruoli: ["ADA", "DC", "DC", "DC", "ASA", "CDC", "ED", "COC", "ES", "ATT"]
  }

];


/* ============================================================
   ASSEGNAZIONE RUOLI DAL MODULO (CONSERVATA, NON PIÙ USATA)
============================================================ */

const FAMIGLIA_RUOLO_FORMAZIONE = {

  P: "P",

  DD: "DIF",
  DC: "DIF",
  DS: "DIF",
  ADA: "DIF",
  ASA: "DIF",

  CDC: "MED",
  CC: "MED",
  ED: "MED",
  ES: "MED",
  COC: "MED",

  CDA: "ATT",
  CSA: "ATT",
  ATT: "ATT"

};


/*
Reparti in cui un ruolo può trovarsi:
le ali arretrate stanno in difesa o a centrocampo,
le ali avanzate e il COC a centrocampo o in attacco.
*/

const FAMIGLIE_COMPATIBILI_FORMAZIONE = {

  ADA: ["DIF", "MED"],
  ASA: ["DIF", "MED"],

  CDA: ["MED", "ATT"],
  CSA: ["MED", "ATT"],
  COC: ["MED", "ATT"]

};


/*
Profondità in campo (0 = portiere, 5 = attacco),
usata per capire quanto due ruoli sono vicini.
*/

const PROFONDITA_RUOLO_FORMAZIONE = {

  P: 0,

  DD: 1,
  DC: 1,
  DS: 1,

  ADA: 1.5,
  ASA: 1.5,

  CDC: 2,

  CC: 3,

  ED: 3.4,
  ES: 3.4,

  COC: 4,

  CDA: 4.6,
  CSA: 4.6,

  ATT: 5

};


/*
Lato naturale del ruolo: -1 sinistra, +1 destra.
I ruoli centrali non sono qui (valgono 0).
*/

const LATO_RUOLO_FORMAZIONE = {

  DS: -1,
  ASA: -1,
  ES: -1,
  CSA: -1,

  DD: 1,
  ADA: 1,
  ED: 1,
  CDA: 1

};


/*
SCHEMI "formationPlace" -> ruolo per i moduli più usati.
*/

const SCHEMI_FORMATION_PLACE = {

  "4-4-2": {
    1: "P",
    2: "DD", 5: "DC", 6: "DC", 3: "DS",
    7: "ED", 4: "CC", 8: "CC", 11: "ES",
    9: "ATT", 10: "ATT"
  },

  "4-3-3": {
    1: "P",
    2: "DD", 5: "DC", 6: "DC", 3: "DS",
    4: "CDC", 8: "CC", 10: "CC",
    7: "CDA", 9: "ATT", 11: "CSA"
  },

  "4-2-3-1": {
    1: "P",
    2: "DD", 5: "DC", 6: "DC", 3: "DS",
    4: "CDC", 8: "CDC",
    7: "ED", 10: "COC", 11: "ES",
    9: "ATT"
  },

  "4-1-4-1": {
    1: "P",
    2: "DD", 5: "DC", 6: "DC", 3: "DS",
    4: "CDC",
    7: "ED", 8: "CC", 10: "CC", 11: "ES",
    9: "ATT"
  }

};


/*
"4-2-3-1" oppure "4231" -> [4, 2, 3, 1]
Restituisce null se il modulo non è valido
(la somma deve essere 10, i giocatori di movimento).
*/

function righeDaModulo(modulo) {

  if (!modulo) {
    return null;
  }

  const testo =
    String(
      typeof modulo === "object"
        ? (modulo.displayName || modulo.name || "")
        : modulo
    ).trim();

  if (!testo) {
    return null;
  }

  let numeri;

  if (/[^0-9]/.test(testo)) {

    numeri =
      testo
        .split(/[^0-9]+/)
        .filter(Boolean)
        .map(Number);

  } else {

    numeri =
      testo
        .split("")
        .map(Number);

  }

  if (
    numeri.length < 3 ||
    numeri.some(function (n) {
      return !Number.isFinite(n) || n <= 0;
    })
  ) {
    return null;
  }

  const somma =
    numeri.reduce(function (a, b) {
      return a + b;
    }, 0);

  if (somma !== 10) {
    return null;
  }

  return numeri;

}


function stesseRighe(a, b) {

  if (a.length !== b.length) {
    return false;
  }

  for (let i = 0; i < a.length; i++) {

    if (a[i] !== b[i]) {
      return false;
    }

  }

  return true;

}


/* ------------------------------------------------------------
   MODULO NON PRESENTE IN TABELLA: ruoli generici
   (da destra verso sinistra)
------------------------------------------------------------ */

function ruoliGenericiPerModulo(righe, c) {

  const ruoli = [];

  const numeroRighe = righe.length - 2;

  // ---- difesa ----
  const d = righe[0];

  if (d <= 3) {

    for (let i = 0; i < d; i++) {
      ruoli.push("DC");
    }

  } else if (d === 4) {

    const ali =
      (c.ASA || 0) >= 1 &&
      (c.ADA || 0) >= 1;

    ruoli.push(
      ...(
        ali
          ? ["ADA", "DC", "DC", "ASA"]
          : ["DD", "DC", "DC", "DS"]
      )
    );

  } else if (d === 5) {

    const terzini =
      (c.DD || 0) + (c.DS || 0) >= 2 &&
      (c.ASA || 0) + (c.ADA || 0) === 0;

    ruoli.push(
      ...(
        terzini
          ? ["DD", "DC", "DC", "DC", "DS"]
          : ["ADA", "DC", "DC", "DC", "ASA"]
      )
    );

  } else {

    for (let i = 0; i < d; i++) {
      ruoli.push("DC");
    }

  }

  // ---- centrocampo ----
  const centro5 =
    (c.CDC || 0) >= 1
      ? "CDC"
      : "CC";

  for (let i = 1; i <= numeroRighe; i++) {

    const n = righe[i];
    const prima = i === 1;
    const ultima = i === numeroRighe;
    const piuRighe = numeroRighe > 1;

    if (n === 1) {

      ruoli.push(
        (!piuRighe || prima)
          ? "CDC"
          : ultima
            ? "COC"
            : "CC"
      );

    } else if (n === 2) {

      if (piuRighe && prima) {

        ruoli.push("CDC", "CDC");

      } else if (piuRighe && ultima) {

        ruoli.push(
          ...(
            (c.ED || 0) >= 1 &&
            (c.ES || 0) >= 1
              ? ["ED", "ES"]
              : ["COC", "COC"]
          )
        );

      } else {

        ruoli.push("CC", "CC");

      }

    } else if (n === 3) {

      if (piuRighe && ultima) {

        ruoli.push("ED", "COC", "ES");

      } else {

        ruoli.push(
          "CC",
          (c.CDC || 0) >= 1 ? "CDC" : "CC",
          "CC"
        );

      }

    } else if (n === 4) {

      ruoli.push("ED", "CC", "CC", "ES");

    } else if (n === 5) {

      ruoli.push(
        ...(
          d === 3 && prima
            ? ["ADA", "CC", centro5, "CC", "ASA"]
            : ["ED", "CC", centro5, "CC", "ES"]
        )
      );

    } else {

      for (let j = 0; j < n; j++) {
        ruoli.push("CC");
      }

    }

  }

  // ---- attacco ----
  const a = righe[righe.length - 1];

  if (a === 1) {

    ruoli.push("ATT");

  } else if (a === 2) {

    ruoli.push("ATT", "ATT");

  } else if (a === 3) {

    ruoli.push("CDA", "ATT", "CSA");

  } else if (a === 4) {

    ruoli.push("CDA", "ATT", "ATT", "CSA");

  } else {

    for (let j = 0; j < a; j++) {
      ruoli.push("ATT");
    }

  }

  return ruoli;

}


/*
Trasforma righe + ruoli in 10 "posti":
ognuno ha ruolo, reparto della riga e lato naturale.
*/

function postiDaRuoli(righe, ruoli) {

  const posti = [];

  let k = 0;

  righe.forEach(function (n, indiceRiga) {

    const famiglia =
      indiceRiga === 0
        ? "DIF"
        : indiceRiga === righe.length - 1
          ? "ATT"
          : "MED";

    for (let j = 0; j < n; j++) {

      const codice = ruoli[k];

      posti.push({

        codice,

        famiglia,

        lato:
          LATO_RUOLO_FORMAZIONE[codice] !== undefined
            ? LATO_RUOLO_FORMAZIONE[codice]
            : 0,

        indiceSlot: k

      });

      k++;

    }

  });

  return posti;

}


/* ------------------------------------------------------------
   ALGORITMO UNGHERESE (abbinamento a costo minimo)
------------------------------------------------------------ */

function abbinamentoCostoMinimo(costi) {

  const n = costi.length;
  const m = costi[0].length;

  const u = new Array(n + 1).fill(0);
  const v = new Array(m + 1).fill(0);
  const p = new Array(m + 1).fill(0);
  const via = new Array(m + 1).fill(0);

  for (let i = 1; i <= n; i++) {

    p[0] = i;

    let j0 = 0;

    const minv = new Array(m + 1).fill(Infinity);
    const usato = new Array(m + 1).fill(false);

    do {

      usato[j0] = true;

      const i0 = p[j0];

      let delta = Infinity;
      let j1 = 0;

      for (let j = 1; j <= m; j++) {

        if (usato[j]) {
          continue;
        }

        const corrente =
          costi[i0 - 1][j - 1] - u[i0] - v[j];

        if (corrente < minv[j]) {
          minv[j] = corrente;
          via[j] = j0;
        }

        if (minv[j] < delta) {
          delta = minv[j];
          j1 = j;
        }

      }

      for (let j = 0; j <= m; j++) {

        if (usato[j]) {
          u[p[j]] += delta;
          v[j] -= delta;
        } else {
          minv[j] -= delta;
        }

      }

      j0 = j1;

    } while (p[j0] !== 0);

    do {

      const j1 = via[j0];

      p[j0] = p[j1];

      j0 = j1;

    } while (j0);

  }

  const risultato = new Array(n).fill(-1);

  for (let j = 1; j <= m; j++) {

    if (p[j]) {
      risultato[p[j] - 1] = j - 1;
    }

  }

  return risultato;

}


/*
Costo di mettere un giocatore (con i suoi indizi) in un posto.
Più è basso, meglio è.
*/

function costoPosto(profilo, posto) {

  if (!profilo.famiglia) {
    return 2;
  }

  const famiglieOk =
    (
      profilo.codice &&
      FAMIGLIE_COMPATIBILI_FORMAZIONE[profilo.codice]
    ) ||
    [profilo.famiglia];

  if (!famiglieOk.includes(posto.famiglia)) {
    return 6;
  }

  let costo = 0;

  if (profilo.codice) {

    if (profilo.codice !== posto.codice) {

      costo +=
        1 +
        0.6 *
          Math.abs(
            PROFONDITA_RUOLO_FORMAZIONE[profilo.codice] -
            PROFONDITA_RUOLO_FORMAZIONE[posto.codice]
          );

    }

    if (profilo.lato !== null) {

      costo +=
        0.8 *
        Math.abs(profilo.lato - posto.lato);

    }

  } else {

    costo += 0.5;

  }

  if (profilo.schema) {

    if (profilo.schema !== posto.codice) {

      costo +=
        FAMIGLIA_RUOLO_FORMAZIONE[profilo.schema] ===
        posto.famiglia
          ? 0.2
          : 0.4;

    }

  }

  return costo;

}


/*
Profili (indizi) dei giocatori di movimento.
Se schema è null, contano solo i ruoli precisi di ESPN.
*/

function profiliGiocatori(titolari, indiciMovimento, schema) {

  return indiciMovimento.map(function (i) {

    const t = titolari[i];
    const rp = t.ruoloPartita;

    let codice =
      rp.preciso &&
      rp.codice &&
      rp.codice !== "P"
        ? rp.codice
        : null;

    if (
      !codice &&
      schema &&
      schema[t.posto] &&
      schema[t.posto] !== "P"
    ) {
      codice = schema[t.posto];
    }

    let famiglia = null;

    if (codice) {

      famiglia =
        FAMIGLIA_RUOLO_FORMAZIONE[codice];

    } else if (rp.sigla === "D") {

      famiglia = "DIF";

    } else if (rp.sigla === "C") {

      famiglia = "MED";

    } else if (rp.sigla === "A") {

      famiglia = "ATT";

    }

    let lato = null;

    if (codice) {

      lato =
        LATO_RUOLO_FORMAZIONE[codice] !== undefined
          ? LATO_RUOLO_FORMAZIONE[codice]
          : (rp.lato || 0) * 0.5;

    }

    return {

      codice,

      famiglia,

      lato,

      posto: t.posto,

      schema:
        (
          schema &&
          schema[t.posto] &&
          schema[t.posto] !== "P"
        )
          ? schema[t.posto]
          : null

    };

  });

}


/*
Tra le varianti date, sceglie quella con il costo totale minore.
Restituisce { variante, posti, abbinamento, costo }.
*/

function scegliVariante(varianti, profili) {

  let migliore = null;

  for (const variante of varianti) {

    const posti =
      postiDaRuoli(
        variante.righe,
        variante.ruoli
      );

    if (posti.length !== 10) {
      continue;
    }

    const costi =
      profili.map(function (pr) {

        return posti.map(function (po) {

          return (
            costoPosto(pr, po) +
            (Number(pr.posto) || 99) * 0.0001
          );

        });

      });

    const abbinamento =
      abbinamentoCostoMinimo(costi);

    if (
      abbinamento.some(function (a) {
        return a < 0;
      })
    ) {
      continue;
    }

    let costo = 0;

    abbinamento.forEach(function (a, k) {
      costo += costi[k][a];
    });

    if (
      !migliore ||
      costo < migliore.costo - 0.000001
    ) {

      migliore = {
        variante,
        posti,
        abbinamento,
        costo
      };

    }

  }

  return migliore;

}


function contaCodici(profili) {

  const conteggi = {};

  profili.forEach(function (pr) {

    if (pr.codice) {

      conteggi[pr.codice] =
        (conteggi[pr.codice] || 0) + 1;

    }

  });

  return conteggi;

}


/*
Applica ai titolari il ruolo assegnato dal modulo.
(CONSERVATA, NON PIÙ USATA)
*/

function assegnaRuoliDaModulo(titolari, modulo) {

  if (titolari.length !== 11) {
    return null;
  }

  // ---- portiere: formationPlace 1, oppure ruolo "P" ----
  let indicePortiere =
    titolari.findIndex(function (t) {
      return t.posto === 1;
    });

  if (indicePortiere === -1) {

    indicePortiere =
      titolari.findIndex(function (t) {
        return t.ruoloPartita.codice === "P";
      });

  }

  if (indicePortiere === -1) {
    return null;
  }

  const indiciMovimento = [];

  titolari.forEach(function (t, i) {

    if (i !== indicePortiere) {
      indiciMovimento.push(i);
    }

  });

  const righeModulo =
    righeDaModulo(modulo);

  let scelta = null;

  let profili = null;

  if (righeModulo) {

    // ---------- modulo noto: varianti della tabella ----------
    const schema =
      SCHEMI_FORMATION_PLACE[righeModulo.join("-")] ||
      null;

    profili =
      profiliGiocatori(
        titolari,
        indiciMovimento,
        schema
      );

    let candidati =
      MODULI_RUOLI.filter(function (v) {
        return stesseRighe(v.righe, righeModulo);
      });

    if (candidati.length === 0) {

      candidati = [{

        nome:
          righeModulo.join("-"),

        righe:
          righeModulo,

        ruoli:
          ruoliGenericiPerModulo(
            righeModulo,
            contaCodici(profili)
          )

      }];

    }

    scelta =
      scegliVariante(candidati, profili);

    const precisi =
      profili.filter(function (pr) {
        return pr.codice;
      }).length;

    if (
      scelta &&
      scelta.costo > 1.6 &&
      precisi >= 8
    ) {

      const alternativa =
        scegliVariante(
          MODULI_RUOLI,
          profili
        );

      if (
        alternativa &&
        alternativa.costo + 1 <= scelta.costo
      ) {
        scelta = alternativa;
      }

    }

  } else {

    // ---------- modulo assente: riconosciuto dai ruoli ----------
    const profiliPrecisi =
      profiliGiocatori(
        titolari,
        indiciMovimento,
        null
      ).filter(function (pr) {
        return pr.codice;
      });

    if (profiliPrecisi.length < 8) {
      return null;
    }

    const prova =
      scegliVariante(
        MODULI_RUOLI,
        profiliPrecisi
      );

    if (!prova || prova.costo > 1.2) {
      return null;
    }

    const schema =
      SCHEMI_FORMATION_PLACE[
        prova.variante.righe.join("-")
      ] || null;

    profili =
      profiliGiocatori(
        titolari,
        indiciMovimento,
        schema
      );

    scelta =
      scegliVariante(
        [prova.variante],
        profili
      );

  }

  if (!scelta) {
    return null;
  }

  // ---- scrittura dei ruoli ----
  function scrivi(t, codice, indice) {

    const sigla =
      siglaVisibileRuolo(codice);

    t.giocatore.cognome =
      sigla + ": " + t.cognomeBase;

    t.giocatore.ruolo =
      sigla;

    t.giocatore.ruoloEsteso =
      NOMI_RUOLI_FORMAZIONE[codice] || null;

    t.indice = indice;

    t.lato = 0;

  }

  scrivi(titolari[indicePortiere], "P", -1);

  indiciMovimento.forEach(function (i, k) {

    const posto = scelta.posti[scelta.abbinamento[k]];

    scrivi(titolari[i], posto.codice, posto.indiceSlot);

  });

  return {
    nome: scelta.variante.nome,
    righe: scelta.variante.righe
  };

}


function ruoloItaliano(ruolo, nomeEsteso) {

  if (!ruolo && !nomeEsteso) {
    return null;
  }

  const r =
    String(ruolo || "")
      .trim()
      .toUpperCase();

  const n =
    String(nomeEsteso || "")
      .toLowerCase();

  if (
    r === "SUB" ||
    n.includes("substitute")
  ) {
    return "Riserva";
  }

  return (
    codiceRuoloFormazione(
      ruolo,
      nomeEsteso
    ) ||
    ruolo ||
    nomeEsteso
  );

}


/* ============================================================
   ALLENATORE

   ESPN restituisce spesso "coach"/"coaches" come ARRAY
   di oggetti (es. [{ firstName, lastName, displayName }]),
   non come oggetto singolo.
============================================================ */

function estraiAllenatore(r, data, idSquadra) {

  const candidati = [

    r?.coach,
    r?.coaches,
    r?.team?.coach,
    r?.team?.coaches

  ];

  for (const candidato of candidati) {

    if (!candidato) {
      continue;
    }

    const lista =
      Array.isArray(candidato)
        ? candidato
        : [candidato];

    for (const elemento of lista) {

      if (!elemento) {
        continue;
      }

      const nome =
        elemento?.displayName ||
        elemento?.fullName ||
        elemento?.name ||
        elemento?.athlete?.displayName ||
        elemento?.athlete?.fullName ||
        (
          elemento?.firstName &&
          elemento?.lastName
            ? elemento.firstName +
              " " +
              elemento.lastName
            : null
        );

      if (nome) {
        return nome;
      }

    }

  }

  /*
  FALLBACK:
  ESPN può mettere il coach dentro boxscore.teams
  */

  const teams =
    data?.boxscore?.teams ||
    [];

  if (Array.isArray(teams)) {

    for (const squadra of teams) {

      if (
        idSquadra &&
        squadra?.team?.id &&
        String(squadra.team.id) !== String(idSquadra)
      ) {
        continue;
      }

      const candidatiBoxscore = [
        squadra?.coach,
        squadra?.coaches
      ];

      for (
        const candidato of candidatiBoxscore
      ) {

        if (!candidato) {
          continue;
        }

        const lista =
          Array.isArray(candidato)
            ? candidato
            : [candidato];

        for (
          const elemento of lista
        ) {

          const nome =
            elemento?.displayName ||
            elemento?.fullName ||
            elemento?.name ||
            elemento?.athlete?.displayName ||
            elemento?.athlete?.fullName ||
            (
              elemento?.firstName &&
              elemento?.lastName
                ? elemento.firstName +
                  " " +
                  elemento.lastName
                : null
            );

          if (nome) {
            return nome;
          }

        }

      }

    }

  }

  return null;

}


/* ============================================================
   FORMAZIONI

   METODO (blocchi del modulo, dal portiere verso l'attacco):

   1. PORTIERE = il giocatore più vicino alla porta (ruolo G,
      oppure formationPlace 1). Si scrive per primo.
   2. Il MODULO si divide in BLOCCHI (righe). Esempio 4-2-3-1:
      blocco 1 = 4 difensori, blocco 2 = 2 mediani,
      blocco 3 = 3 trequartisti, blocco 4 = 1 attaccante.
   3. I 10 giocatori di movimento si mettono in fila per
      VICINANZA AL PORTIERE; poi si tagliano nei blocchi:
      i primi 4 formano il blocco 1, i 2 successivi il blocco 2,
      i 3 successivi il blocco 3, l'ultimo il blocco 4.
   4. Dentro OGNI blocco i giocatori si scrivono da SINISTRA
      a DESTRA.
   5. Nome = iniziale + punto + resto del nome (es. "J. Butez").

   Il testo pronto è in formazioni.casa.testo / .trasferta.testo:
   "(4-2-3-1): J. Butez, ..., A. Douvikas"
   formazioni.casa.blocchi mostra i blocchi uno per uno.
============================================================ */

function testoModulo(valore) {

  if (valore === null || valore === undefined) {
    return null;
  }

  if (
    typeof valore === "string" ||
    typeof valore === "number"
  ) {

    const testo =
      String(valore).trim();

    return testo || null;

  }

  if (typeof valore === "object") {

    const testo =
      String(
        valore.displayName ||
        valore.name ||
        valore.abbreviation ||
        ""
      ).trim();

    return testo || null;

  }

  return null;

}


/*
Raccoglie le etichette di posizione ESPN del giocatore
(ruolo che ha in questa partita, poi quello abituale).
*/

function etichettePosizioneGiocatore(p) {

  const atleta = p?.athlete || {};

  const lista = [
    p?.position,
    p?.formationPosition,
    p?.lineupPosition,
    p?.positionName,
    p?.positionAbbreviation,
    atleta?.position
  ];

  const risultati = [];

  lista.forEach(function (v) {

    if (!v) {
      return;
    }

    if (typeof v === "string") {

      risultati.push({
        abbr: v.trim().toUpperCase(),
        nome: v.trim().toLowerCase()
      });

      return;

    }

    if (typeof v === "object") {

      risultati.push({
        abbr: String(v.abbreviation || v.shortName || "").trim().toUpperCase(),
        nome: String(v.displayName || v.name || v.text || "").trim().toLowerCase()
      });

    }

  });

  return risultati;

}


/*
VICINANZA AL PORTIERE (profondità):
0 = portiere, 1 = difensori, 1.5 = terzini a tutta fascia,
2 = mediani, 3 = centrocampisti, 3.4 = esterni di centrocampo,
4 = trequartisti, 4.6 = ali, 5 = attaccanti.
null = sconosciuta (ruolo mancante).
*/

function profonditaRuoloGiocatore(abbr, nome) {

  if (abbr === "SUB" || nome.includes("substitute")) {
    return null;
  }

  if (abbr === "G" || abbr === "GK" || nome.includes("goalkeeper")) {
    return 0;
  }

  if (
    ["RWB", "LWB"].includes(abbr) ||
    nome.includes("wing back") ||
    nome.includes("wingback") ||
    nome.includes("wing-back")
  ) {
    return 1.5;
  }

  if (["RB", "LB", "CD", "CD-L", "CD-R", "CB", "LCB", "RCB", "SW", "D"].includes(abbr)) {
    return 1;
  }

  if (
    nome.includes("defender") ||
    nome.includes("sweeper") ||
    nome.includes("back")
  ) {
    return 1;
  }

  if (
    ["DM", "CDM", "DM-L", "DM-R"].includes(abbr) ||
    nome.includes("defensive mid")
  ) {
    return 2;
  }

  if (["CM", "CM-L", "CM-R"].includes(abbr)) {
    return 3;
  }

  if (["RM", "LM"].includes(abbr)) {
    return 3.4;
  }

  if (
    ["AM", "CAM", "AM-L", "AM-R", "SS"].includes(abbr) ||
    nome.includes("attacking mid") ||
    nome.includes("second striker")
  ) {
    return 4;
  }

  if (
    ["RW", "LW", "RF", "LF"].includes(abbr) ||
    nome.includes("winger")
  ) {
    return 4.6;
  }

  if (
    ["CF", "CF-L", "CF-R", "F", "FW", "ST"].includes(abbr) ||
    nome.includes("forward") ||
    nome.includes("striker")
  ) {
    return 5;
  }

  if (
    abbr === "M" ||
    nome === "midfielder" ||
    nome.includes("midfield")
  ) {
    return 3;
  }

  return null;

}


/*
Lato: -1 sinistra, 0 centro, 1 destra.
*/

function latoRuoloGiocatore(abbr, nome) {

  // ruoli larghi (terzini, esterni, ali): più esterni di tutti
  if (["LB", "LWB", "LM", "LW", "LF"].includes(abbr)) {
    return -2;
  }

  if (["RB", "RWB", "RM", "RW", "RF"].includes(abbr)) {
    return 2;
  }

  if (abbr.endsWith("-L") || abbr === "LCB") {
    return -1;
  }

  if (abbr.endsWith("-R") || abbr === "RCB") {
    return 1;
  }

  if (nome.includes("left")) {
    return -1;
  }

  if (nome.includes("right")) {
    return 1;
  }

  return 0;

}


function analizzaPosizioneGiocatore(p) {

  const etichette = etichettePosizioneGiocatore(p);

  let profondita = null;
  let lato = 0;
  let trovato = false;

  for (const e of etichette) {

    const d = profonditaRuoloGiocatore(e.abbr, e.nome);

    if (d === null) {
      continue;
    }

    const generico = ["M", "D", "F"].includes(e.abbr);

    if (!trovato) {

      profondita = d;
      lato = latoRuoloGiocatore(e.abbr, e.nome);
      trovato = true;

      if (!generico) {
        break;
      }

    } else if (!generico) {

      profondita = d;
      lato = latoRuoloGiocatore(e.abbr, e.nome);

      break;

    }

  }

  return {
    profondita: profondita,
    lato: lato
  };

}


/*
SCHEMI formationPlace -> numero del blocco (0 = difesa).
Servono SOLO per i giocatori di cui ESPN non scrive il ruolo:
in quel caso la vicinanza al portiere si ricava dal
formationPlace. Se il modulo non è qui, quei giocatori
vengono messi in fondo.
*/

const BLOCCHI_FORMATION_PLACE = {

  "4-4-2": {
    2: 0, 3: 0, 5: 0, 6: 0,
    4: 1, 7: 1, 8: 1, 11: 1,
    9: 2, 10: 2
  },

  "4-3-3": {
    2: 0, 3: 0, 5: 0, 6: 0,
    4: 1, 8: 1, 10: 1,
    7: 2, 9: 2, 11: 2
  },

  "4-2-3-1": {
    2: 0, 3: 0, 5: 0, 6: 0,
    4: 1, 8: 1,
    7: 2, 10: 2, 11: 2,
    9: 3
  },

  "4-1-4-1": {
    2: 0, 3: 0, 5: 0, 6: 0,
    4: 1,
    7: 2, 8: 2, 10: 2, 11: 2,
    9: 3
  },

  "4-3-1-2": {
    2: 0, 3: 0, 5: 0, 6: 0,
    4: 1, 7: 1, 8: 1,
    10: 2,
    9: 3, 11: 3
  },

  "3-5-2": {
    4: 0, 5: 0, 6: 0,
    2: 1, 3: 1, 7: 1, 8: 1, 10: 1,
    9: 2, 11: 2
  },

  "3-4-3": {
    4: 0, 5: 0, 6: 0,
    2: 1, 3: 1, 8: 1, 10: 1,
    7: 2, 9: 2, 11: 2
  },

  "5-3-2": {
    2: 0, 3: 0, 4: 0, 5: 0, 6: 0,
    7: 1, 8: 1, 10: 1,
    9: 2, 11: 2
  }

};


/*
Divide i 10 giocatori di movimento nei BLOCCHI del modulo.

1. ogni giocatore ha una "distanza dal portiere";
2. chi non ha il ruolo la riceve dal formationPlace
   (se il modulo è nello schema), altrimenti va in fondo;
3. si mettono tutti in fila dal più vicino al più lontano;
4. si taglia la fila nei blocchi (4, poi 2, poi 3, poi 1...);
5. dentro ogni blocco: da sinistra a destra.
*/

function dividiInBlocchi(movimento, righe, modulo) {

  const schema =
    BLOCCHI_FORMATION_PLACE[
      righe.join("-")
    ] || null;

  const maxRiga =
    Math.max(righe.length - 1, 1);

  movimento.forEach(function (t) {

    if (t.profondita !== null) {

      t.distanza = t.profondita;

    } else if (
      schema &&
      schema[t.posto] !== undefined
    ) {

      // blocco -> distanza (da 1 = difesa a 5 = attacco)
      t.distanza =
        1 + (schema[t.posto] / maxRiga) * 4;

    } else {

      t.distanza = 99;

    }

  });

  const infila =
    movimento.slice().sort(function (a, b) {

      return (
        (a.distanza - b.distanza) ||
        (a.posto - b.posto) ||
        (a.ordine - b.ordine)
      );

    });

  const blocchi = [];

  let inizio = 0;

  for (const n of righe) {

    const blocco =
      infila
        .slice(inizio, inizio + n)
        .sort(function (a, b) {

          // SINISTRA -> DESTRA
          return (
            (a.lato - b.lato) ||
            (a.posto - b.posto) ||
            (a.ordine - b.ordine)
          );

        });

    blocchi.push(blocco);

    inizio += n;

  }

  return blocchi;

}


function creaFormazioni(
  data,
  home,
  away
) {

  const risultato = {

    casa: null,
    trasferta: null

  };


  const rosters =
    data?.rosters ||
    data?.lineups ||
    [];


  if (!Array.isArray(rosters)) {
    return risultato;
  }


  for (
    const r of rosters
  ) {

    const modulo =
      testoModulo(r?.formation) ||
      testoModulo(r?.formationUsed) ||
      testoModulo(r?.formationName) ||
      testoModulo(r?.lineup?.formation) ||
      (
        r?.team?.id &&
        home?.team?.id &&
        String(r.team.id) === String(home.team.id)
          ? testoModulo(home?.formation)
          : null
      ) ||
      (
        r?.team?.id &&
        away?.team?.id &&
        String(r.team.id) === String(away.team.id)
          ? testoModulo(away?.formation)
          : null
      ) ||
      null;


    const formazione = {

      modulo: modulo,

      allenatore:
        estraiAllenatore(
          r,
          data,
          r?.team?.id
        ),

      titolari: [],

      riserve: [],

      blocchi: [],

      testo: ""

    };


    const giocatori =
      r?.roster ||
      r?.athletes ||
      [];


    if (
      !Array.isArray(giocatori)
    ) {
      continue;
    }


    const esisteTitolareEsplicito =
      giocatori.some(function (g) {

        return (
          g?.starter === true ||
          g?.lineupStatus === "starter" ||
          g?.status === "starter"
        );

      });


    const titolari = [];

    const riserve = [];


    giocatori.forEach(function (p, ordine) {

      const atleta =
        p?.athlete ||
        p;


      /*
      NOME COMPLETO: iniziale + punto, poi tutto
      il resto del nome e cognome (es. "J. Butez").
      */

      const nomeCompleto =
        atleta?.fullName ||
        atleta?.displayName ||
        atleta?.shortName ||
        atleta?.name ||
        "";

      const nome =
        ultimoCognome(
          nomeCompleto
        );


      if (!nome) {
        return;
      }


      const numero =
        p?.jersey ||
        atleta?.jersey ||
        null;


      const posto =
        Number(p?.formationPlace) || 99;


      const titolare =
        p?.starter === true ||
        p?.lineupStatus === "starter" ||
        p?.status === "starter" ||
        (
          !esisteTitolareEsplicito &&
          Number(p?.formationPlace) >= 1 &&
          Number(p?.formationPlace) <= 11
        );


      const pos =
        analizzaPosizioneGiocatore(p);


      const oggetto = {

        nome: nome,

        numero: numero,

        posto: posto,

        ordine: ordine,

        profondita: pos.profondita,

        lato: pos.lato,

        ruoliESPN:
          etichettePosizioneGiocatore(p)
            .map(function (e) {
              return e.abbr || e.nome;
            })
            .join(" / ")

      };


      if (titolare) {

        titolari.push(oggetto);

      } else {

        riserve.push(oggetto);

      }

    });


    // ---------- 1. PORTIERE (il più vicino alla porta) ----------

    let indicePortiere =
      titolari.findIndex(function (t) {
        return t.profondita === 0;
      });

    if (indicePortiere === -1) {

      indicePortiere =
        titolari.findIndex(function (t) {
          return t.posto === 1;
        });

    }

    const portiere =
      indicePortiere >= 0
        ? titolari[indicePortiere]
        : null;


    const movimento =
      titolari.filter(function (t, i) {
        return i !== indicePortiere;
      });


    // ---------- 2. BLOCCHI DEL MODULO ----------

    const righe =
      righeDaModulo(modulo);

    let blocchi = [];

    if (righe && movimento.length === 10) {

      blocchi =
        dividiInBlocchi(
          movimento,
          righe,
          modulo
        );

    } else {

      // modulo mancante/non valido: un solo blocco
      // in ordine di vicinanza al portiere
      blocchi = [
        movimento.slice().sort(function (a, b) {

          const pa =
            a.profondita === null ? 99 : a.profondita;

          const pb =
            b.profondita === null ? 99 : b.profondita;

          return (
            (pa - pb) ||
            (a.lato - b.lato) ||
            (a.posto - b.posto) ||
            (a.ordine - b.ordine)
          );

        })
      ];

    }


    // ---------- 3. ELENCO FINALE ----------

    let titolariFinali = [];

    if (portiere) {
      titolariFinali.push(portiere);
    }

    blocchi.forEach(function (blocco) {
      titolariFinali = titolariFinali.concat(blocco);
    });


    formazione.titolari =
      titolariFinali.map(function (t) {

        return {
          cognome: t.nome,
          numero: t.numero,
          titolare: true
        };

      });


    formazione.riserve =
      riserve.map(function (t) {

        return {
          cognome: t.nome,
          numero: t.numero,
          titolare: false
        };

      });


    formazione.blocchi =
      [
        portiere
          ? [portiere.nome]
          : []
      ].concat(
        blocchi.map(function (blocco) {
          return blocco.map(function (t) {
            return t.nome;
          });
        })
      );


    /*
    DIAGNOSTICA: mostra, per ogni titolare, i dati che
    ESPN manda davvero e in quale blocco è finito.
    */

    formazione.diagnostica =
      [
        portiere
          ? { blocco: 0, g: portiere }
          : null
      ]
        .concat(
          blocchi.map(function (blocco, i) {
            return blocco.map(function (t) {
              return { blocco: i + 1, g: t };
            });
          }).reduce(function (a, b) {
            return a.concat(b);
          }, [])
        )
        .filter(Boolean)
        .map(function (x) {
          return {
            blocco: x.blocco,
            nome: x.g.nome,
            formationPlace: x.g.posto === 99 ? null : x.g.posto,
            ruoliESPN: x.g.ruoliESPN,
            distanzaPortiere: x.g.profondita,
            lato: x.g.lato
          };
        });


    // Testo pronto: (4-2-3-1): J. Butez, A. Valle, ...
    formazione.testo =
      "(" + (modulo || "") + "): " +
      formazione.titolari
        .map(function (t) {
          return t.cognome;
        })
        .join(", ");


    const idSquadra =
      r?.team?.id;


    if (
      idSquadra &&
      String(idSquadra) ===
        String(home?.team?.id)
    ) {

      risultato.casa =
        formazione;

    }


    if (
      idSquadra &&
      String(idSquadra) ===
        String(away?.team?.id)
    ) {

      risultato.trasferta =
        formazione;

    }

  }


  return risultato;

}


/* ============================================================
   RIGORI
============================================================ */

function creaRigori(data, competition) {

  /*
   * ============================================================
   * RIGORI / CALCI DI RIGORE
   *
   * La partita viene considerata terminata ai rigori SOLO quando
   * ESPN fornisce un'indicazione esplicita dello shootout.
   *
   * NON usiamo:
   *   - "penalties"
   *   - "pens"
   *
   * da soli, perché possono comparire anche in altri contesti.
   * ============================================================
   */

  const risultatoVuoto = {
    partitaTerminataAiRigori: false,
    casa: null,
    trasferta: null
  };


  if (!data) {
    return risultatoVuoto;
  }


  // ============================================================
  // FUNZIONI INTERNE
  // ============================================================

  function testoCompleto(obj) {

    if (!obj) {
      return "";
    }

    const parti = [

      obj?.status?.type?.text,
      obj?.status?.type?.description,
      obj?.status?.type?.name,
      obj?.status?.type?.id,

      obj?.status?.text,
      obj?.status?.description,

      obj?.header?.competitions?.[0]?.status?.type?.text,
      obj?.header?.competitions?.[0]?.status?.type?.description,

      obj?.header?.competitions?.[0]?.status?.type?.name,

      obj?.header?.competitions?.[0]?.notes,

      obj?.header?.notes,

      obj?.notes,

      obj?.description,
      obj?.text

    ];

    return parti
      .filter(function (x) {
        return x !== null &&
               x !== undefined &&
               String(x).trim() !== "";
      })
      .map(function (x) {
        return String(x);
      })
      .join(" ")
      .toLowerCase();
  }


  function trovaTestoRicorsivo(obj, profondita) {

    if (!obj || profondita > 5) {
      return "";
    }

    if (
      typeof obj === "string" ||
      typeof obj === "number"
    ) {
      return String(obj);
    }

    if (Array.isArray(obj)) {

      return obj
        .map(function (elemento) {
          return trovaTestoRicorsivo(
            elemento,
            profondita + 1
          );
        })
        .filter(Boolean)
        .join(" ");

    }

    if (typeof obj === "object") {

      const chiaviInteressanti = [

        "text",
        "description",
        "name",
        "shortText",
        "detail",
        "shortDetail",
        "type",
        "notes",
        "note"

      ];

      const parti = [];

      for (const chiave of chiaviInteressanti) {

        if (
          obj[chiave] !== undefined &&
          obj[chiave] !== null
        ) {

          parti.push(
            trovaTestoRicorsivo(
              obj[chiave],
              profondita + 1
            )
          );

        }

      }

      return parti
        .filter(Boolean)
        .join(" ");

    }

    return "";

  }


  function numeroValido(valore) {

    if (
      valore === null ||
      valore === undefined ||
      valore === ""
    ) {
      return null;
    }

    const numero =
      Number(valore);

    if (!Number.isFinite(numero)) {
      return null;
    }

    return numero;
  }


  // ============================================================
  // 1. CERCA INDICAZIONI ESPLICITE DI SHOOTOUT
  // ============================================================

  const testiDaControllare = [

    testoCompleto(data),

    trovaTestoRicorsivo(
      data?.header,
      0
    ),

    trovaTestoRicorsivo(
      data?.header?.competitions,
      0
    ),

    trovaTestoRicorsivo(
      data?.competitions,
      0
    ),

    trovaTestoRicorsivo(
      data?.plays,
      0
    ),

    trovaTestoRicorsivo(
      data?.situation,
      0
    )

  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();


  /*
   * SOLO queste espressioni possono confermare
   * che si tratta di uno shootout.
   */

  const shootoutEsplicito =
    /penalty\s*shoot-?out/i.test(
      testiDaControllare
    ) ||
    /shoot-?out/i.test(
      testiDaControllare
    ) ||
    /series\s+of\s+penalties/i.test(
      testiDaControllare
    ) ||
    /penalty\s+shootout/i.test(
      testiDaControllare
    ) ||
    /calci\s+di\s+rigore/i.test(
      testiDaControllare
    ) ||
    /serie\s+di\s+rigori/i.test(
      testiDaControllare
    );


  // ============================================================
  // 2. CERCA I RISULTATI DELLO SHOOTOUT
  // ============================================================

  let casa = null;
  let trasferta = null;


  /*
   * ESPN può usare diversi campi.
   * Li controlliamo senza considerarli da soli come prova
   * che la partita sia terminata ai rigori.
   */

  const competizione =
    data?.header?.competitions?.[0] ||
    data?.competitions?.[0] ||
    competition ||
    null;


  const competitors =
    competizione?.competitors ||
    data?.header?.competitions?.[0]?.competitors ||
    data?.competitors ||
    [];


  if (Array.isArray(competitors)) {

    for (const squadra of competitors) {

      const homeAway =
        String(
          squadra?.homeAway ||
          ""
        ).toLowerCase();

      const shootoutScore =
        numeroValido(
          squadra?.shootoutScore
        );

      const penaltyScore =
        numeroValido(
          squadra?.penaltyScore
        );

      const penalties =
        numeroValido(
          squadra?.penalties
        );

      const rigori =
        shootoutScore !== null
          ? shootoutScore
          : (
              penaltyScore !== null
                ? penaltyScore
                : penalties
            );


      if (rigori === null) {
        continue;
      }


      if (homeAway === "home") {

        casa = rigori;

      } else if (
        homeAway === "away"
      ) {

        trasferta = rigori;

      }

    }

  }


  // ============================================================
  // 3. CERCA EVENTUALI SHOOTOUT NEI PLAY
  // ============================================================

  if (
    casa === null ||
    trasferta === null
  ) {

    const plays =
      Array.isArray(data?.plays)
        ? data.plays
        : [];


    for (const play of plays) {

      const testoPlay =
        trovaTestoRicorsivo(
          play,
          0
        ).toLowerCase();


      if (
        !/shoot-?out|penalty\s*shoot|serie\s+di\s+rigori|calci\s+di\s+rigore/i.test(
          testoPlay
        )
      ) {
        continue;
      }


      const valore =
        numeroValido(
          play?.scoreValue
        );


      const team =
        play?.team?.homeAway ||
        play?.team?.homeAwayType ||
        "";


      if (
        valore !== null &&
        String(team).toLowerCase() === "home"
      ) {

        casa = valore;

      }

      if (
        valore !== null &&
        String(team).toLowerCase() === "away"
      ) {

        trasferta = valore;

      }

    }

  }


  // ============================================================
  // 4. CONTROLLO FINALE
  // ============================================================

  const punteggiShootoutValidi =
    casa !== null &&
    trasferta !== null &&
    casa >= 0 &&
    trasferta >= 0 &&
    casa !== trasferta;


  const partitaTerminataAiRigori =
    shootoutEsplicito ||
    punteggiShootoutValidi;


  // ============================================================
  // 5. PARTITA NON AI RIGORI
  // ============================================================

  if (!partitaTerminataAiRigori) {

    return risultatoVuoto;

  }


  // ============================================================
  // 6. PARTITA AI RIGORI
  // ============================================================

  return {

    partitaTerminataAiRigori: true,

    casa:
      casa !== null
        ? casa
        : null,

    trasferta:
      trasferta !== null
        ? trasferta
        : null

  };

}

/* ============================================================
   MVP
============================================================ */

function trovaMVP(data) {

  const candidates = [

    data?.gameInfo?.mvp,

    data?.header?.competitions?.[0]?.mvp,

    data?.leaders?.mvp,

    data?.leaders?.MVP,

    data?.boxscore?.mvp,

    data?.boxscore?.gameInfo?.mvp

  ];

  function estraiMVP(valore) {

    if (!valore) {
      return null;
    }

    if (typeof valore === "string") {
      return ultimoCognome(valore);
    }

    if (
      valore?.displayName
    ) {
      return ultimoCognome(
        valore.displayName
      );
    }

    if (
      valore?.fullName
    ) {
      return ultimoCognome(
        valore.fullName
      );
    }

    if (
      valore?.athlete?.displayName
    ) {
      return ultimoCognome(
        valore.athlete.displayName
      );
    }

    if (
      valore?.player?.displayName
    ) {
      return ultimoCognome(
        valore.player.displayName
      );
    }

    if (Array.isArray(valore)) {

      for (
        const elemento of valore
      ) {

        const nome =
          elemento?.athlete?.displayName ||
          elemento?.athlete?.fullName ||
          elemento?.player?.displayName ||
          elemento?.player?.fullName ||
          elemento?.displayName ||
          elemento?.fullName ||
          null;

        if (nome) {

          return ultimoCognome(
            nome
          );

        }

      }

    }

    return null;
  }

  for (
    const valore of candidates
  ) {

    const mvp =
      estraiMVP(valore);

    if (mvp) {
      return mvp;
    }

  }

  return null;
}


/* ============================================================
   DEBUG FORMAZIONI

   Si attiva aggiungendo &debug=1 all'URL.
   Mostra come ESPN scrive davvero i ruoli.
============================================================ */

function creaDebugFormazioni(data) {

  const rosters =
    data?.rosters ||
    data?.lineups ||
    [];

  if (!Array.isArray(rosters)) {
    return [];
  }

  return rosters.map(function (r) {

    const giocatori =
      Array.isArray(r?.roster)
        ? r.roster
        : Array.isArray(r?.athletes)
          ? r.athletes
          : [];

    return {

      squadra:
        r?.team?.displayName ||
        null,

      homeAway:
        r?.homeAway ||
        null,

      modulo:
        r?.formation ||
        null,

      chiaviRoster:
        Object.keys(r || {}),

      esempi:
        giocatori
          .slice(0, 12)
          .map(function (p) {

            const copia =
              Object.assign({}, p);

            delete copia.stats;
            delete copia.links;

            copia.chiaviGiocatore =
              Object.keys(p || {});

            if (p?.athlete) {

              copia.athlete = {

                displayName:
                  p.athlete.displayName ||
                  null,

                position:
                  p.athlete.position ||
                  null,

                chiaviAtleta:
                  Object.keys(p.athlete)

              };

            }

            return copia;

          })

    };

  });

}


/* ============================================================
   CRONACA

   MOSTRA SOLO GLI EVENTI RILEVANTI:
   gol, autogol, rigori, cartellini,
   sostituzioni, inizio/fine partita,
   inizio/fine tempi, interruzioni
   (es. infortuni) e tempo di recupero.

   I GOL SU RIGORE VENGONO SCRITTI CON (Rig.).
============================================================ */

function testoItalianoEvento(evento) {

  const tipo = evento?.tipo || "";
  const giocatore = evento?.giocatore || null;
  const assist = evento?.assist || null;
  const squadra = evento?.squadra || null;
  const rig = evento?.rigore ? " (Rig.)" : "";

  const suffissoSquadra =
    squadra ? ` (${squadra})` : "";

  switch (tipo) {

    case "Gol":

      return (
        giocatore
          ? `Gol di ${giocatore}${rig}${suffissoSquadra}`
          : `Gol${rig}${suffissoSquadra}`
      ) + (
        assist
          ? ` - assist di ${assist}`
          : ""
      );

    case "Autogol":

      return giocatore
        ? `Autogol di ${giocatore}${suffissoSquadra}`
        : `Autogol${suffissoSquadra}`;

    case "Rigore":

      return giocatore
        ? `Calcio di rigore per ${giocatore}${suffissoSquadra}`
        : `Calcio di rigore${suffissoSquadra}`;

    case "Ammonizione":

      return giocatore
        ? `Cartellino giallo per ${giocatore}${suffissoSquadra}`
        : `Cartellino giallo${suffissoSquadra}`;

    case "Espulsione":

      return giocatore
        ? `Cartellino rosso per ${giocatore}${suffissoSquadra}`
        : `Cartellino rosso${suffissoSquadra}`;

    case "Sostituzione":

      return (
        squadra
          ? `Sostituzione (${squadra})`
          : "Sostituzione"
      ) + (
        giocatore
          ? `: ${giocatore}`
          : ""
      ) + (
        assist
          ? ` / ${assist}`
          : ""
      );

    case "Inizio partita":

      return "Inizia la partita.";

    case "Fine partita":

      return "Termina la partita.";

    case "Intervallo":

      return "Intervallo.";

    case "Fine primo tempo":

      return "Fine primo tempo.";

    case "Inizio secondo tempo":

      return "Inizia il secondo tempo.";

    case "Tempi supplementari":

      return "Iniziano i tempi supplementari.";

    case "Fine tempi supplementari":

      return "Fine dei tempi supplementari.";

    case "Serie di rigori":

      return "Si va ai calci di rigore.";

    case "Interruzione":

      return "Gioco interrotto.";

    case "Ripresa":

      return "Gioco ripreso.";

    case "Tempo di recupero":

      return "Tempo di recupero.";

    case "Partita posticipata":

      return "Partita posticipata.";

    case "Partita annullata":

      return "Partita annullata.";

    default:

      return tipo || "";

  }

}


const TIPI_EVENTO_CRONACA = [

  // GOL
  "Gol",
  "Autogol",

  // RIGORI
  "Rigore",
  "Rigore parato",
  "Rigore sbagliato",
  "Serie di rigori",

  // CARTELLINI
  "Ammonizione",
  "Seconda ammonizione",
  "Espulsione",

  // SOSTITUZIONI
  "Sostituzione",

  // INIZIO / FINE
  "Inizio partita",
  "Fine partita",
  "Intervallo",
  "Fine primo tempo",
  "Inizio secondo tempo",

  // TEMPI SUPPLEMENTARI
  "Tempi supplementari",
  "Inizio tempi supplementari",
  "Intervallo tempi supplementari",
  "Fine tempi supplementari",

  // INTERRUZIONI
  "Interruzione",
  "Ripresa",
  "Gioco interrotto",
  "Gioco ripreso",

  // PARTITA
  "Tempo di recupero",
  "Partita posticipata",
  "Partita annullata",

  // AZIONI DI GIOCO
  "Fallo",
  "Fallo di mano",
  "Fuorigioco",
  "Calcio d'angolo",
  "Punizione",
  "Rimessa laterale",
  "Rinvio dal fondo",
  "Calcio d'inizio",

  // TIRO
  "Tiro",
  "Tiro in porta",
  "Tiro fuori",
  "Tiro bloccato",
  "Palo",
  "Traversa",
  "Parata",

  // VAR
  "VAR",

  // INFORTUNI
  "Infortunio",

  // ALTRO
  "Assist"

];


/*
Trasforma un play ESPN in evento.
Un gol su rigore diventa tipo "Gol" con rigore = true:
il testo riporta "(Rig.)". I rigori sbagliati/parati
e la serie finale di rigori NON diventano gol.
*/

function eventoDaPlay(p) {

  const raw = String(
    (p?.text || "") + " " +
    (p?.description || "") + " " +
    (p?.type?.text || "") + " " +
    (p?.type?.name || "")
  ).toLowerCase();

  let tipo =
    traduciEvento(
      tipoEvento(p)
    );

  const autogol =
    /own goal|own-goal|autogol/.test(raw);

  const eRigore =
    p?.penaltyKick === true ||
    p?.scoringType?.name === "penalty" ||
    p?.scoringType?.abbreviation === "PK" ||
    /penalty/.test(raw);

  const eGol =
    p?.scoringPlay === true ||
    p?.isScoringPlay === true ||
    /\bscored\b|\bgoal\b|scoring/.test(raw);

  const fallito =
    /saved|missed|miss\b|shootout|shoot-out|awarded|conceded/.test(raw);

  let rigore = false;

  if (
    !autogol &&
    eRigore &&
    eGol &&
    !fallito
  ) {

    tipo = "Gol";

    rigore = true;

  }

  const evento = {

    minuto:
      minutoEvento(p),

    tipo:
      tipo,

    giocatore:
      nomeGiocatore(p),

    assist:
      assistGiocatore(p),

    squadra:
      squadraEvento(p),

    rigore:
      rigore

  };

  /*
  Il testo viene generato in italiano
  a partire dai campi strutturati,
  NON copiato dal testo originale ESPN
  (che è in inglese).
  */

  evento.testo =
    testoItalianoEvento(
      evento
    );

  return evento;

}


function creaCronaca(
  plays
) {

  if (!Array.isArray(plays)) {
    return [];
  }

  const eventiGrezzi =
    plays

      .map(function (p) {

        return eventoDaPlay(p);

      })

      .filter(function (evento) {

        return TIPI_EVENTO_CRONACA.includes(
          evento.tipo
        );

      });


  /* ==========================================================
     RIMOZIONE DUPLICATI CONSECUTIVI

     ESPN a volte restituisce lo stesso evento tecnico
     più volte di seguito (stesso minuto, stesso tipo,
     stesso testo). Li rimuoviamo per non rendere la
     cronaca confusa.
  ========================================================== */

  const eventiPuliti = [];

  for (const evento of eventiGrezzi) {

    const precedente =
      eventiPuliti[eventiPuliti.length - 1];

    const eDuplicato =
      precedente &&
      precedente.minuto === evento.minuto &&
      precedente.tipo === evento.tipo &&
      precedente.testo === evento.testo;

    if (!eDuplicato) {

      eventiPuliti.push(evento);

    }

  }

  return eventiPuliti;

}


/* ============================================================
   AGGIORNAMENTO OGNI MINUTO

   La partita si aggiorna OGNI MINUTO, tutto il giorno, per
   TUTTE le partite: finite, in programma e in corso.

   La risposta può essere riutilizzata dalla cache al massimo
   per 60 secondi: alla prima richiesta dopo un minuto i dati
   vengono riletti da ESPN.
============================================================ */

const AGGIORNAMENTO_SECONDI = 60;


/* ============================================================
   ENDPOINT
============================================================ */

module.exports =
async function handler(
  req,
  res
) {

  try {

    const id =
      req.query.id;


    const competizione =
      req.query.competizione ||
      "ita.1";


    if (!id) {

      return res.status(400).json({

        success: false,

        errore:
          "Parametro id obbligatorio"

      });

    }


    if (
      !COMPETIZIONI[competizione]
    ) {

      return res.status(400).json({

        success: false,

        errore:
          "Competizione non supportata",

        competizione

      });

    }


    const datiCompetizione =
      COMPETIZIONI[
        competizione
      ];


    /* ========================================================
       ESPN SUMMARY
    ======================================================== */

    const data =
      await espnFetch(
        "/" +
        competizione +
        "/summary?event=" +
        encodeURIComponent(id)
      );


    const competition =
      data?.header?.competitions?.[0];


    if (!competition) {

      return res.status(404).json({

        success: false,

        errore:
          "Partita non trovata"

      });

    }


    const teams =
      competition?.competitors ||
      [];


    const home =
      teams.find(
        function (x) {

          return (
            x?.homeAway ===
            "home"
          );

        }
      );


    const away =
      teams.find(
        function (x) {

          return (
            x?.homeAway ===
            "away"
          );

        }
      );


    const plays =
      Array.isArray(
        data?.plays
      )
        ? data.plays
        : Array.isArray(
            data?.keyEvents
          )
            ? data.keyEvents
            : [];


    /* ========================================================
       DATA / ORA
    ======================================================== */

    const dataOra =
      convertiDataOraItaliana(
        competition?.date ||
        data?.header?.date ||
        null
      );


    /* ========================================================
       FASE/TURNO

       PRIMA LE FINESTRE
       POI ESPN
    ======================================================== */

    const faseTurno =
      getFaseTurno(
        data,
        competition,
        competizione
      );


    /* ========================================================
       STATO
    ======================================================== */

    const stato =
      traduciStato(
        competition?.status?.type
      );


    /* ========================================================
       SQUADRE
    ======================================================== */

    const homeTeam =
      datiSquadra(home);


    const awayTeam =
      datiSquadra(away);


    /* ========================================================
       GOL "-" SE LA PARTITA È ANCORA IN PROGRAMMA

       Se la partita non è ancora iniziata,
       non mostriamo 0 ma "-".
    ======================================================== */

    if (stato === "In programma") {

      homeTeam.gol = "-";

      awayTeam.gol = "-";

    }


    /* ========================================================
       STATISTICHE
    ======================================================== */

    const statistiche =
      creaStatistiche(data);


    /* ========================================================
       FORMAZIONI
    ======================================================== */

    const formazioni =
      creaFormazioni(
        data,
        home,
        away
      );


    /* ========================================================
       ARBITRI
    ======================================================== */

    const arbitri =
      creaArbitri(
        data,
        competition
      );


    /* ========================================================
       STADIO
    ======================================================== */

    const venue =
      data?.gameInfo?.venue ||
      competition?.venue ||
      null;


    /* ========================================================
       RIGORI
    ======================================================== */

    const rigori =
      creaRigori(
        data,
        competition,
        home,
        away
      );


    /* ========================================================
       MVP
    ======================================================== */

    const mvp =
      trovaMVP(data);


    /* ========================================================
       RISPOSTA
    ======================================================== */

    res.setHeader(
      "Cache-Control",
      "public, max-age=0, s-maxage=" +
        AGGIORNAMENTO_SECONDI
    );

    return res.status(200).json({

      success: true,

      aggiornamento: {

        ogniSecondi:
          AGGIORNAMENTO_SECONDI,

        aggiornatoAlle:
          new Date().toISOString()

      },

      partita: {

        id:
          data?.header?.id ||
          id,

        data:
          dataOra.data,

        ora:
          dataOra.ora,

        competizione: {

          id:
            competizione,

          nome:
            datiCompetizione.nome,

          paese:
            datiCompetizione.paese

        },


        /*
        IMPORTANTE:
        faseTurno.valore viene dalla finestra
        quando disponibile.
        */

        faseTurno:
          faseTurno.valore,

        faseTurnoFonte:
          faseTurno.fonte,


        stato: {

          nome:
            stato,

          descrizione:
            stato,

          stato:
            stato,

          completata:
            stato === "Finita",

          minuto:
            competition?.status?.displayClock ||
            null

        },


        casa:
          homeTeam,


        trasferta:
          awayTeam,


        stadio:
          venue?.fullName ||
          venue?.displayName ||
          null,


        nome:
          (
            homeTeam?.nome ||
            ""
          ) +
          " - " +
          (
            awayTeam?.nome ||
            ""
          ),


        link: {

          partita:
            "https://www.espn.com/soccer/match/_/gameId/" +
            encodeURIComponent(id),

          statistiche:
            "https://www.espn.com/soccer/matchstats/_/gameId/" +
            encodeURIComponent(id)

        }

      },


      /* ======================================================
         INFORMAZIONI

         Nell'arbitro viene mostrato solo
         nome e cognome dell'arbitro principale.
      ====================================================== */

      info: {

        arbitro:
          arbitri.arbitro,

        stadio:
          venue?.fullName ||
          venue?.displayName ||
          null,

        citta:
          venue?.address?.city ||
          null,

        paese:
          venue?.address?.country ||
          null,

        MVP:
          mvp

      },


      /* ======================================================
         MARCATORI
      ====================================================== */

      marcatori:
        creaMarcatori(plays),


      /* ======================================================
         CARTELLINI
      ====================================================== */

      cartellini:
        creaCartellini(plays),


      /* ======================================================
         SOSTITUZIONI
      ====================================================== */

      sostituzioni:
        creaSostituzioni(plays),


      /* ======================================================
         RIGORI
      ====================================================== */

      rigori:
        rigori,


      /* ======================================================
         STATISTICHE COMPLETE
      ====================================================== */

      statistiche:
        statistiche,


      statistichePartita: {

        possessoCasa:
          statistiche.valori.possessoCasa,

        possessoTrasferta:
          statistiche.valori.possessoTrasferta,

        tiriCasa:
          statistiche.valori.tiriCasa,

        tiriTrasferta:
          statistiche.valori.tiriTrasferta,

        tiriInPortaCasa:
          statistiche.valori.tiriInPortaCasa,

        tiriInPortaTrasferta:
          statistiche.valori.tiriInPortaTrasferta,

        calciDangoloCasa:
          statistiche.valori.calciDangoloCasa,

        calciDangoloTrasferta:
          statistiche.valori.calciDangoloTrasferta,

        passaggiCasa:
          statistiche.valori.passaggiCasa,

        passaggiTrasferta:
          statistiche.valori.passaggiTrasferta,

        fuorigiocoCasa:
          statistiche.valori.fuorigiocoCasa,

        fuorigiocoTrasferta:
          statistiche.valori.fuorigiocoTrasferta

      },


      /* ======================================================
         FORMAZIONI
      ====================================================== */

      formazioni:
        formazioni,


      debugFormazioni:
        req.query.debug === "1"
          ? creaDebugFormazioni(data)
          : undefined,


      /* ======================================================
         CRONACA (SOLO EVENTI RILEVANTI)
      ====================================================== */

      cronaca:
        creaCronaca(plays),


      /* ======================================================
         EVENTI COMPLETI
      ====================================================== */

      eventi:
        plays.map(
          function (p) {

            const e =
              eventoDaPlay(p);

            return {

              id:
                p?.id ||
                null,

              minuto:
                e.minuto,

              tipo:
                e.tipo,

              giocatore:
                e.giocatore,

              assist:
                e.assist,

              squadra:
                e.squadra,

              testo:
                e.testo

            };

          }
        )

    });


  }

  catch (errore) {

    console.error(
      "Errore /api/partita:",
      errore
    );


    return res.status(500).json({

      success: false,

      errore:
        errore?.message ||
        "Errore interno del server"

    });

  }

};
