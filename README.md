# Meal Prep OS

Minimalistisk ukesplanlegger: Ukeplan → Handle → Lag mat. Ingen obligatorisk innlogging eller AI-tjeneste. Næringsverdier er estimater. Brukerdata lagres lokalt i nettleseren og er ikke del av kildekoden.

Kjør `python -m http.server 8000 --directory src` og åpne `http://localhost:8000`. Vercel: statisk output fra `src`. Appen følger systemets lys/mørk modus.

Kjør `node tests/smoke.cjs` for logikktest. Testen bruker en simulert DOM; mobilvisning og faktiske nettleserinteraksjoner må i tillegg testes manuelt.

Versjon 6.2: dagsplaner, arkiv, favoritter, handleliste, prep, sikkerhetskopiering, egne matvarer og valgfri tracking. `src/avansert.html` bevarer tidligere versjon.
