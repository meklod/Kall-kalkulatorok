# KALL TEST – elkülönített fejlesztői ág

- Kizárólag teszt: `aqpecmyvvwhutzjwgpqg` Supabase projekt, saját hitelesítés, üres üzemi adatok.
- Az éles `main` ág és adatbázis nem módosítható jóváhagyás nélkül.
- A tesztoldalhoz külön GitHub Pages repository szükséges (`Kall-kalkulatorok-test`); a jelenlegi Pages beállításait tilos átállítani a develop ágra.
- Helyi teszt: csomagold ki az ágat, majd a mappából `python -m http.server 8000 --bind 127.0.0.1`; nyisd meg a `http://127.0.0.1:8000` címet. Külön tesztjelszó szükséges, nem az éles jelszó.
- Böngésző tárhely kulcsai külön `test:` előtaggal; telefonos push és service worker kikapcsolva.
- Élesítéskor csak jóváhagyott funkcióváltozásokat és szükséges migrációkat vigyünk át, ne a test URL-t, tárhelyelőtagot, tesztjelszót vagy tesztadatokat. A teljes develop ág közvetlen összeolvasztása tilos.
