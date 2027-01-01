# Music Lab R2 – frontend-only tesztverzió

**Nincs backend, Node.js, D1, Worker vagy shell parancs.** HTML/CSS/JS + R2 S3 API (Web Crypto SigV4 presigned URL).

## Fájlok
- `admin.html`: művészek, albumok, zenék kezelése, feltöltés/törlés.
- `player.html`: katalógus, keresés, HTML5 audio.
- `config.js`: publikus R2 URL (ezt egyszer meg kell adni).
- `r2.js`: böngészős aláírás és R2 kérések.
- `common.js`, `admin.js`, `player.js`, `style.css`.

## Egyszeri Cloudflare Dashboard-beállítás
1. Hozz létre vagy használj egy R2 bucketet (pl. `my-music`).
2. A bucket Settings oldalán kapcsold be a **Public Development URL** (`r2.dev`) hozzáférést teszthez. A kapott `https://pub-...r2.dev` címet add meg a `config.js` `publicBase` mezőjében. Éles használathoz saját domain ajánlott.
3. Az R2 Overview > API Tokens alatt hozz létre **Object Read & Write** jogosultságú, **csak erre a bucketre** korlátozott S3 API tokent. Jegyezd fel az Account ID, Access Key ID és Secret Access Key értékeket. **Soha ne tedd ezeket a JS fájlokba.**
4. A bucket **Settings > CORS Policy** részében állítsd be a weboldalad pontos originjét. Példa (a `https://example.com` helyére a saját origin kerül):

    [{"AllowedOrigins":["https://example.com"],"AllowedMethods":["GET","PUT","DELETE","HEAD"],"AllowedHeaders":["Content-Type","Authorization","x-amz-date","x-amz-content-sha256","x-amz-security-token"],"ExposeHeaders":["ETag"],"MaxAgeSeconds":3600}]

   Egyes Cloudflare dashboardok más mezőformátumban jelenítik meg a CORS szabályt. A CORS nem jogosultságkezelés.
5. Tedd a fájlokat **ugyanarra a HTTPS webes tárhelyre**, vagy nyisd meg helyi webszerverrel. A `file://` megnyitás nem megbízható, és a CORS origin miatt általában nem működik. A publikus URL HTTPS legyen.
6. Nyisd meg `admin.html`-t, add meg az Account ID-t, bucket nevet és a két API-kulcsot, majd **Kapcsolódás**. Hozz létre művészt, albumot, tölts fel MP3-at. Ezután `player.html`.

## Fontos korlátok
- Ez **nem biztonságos publikus adminfelület**. A titkos kulcs a böngésző memóriájában van, de a böngésző környezete, kiegészítők, XSS vagy kompromittált oldal ellophatják. Csak saját, megbízható, zárt tesztkörnyezetben használd.
- A bucket publikus URL-je miatt **minden hangfájl és catalog.json nyilvánosan elérhető**. Ha valóban privát zene kell, backend/Worker vagy más hozzáférésvédelmi megoldás szükséges.
- A catalog.json egyetlen közös JSON-fájl: több párhuzamos admin mentése felülírhatja egymást. Nincs tranzakció, audit, jogosultsági rendszer vagy visszavonás. Törlés végleges.
- Első használatkor a hiányzó catalog.json üres katalógusként indul. Az első mentés létrehozza.
- A browserből történő közvetlen R2 PUT/DELETE kérésekhez megfelelő CORS és S3 aláírás szükséges. Ha CORS vagy 403 hiba van, ellenőrizd a bucket CORS-t, tokent, Account ID-t, bucket nevet és az eszköz óráját. **Valódi Cloudflare fiókon nem teszteltük végponttól végpontig.**
- Ha a bucket EU vagy US jurisdiction-specifikus endpointot igényel, a `r2.js` alapértelmezett globális endpointját módosítani kell.

Hivatalos dokumentáció: https://developers.cloudflare.com/r2/api/s3/presigned-urls/ ; https://developers.cloudflare.com/r2/buckets/cors/ ; https://developers.cloudflare.com/r2/buckets/public-buckets/
