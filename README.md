# Music Lab Player v4 – dinamikus háttér és teljes lejátszó

Csak a megjelenítő oldal változott. A v3 adminoldal és a Cloudflare R2 API beállításai maradhatnak.

## Telepítés
1. A GitHub Pages projektben cseréld le a `player.html` és `player.js` fájlokat.
2. Töltsd fel az új `player.css` fájlt ugyanabba a mappába.
3. Hagyd meg a meglévő `config.js` és `common.js` fájlokat. A player.html ezeket használja.
4. Frissítsd a böngészőt gyorsítótár nélkül.

## Funkciók
- A művész és album oldal háttérszíne a borítóból mintavételezett színre vált.
- Az előadóképből fokozatos, elmosódó átmenet vezet az oldal további tartalmába.
- A legújabb zeneszám kártyája áttetsző és elmosott üveghatású.
- A minilejátszóra kattintva megnyílik a teljes lejátszó saját, borítóalapú háttérrel.
- A csúszkával tekerhetsz, láthatod az eltelt és hátralévő időt, működik az előző/következő és a lejátszás/szünet.

## Fontos
A színmintavételhez a böngészőnek CORS-engedéllyel kell tudnia betölteni az R2 képet. Ha a CORS nem engedi a képet Canvasban olvasni, a rendszer semleges háttérre vált. Az R2 CORS AllowedOrigins tartalmazza a GitHub Pages originjét, az AllowedMethods pedig a GET-et.
A képek és hangfájlok továbbra is publikusak a Public Development URL-en. A megoldás nem éles hozzáférésvédelmi rendszer.
