/* ============================================================
   EVENEMENTEN OVER ZWEDEN IN NEDERLAND
   De pagina agenda.html toont automatisch alle evenementen
   die nog moeten komen, op datum en per maand gegroepeerd.
   Afgelopen evenementen verdwijnen vanzelf.

   NIEUW EVENEMENT TOEVOEGEN:
   Kopieer het voorbeeldblok hieronder (zonder de // aan het begin
   van elke regel), plak het tussen de rechte haken van de lijst en
   pas de gegevens aan:
      datum         jaar-maand-dag, bijvoorbeeld "2026-12-13"
      einddatum     laatste dag bij meerdaagse evenementen, anders ""
      datums        alleen bij losse speeldata (bijvoorbeeld een film die op
                    drie dagen draait): lijst van alle data, zoals
                    datums: ["2026-12-10", "2026-12-13", "2026-12-20"]
                    Laat dit weg als het niet nodig is.
      titel         naam van het evenement
      soort         bijvoorbeeld "Lezing", "Film", "Concert",
                    "Tentoonstelling", "Viering", "Kerstmarkt"
      plaats        stad en eventueel locatie
      beschrijving  één of twee zinnen, in je eigen woorden
      link          adres van de pagina van de organisator
   De volgorde in de lijst maakt niet uit.

   Voorbeeld:
   // { datum: "2026-12-13", einddatum: "",
   //   titel: "Luciaviering", soort: "Viering",
   //   plaats: "Rotterdam",
   //   beschrijving: "Traditionele Luciaviering met koor en processie.",
   //   link: "https://www.voorbeeld.nl" },
   ============================================================ */
const evenementen = [

  { datum: "2026-12-09", einddatum: "",
    titel: "Aansteken van de Zweedse kerstboom",
    soort: "Viering", plaats: "Den Haag, Lange Voorhout",
    beschrijving: "Traditionele ceremonie waarbij de lichtjes in de Zweedse kerstboom worden ontstoken, met een Luciakoor.",
    link: "https://denhaag.com/nl/node/14387" },

  { datum: "2026-12-10", einddatum: "",
    datums: ["2026-12-10", "2026-12-11", "2026-12-13", "2026-12-20"],
    titel: "Persona van Ingmar Bergman",
    soort: "Film", plaats: "Delft, Filmhuis Lumen",
    beschrijving: "Onderdeel van de filmreeks Focus on Ingmar Bergman. De film wordt in het Zweeds en Engels gesproken; er zijn Nederlandse ondertitels.",
    link: "https://filmhuis-lumen.nl/films/persona-focus-on-ingmar-bergman/" },

  { datum: "2026-12-10", einddatum: "2027-02-17",
    titel: "Winter Light – de films van Ingmar Bergman",
    soort: "Film", plaats: "Amsterdam, Eye Filmmuseum",
    beschrijving: "Programma met films, gesprekken en evenementen rond Ingmar Bergman, waaronder zes digitaal gerestaureerde klassiekers zoals Persona en Het zevende zegel.",
    link: "https://www.eyefilm.nl/programma/winter-light/1728024" },

  { datum: "2026-12-11", einddatum: "",
    titel: "Lucia met de Young Professionals",
    soort: "Viering", plaats: "Amsterdam, Stromma",
    beschrijving: "Luciaviering voor de Young Professionals. Leden melden zich aan via de website; niet-leden kunnen zich als gast aanmelden via een formulier.",
    link: "https://swedishchamber.nl/events/december-11-lucia-with-the-young-professionals/" },

  { datum: "2026-12-12", einddatum: "2026-12-13",
    titel: "Zweedse Kerstmarkt Groningen",
    soort: "Kerstmarkt", plaats: "Groningen, Suikerfabriek",
    beschrijving: "Overdekte kerstmarkt in de voormalige suikerfabriek met meer dan honderd Scandinavische pop-upwinkels, Zweeds eten, live muziek en workshops, zoals het maken van een smörgåstårta (Zweedse broodtaart) of een Zweeds kerstlampje.",
    link: "https://zweedsekerstmarkt.nl/" },

  { datum: "2026-12-12", einddatum: "",
    titel: "Luciaconcert van Svenska Högtidskören in Den Haag",
    soort: "Concert", plaats: "Den Haag, Kloosterkerk",
    beschrijving: "Concert met traditionele Zweedse Lucialiederen rond het lichtfeest.",
    link: "https://denhaag.com/nl/agenda/swedish-festivity-choir-lucia-concert" },

  { datum: "2026-12-12", einddatum: "",
    titel: "Sankta Lucia – zing mee",
    soort: "Viering", plaats: "Zeist, De Klinker en Oosterkerk",
    beschrijving: "Zangproject voor iedereen die wil meezingen: na de repetitie volgen een kaarslichtprocessie en een uitvoering in de Oosterkerk, waar ook publiek welkom is.",
    link: "https://kunstenhuis.stager.co/shop/default/events/111705661" },

  { datum: "2026-12-14", einddatum: "2027-01-26",
    titel: "Een winter met Bergman",
    soort: "Film", plaats: "Haarlem, Schuur",
    beschrijving: "Zes films van Ingmar Bergman, waaronder Persona en Fanny och Alexander, op losse speeldagen. Sommige voorstellingen hebben een inleiding.",
    link: "https://www.schuur.nl/ingmar-bergman" },

  { datum: "2026-12-20", einddatum: "",
    titel: "Fanny och Alexander van Ingmar Bergman",
    soort: "Film", plaats: "Delft, Filmhuis Lumen",
    beschrijving: "Onderdeel van de filmreeks Focus on Ingmar Bergman.",
    link: "https://filmhuis-lumen.nl/films/fanny-and-alexander-english-subs/" },

  { datum: "2026-12-31", einddatum: "",
    titel: "Het zevende zegel van Ingmar Bergman",
    soort: "Film", plaats: "Bergen, Filmtheater Cinebergen",
    beschrijving: "Het zevende zegel (Det sjunde inseglet) is te zien in een digitale restauratie, vanaf 31 december. De film is Zweeds gesproken en Nederlands ondertiteld.",
    link: "https://www.cinebergen.nl/film/the-seventh-seal-digitale-restauratie/" },

  { datum: "2026-06-26", einddatum: "2027-01-24",
    titel: "Marit Törnqvist – Verborgen verhalen",
    soort: "Tentoonstelling", plaats: "Dordrecht, Nationaal Onderwijsmuseum",
    beschrijving: "Meer dan honderd originele tekeningen van de Zweeds-Nederlandse illustrator Marit Törnqvist, bekend van haar illustraties bij boeken van Astrid Lindgren. De tentoonstelling is verlengd tot 24 januari 2027.",
    link: "https://www.onderwijsmuseum.nl/tentoonstelling/marit-toernqvist-verborgen-verhalen" },

  { datum: "2027-01-29", einddatum: "",
    titel: "Frihetstiden – Zweedse muziek uit de achttiende eeuw",
    soort: "Concert", plaats: "Den Haag, Maranathakerk",
    beschrijving: "Concert met Zweedse muziek uit de achttiende eeuw, de Frihetstiden (Tijd van de Vrijheid), toen er in Zweden publieke concerten ontstonden en de muziek langzaam van barok naar classicisme opschoof, met onder meer werk van Johan Helmich Roman.",
    link: "https://musicaantica.stager.co/shop/default/events/111674489" },

  { datum: "2027-01-28", einddatum: "2027-02-07",
    titel: "International Film Festival Rotterdam (IFFR)",
    soort: "Film", plaats: "Rotterdam",
    beschrijving: "Op IFFR draaien regelmatig Zweedse films. Controleer op de website welke er in 2027 te zien zijn.",
    link: "https://iffr.com/nl" }

];


/* ============================================================
   HIERONDER NIETS AANPASSEN
   Deze code zet de evenementen op de pagina.
   ============================================================ */
/* ---- Gedeelde functies: ook gebruikt door de homepage (homepage.js) ---- */
function maakDatum(tekst) {
  const d = tekst.split("-").map(Number);
  return new Date(d[0], d[1] - 1, d[2]);
}
function vandaagDatum() {
  const vandaag = new Date();
  vandaag.setHours(0, 0, 0, 0);
  return vandaag;
}
// Resterende speeldata (alleen bij evenementen met een lijst "datums"):
// data die voorbij zijn verdwijnen vanzelf.
function resterend(e) {
  if (!e.datums) { return []; }
  const vandaag = vandaagDatum();
  return e.datums.filter(function (d) { return maakDatum(d) >= vandaag; });
}
function laatsteDatum(e) {
  if (e.datums && e.datums.length) { return e.datums[e.datums.length - 1]; }
  return e.einddatum || e.datum;
}
// De datum waarmee het evenement in de lijst staat: de eerstvolgende
// speeldatum, of de startdatum.
function eerstvolgende(e) {
  const rest = resterend(e);
  return rest.length ? rest[0] : e.datum;
}
// Een evenement dat al loopt (bijvoorbeeld een tentoonstelling)
// staat onder de huidige maand.
function groepDatum(e) {
  const vandaag = vandaagDatum();
  const start = maakDatum(eerstvolgende(e));
  return start < vandaag ? vandaag : start;
}
function loopt(e) {
  return !e.datums && maakDatum(e.datum) < vandaagDatum();
}
// Anker: de naam van een regel op de agendapagina (bijvoorbeeld
// /agenda#persona-van-ingmar-bergman). Komt alleen uit de titel, dus het
// verandert niet als de getoonde datum verschuift. Staan er twee komende
// evenementen met dezelfde titel, dan krijgt de tweede "-2" erachter.
let ankerKaart = null;
function ankerVan(e) {
  if (!ankerKaart) {
    ankerKaart = new Map();
    const geteld = {};
    const vandaag = vandaagDatum();
    evenementen.forEach(function (x) {
      if (maakDatum(laatsteDatum(x)) < vandaag) { return; }
      const basis = x.titel.toLowerCase()
        .normalize("NFD").replace(/[̀-ͯ]/g, "")
        .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
      geteld[basis] = (geteld[basis] || 0) + 1;
      ankerKaart.set(x, geteld[basis] > 1 ? basis + "-" + geteld[basis] : basis);
    });
  }
  return ankerKaart.get(e) || "";
}
// Alle evenementen die nog niet voorbij zijn, in de volgorde van de agenda
function komendeEvenementen() {
  const vandaag = vandaagDatum();
  return evenementen
    .filter(function (e) { return maakDatum(laatsteDatum(e)) >= vandaag; })
    .sort(function (a, b) { return groepDatum(a) - groepDatum(b); });
}

(function () {
  const lijstElement = document.getElementById("evenementen-lijst");
  if (!lijstElement) { return; }

  function korteDatum(datum) {
    return datum.toLocaleDateString("nl-NL", { day: "numeric", month: "long" });
  }
  // "10, 13 en 20 december" (of "30 november en 3 december")
  function datumLijst(data) {
    const d = data.map(maakDatum);
    const zelfdeMaand = d.every(function (x) { return x.getMonth() === d[0].getMonth(); });
    const delen = zelfdeMaand
      ? d.map(function (x) { return String(x.getDate()); })
      : d.map(korteDatum);
    let tekst = delen.length > 1
      ? delen.slice(0, -1).join(", ") + " en " + delen[delen.length - 1]
      : delen[0];
    if (zelfdeMaand) { tekst += " " + d[0].toLocaleDateString("nl-NL", { month: "long" }); }
    return tekst;
  }

  const komend = komendeEvenementen();

  if (komend.length === 0) {
    const leeg = document.createElement("p");
    leeg.className = "leeg";
    leeg.textContent = "Binnenkort vind je hier evenementen over Zweden in Nederland.";
    lijstElement.appendChild(leeg);
    return;
  }

  let huidigeMaand = "";
  let maandLijst = null;

  komend.forEach(function (e) {
    const datum = maakDatum(eerstvolgende(e));
    const maand = groepDatum(e).toLocaleDateString("nl-NL", { month: "long", year: "numeric" });

    if (maand !== huidigeMaand) {
      huidigeMaand = maand;
      const kop = document.createElement("h2");
      kop.className = "agenda-maand";
      kop.textContent = maand.charAt(0).toUpperCase() + maand.slice(1);
      lijstElement.appendChild(kop);
      maandLijst = document.createElement("ul");
      maandLijst.className = "agenda-items";
      lijstElement.appendChild(maandLijst);
    }

    const item = document.createElement("li");
    item.className = "agenda-item";
    item.id = ankerVan(e);

    const datumBlok = document.createElement("time");
    datumBlok.className = "agenda-datum";
    datumBlok.dateTime = eerstvolgende(e);
    const dag = document.createElement("span");
    dag.className = "agenda-dag";
    datumBlok.appendChild(dag);
    if (loopt(e)) {
      dag.textContent = "Nu";
      dag.classList.add("agenda-nu");
      datumBlok.classList.add("agenda-datum-nu");
    } else {
      dag.textContent = datum.getDate();
      const weekdag = document.createElement("span");
      weekdag.className = "agenda-weekdag";
      weekdag.textContent = datum.toLocaleDateString("nl-NL", { weekday: "short" });
      datumBlok.appendChild(weekdag);
    }

    const inhoud = document.createElement("div");
    const soort = document.createElement("div");
    soort.className = "agenda-meta";
    const label = document.createElement("span");
    label.className = "typelabel";
    label.textContent = e.soort;
    soort.appendChild(label);
    if (e.plaats) {
      const plaats = document.createElement("span");
      plaats.className = "agenda-plaats";
      plaats.textContent = e.plaats;
      soort.appendChild(plaats);
    }
    const titel = document.createElement("h3");
    titel.textContent = e.titel;

    const details = document.createElement("p");
    details.className = "agenda-details";
    const delen = [];
    const rest = resterend(e);
    if (rest.length > 1) { delen.push(datumLijst(rest)); }
    if (e.einddatum) { delen.push("t/m " + korteDatum(maakDatum(e.einddatum))); }
    details.textContent = delen.join(" · ");

    const tekst = document.createElement("p");
    tekst.textContent = e.beschrijving;

    inhoud.append(soort, titel);
    if (delen.length) { inhoud.appendChild(details); }
    inhoud.appendChild(tekst);

    if (e.link) {
      const link = document.createElement("a");
      link.className = "agenda-link";
      link.href = e.link;
      link.target = "_blank";
      link.rel = "noopener";
      link.textContent = "Meer informatie ↗";
      inhoud.appendChild(link);
    }

    item.append(datumBlok, inhoud);
    maandLijst.appendChild(item);
  });

  // Komt de bezoeker via een link met een anker (bijvoorbeeld vanaf de
  // homepage), dan scrollt de pagina naar die regel. Dit moet hier,
  // omdat de lijst pas door dit script wordt opgebouwd.
  if (location.hash.length > 1) {
    let naam = location.hash.slice(1);
    try { naam = decodeURIComponent(naam); } catch (fout) { /* laat de naam zoals hij is */ }
    const doel = document.getElementById(naam);
    if (doel) { doel.scrollIntoView(); }
  }
})();
