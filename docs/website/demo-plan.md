# Publieke Tapwijs-demo — plan en stand van zaken

*Doel: een klikbare demo op de website ("probeer het prototype"), zonder echte
data, zonder productieclaims, zonder dat bezoekers elkaars rommel zien.*

## Wat al bestond

Tapwijs heeft naast de desktop-app een **webversie**: dezelfde code en dezelfde
rekenkern, geserveerd door een kleine Node-server (`npm run web`, poort 3000).
Die versie is in deze werksessie gebouwd, gestart en getest: de app draait
volledig in de browser, met de demo-gegevens (38 dranken, 4 forfaits, 2
voorbeeldfeesten).

## Wat is toegevoegd (klaar, getest)

1. **Demo-modus op de server** (`TAPWIJS_DEMO=1`): bezoekers delen één
   demo-databank, dus die wordt bij het opstarten en daarna elk uur
   (instelbaar via `TAPWIJS_DEMO_RESET_MIN`) volledig gewist en opnieuw gevuld
   met de fictieve demo-gegevens. Bezoekers mogen dus gerust klikken, invullen
   en spelen — het veegt zichzelf schoon.
2. **Demo-banner in de app**: bovenaan elke pagina, alleen in de webdemo:
   *"Demo-omgeving — alle gegevens zijn fictief en worden elke 60 minuten
   gewist. Geen echte data, geen productieomgeving."* Dit is de zichtbare
   demo-markering uit de discipline-regels van de studie (§4.3), nu in code.
   In de desktop-app bij de feestzaaluitbater verschijnt de banner niet.
3. **Dockerfile**: één bestand waarmee elke moderne host de demo bouwt en
   draait. Typecheck, build en alle 34 domeintests slagen.

## Wat jij nog moet doen (± een half uur + DNS-wachttijd)

**Netlify kan dit niet hosten** — Netlify serveert statische bestanden, en de
demo heeft een draaiende Node-server met een databank nodig. Kies een kleine
Node-host; de gratis/goedkoopste lagen volstaan ruim:

- **Render.com** (aanrader, eenvoudigst): New → Web Service → koppel deze
  GitHub-repo → runtime "Docker" → deploy. Klaar.
- Alternatieven: Railway.app, Fly.io — zelfde idee, ook via de Dockerfile.

Daarna:

1. Voeg in Render een **custom domain** toe: `demo.tothemoonandback.be`.
2. Zet bij je DNS (waar tothemoonandback.be beheerd wordt) een **CNAME**
   `demo` → het Render-adres dat je krijgt (bv. `tapwijs-demo.onrender.com`).
3. Zet op de website een knop: **"Probeer het prototype"** →
   `https://demo.tothemoonandback.be`.

*Let op bij Render free tier: de dienst "slaapt" na 15 minuten stilte en heeft
dan ±30–60 s om wakker te worden bij het eerste bezoek. Voor een portfolio-demo
is dat meestal aanvaardbaar; de betalende laag (±$7/maand) heeft het niet.*

## Waarom dit veilig is

- Alleen fictieve gegevens (het bestaande demo-seed: Brusselse bar, verzonnen
  feesten), elk uur automatisch teruggezet.
- De banner maakt op elk scherm duidelijk dat dit geen productie is — dezelfde
  eerlijke grens die de studie voorschrijft: het prototype inspireert en
  de-riskt; robuust maken is de volgende stap.
- Geen accounts, geen persoonsgegevens, geen cloudsync: er valt niets te lekken.

## Alternatief dat vandaag al kan (0 minuten hosting)

Neem op je Mac een schermopname van 60–90 seconden (⌘⇧5) waarin je door
Tapwijs klikt, en zet die video op de website. Doe dit sowieso — ook als de
klikbare demo er komt, is de video wat de meeste bezoekers echt bekijken.
