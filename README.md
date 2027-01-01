# Music Lab v3 – mobil zenelejátszó + képfeltöltés

A projekt kizárólag HTML/CSS/JS + Cloudflare R2 API. Nincs backend, Worker, D1 vagy parancssori telepítés.

## Fájlok
- `player.html`: előadólista → előadóoldal → albumoldal; minilejátszó.
- `admin.html`: előadó/album/zeneszám és képeik kezelése.
- `config.js`: publikus R2 URL (a korábban megadott URL már beállítva).
- `common.js`, `r2.js`, `admin.js`, `player.js`, `style.css`.

## Használat
1. A fájlokat együtt töltsd fel a GitHub Pages webhelyedre, felülírva a korábbi változatot.
2. A Cloudflare R2 bucketben maradjon aktív a Public Development URL és a GitHub Pages origint engedélyező CORS szabály (GET, PUT, DELETE, HEAD, Content-Type).
3. Az admin.html oldalon add meg a Cloudflare Account ID-t, bucket nevét, Access Key ID-t és Secret Access Key-t. Ne írd ezeket a JS fájlokba.
4. Kapcsolódás után feltölthetsz előadóképet, albumborítót és zeneszám-borítót. Meglévő elemeknél a Kép csere gomb használható.
5. A player.html nyitáskor kizárólag az előadókat listázza. Kiválasztás után látható az előadó képe, a legfrissebb zene, a teljes zenelista és az albumok.

## Meglévő adatok
A régi catalog.json kompatibilis. A régi zenék createdAt mező nélkül jelennek meg, ezért a legfrissebb zene pontos meghatározásához az újonnan feltöltött számok időbélyegét használjuk. A régi elemekhez utólag képet adhatsz.

## Korlátok és biztonság
- A publikus R2 development URL-en a képek, zenék és catalog.json nyilvánosan elérhetők. Ez **nem valóban zárt rendszer**.
- Az adminoldal a titkos API-kulcsot böngészőben kezeli. Csak saját, megbízható tesztkörnyezetben használd.
- A catalog.json közös fájl, párhuzamos adminmódosítások ütközhetnek.
- Hangfájl maximum 100 MiB, kép maximum 10 MiB. A nagy feltöltés a hálózati és R2 korlátoknak is alávetett.
- A törlés végleges. Készíts biztonsági mentést a catalog.json fájlról.
- Valódi Cloudflare-fiókkal végponttól végpontig nem teszteltük.
