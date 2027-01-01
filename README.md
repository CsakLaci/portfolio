Személyes Portfólió & Admin Felület (Personal Portfolio & Admin Dashboard)

Reszponzív bemutatkozó weboldal és hitelesítéssel védett adminisztrációs felület, amely a folyamatban lévő szoftverfejlesztői projektjeimet és szakmai hátteremet mutatja be.
Élő weboldal (Live Demo): https://csaklaci.github.io/portfolio/

Főbb funkciók (Features)

• Bemutatkozó felület (index.html): Rövid szakmai összefoglaló, technikai készségek, projektek listázása és kapcsolatfelvételi űrlap.
• Felhőalapú SQL adatbázis-kapcsolat (script.js): A beérkező üzenetek közvetlenül egy PostgreSQL (Supabase) adatbázisba kerülnek mentésre REST API-n keresztül.
• Védett Admin Felület (admin.html, admin.js): JWT (JSON Web Token) alapú bejelentkezés a beérkezett üzenetek megtekintéséhez és törléséhez.
• Adatbázis-szintű biztonság (schema.sql):
	• Row Level Security (RLS): A nem bejelentkezett látogatók (anon) kizárólag INSERT jogosultsággal rendelkeznek, míg az olvasási (SELECT) és törlési (DELETE) műveletek kizárólag az authenticated szerepkörhöz vannak kötve.
	• XSS védelem: A megjelenített felhasználói üzenetek kliensoldali HTML-szűrésen (escapeHTML) mennek keresztül.
• Lokális függőségkezelés (supabase.js): A stabilabb és gyorsabb betöltés érdekében a Supabase klienskönyvtár lokálisan kerül kiszolgálásra.

Használt technológiák (Tech Stack)

• Frontend: HTML5, CSS3 (Grid / Flexbox, reszponzív dizájn), Vanilla JavaScript (ES6+)
• Backend & Adatbázis: Supabase (PostgreSQL, REST API, Auth)
• Verziókezelés & Hosting: Git, GitHub Pages

Projekt felépítése (File Structure)

Kód megjelenítése
Diagram SVG-jének letöltése

Helyi futtatás (Local Setup)

1. Klónozd a repository-t:bash
git clone https://github.com/CsakLaci/portfolio.git
cd portfolio
Körültekintően használja a kódot.
2. Hozz létre egy projektet a Supabase-ben, és futtasd le a schema.sql fájlban található SQL utasításokat.
3. Add meg a saját SUPABASE_URL és SUPABASE_ANON_KEY kulcsaidat a script.js és az admin.js fájlok elején.
4. Nyisd meg az index.html fájlt egy helyi webszerver segítségével (pl. VS Code Live Server vagy python3 -m http.server).
