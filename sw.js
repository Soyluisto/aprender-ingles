// Service worker de Dungeon of Tongues: permite instalar la app y abrirla sin conexión.
// Estrategia "network first": si hay red se usa siempre la última versión publicada
// (y se guarda en caché); sin red se sirve la copia guardada.
const CACHE = "dungeon-of-tongues-v52";
const SHELL = [
  "./", "./index.html", "./manifest.webmanifest", "./css/style.css",
  "./js/app.js", "./js/music.js", "./js/store.js", "./js/content.js", "./js/grammar-b2.js", "./js/config.js", "./js/pwa.js", "./js/lessons.js",
  "./js/rpg.js", "./js/items.js", "./js/catalog.js", "./js/gearview.js", "./js/arena.js", "./js/arena-view.js", "./js/world.js", "./js/world-data.js", "./js/world-mogun.js", "./js/world-tenth.js", "./js/world-isles.js", "./js/world-knee.js", "./js/world-fjord.js", "./js/world-gill.js", "./js/world-steppe.js", "./js/world-fair.js", "./js/world-omek.js", "./js/world-skar.js", "./js/world-umber.js", "./js/world-russet.js", "./js/world-harrow.js", "./js/world-kasumine.js", "./js/world-ommery.js", "./js/world-haldrun.js", "./js/world-ozmerell.js", "./js/world-ombrel.js", "./js/world-tarrow.js", "./js/world-orrow.js", "./js/world-vell.js", "./js/world-road.js", "./js/world-view.js", "./js/quests.js", "./js/fresh.js", "./js/scene.js", "./js/atlas.js", "./js/adventure.js", "./js/roam.js", "./js/monsters.js", "./js/bosses.js", "./js/dungeon-maps.js", "./js/dungeon-look.js", "./js/quiz.js", "./js/answers.js", "./js/review.js", "./js/lookup.js", "./js/explain-en.js", "./js/grammar-c1.js",
  "./js/levels.js", "./js/tower.js", "./js/placement.js", "./js/scramble.js", "./js/typebox.js", "./js/bank.js", "./js/bank-vocab.js", "./js/bank-a1.js", "./js/bank-a2.js", "./js/bank-b1.js", "./js/bank-c2.js", "./js/lessons-basic.js",
  "./img/atlas.png", "./img/dungeon/barrel.png", "./img/dungeon/bones.png", "./img/dungeon/gaze-a.png", "./img/dungeon/gaze-altar.png", "./img/dungeon/gaze-b.png", "./img/dungeon/gaze-barrel.png", "./img/dungeon/gaze-bars.png", "./img/dungeon/gaze-bg.png", "./img/dungeon/gaze-c.png", "./img/dungeon/gaze-g.png", "./img/dungeon/gaze-light.png", "./img/dungeon/gaze-mush-blue.png", "./img/dungeon/gaze-mush-red.png", "./img/dungeon/gaze-mush-white.png", "./img/dungeon/gaze-mush-yellow.png", "./img/dungeon/gaze-n.png", "./img/dungeon/gaze-p.png", "./img/dungeon/gaze-statue.png", "./img/dungeon/gaze-statue2.png", "./img/dungeon/gaze-statue3.png", "./img/dungeon/gaze-trap.png", "./img/dungeon/crypt-a.png", "./img/dungeon/crypt-b.png", "./img/dungeon/crypt-barrel.png", "./img/dungeon/crypt-bg.png", "./img/dungeon/crypt-c.png", "./img/dungeon/crypt-g.png", "./img/dungeon/crypt-n.png", "./img/dungeon/crypt-p.png", "./img/dungeon/crypt-t.png", "./img/dungeon/crypt-trap.png", "./img/dungeon/deep-a.png", "./img/dungeon/deep-b.png", "./img/dungeon/deep-barrel.png", "./img/dungeon/deep-bars.png", "./img/dungeon/deep-bg.png", "./img/dungeon/deep-c.png", "./img/dungeon/deep-g.png", "./img/dungeon/deep-light.png", "./img/dungeon/deep-n.png", "./img/dungeon/deep-p.png", "./img/dungeon/deep-trap.png", "./img/dungeon/desert-a.png", "./img/dungeon/desert-b.png", "./img/dungeon/desert-barrel.png", "./img/dungeon/desert-bars.png", "./img/dungeon/desert-bg.png", "./img/dungeon/desert-c.png", "./img/dungeon/desert-g.png", "./img/dungeon/desert-light.png", "./img/dungeon/desert-n.png", "./img/dungeon/desert-p.png", "./img/dungeon/desert-trap.png", "./img/dungeon/epic.png", "./img/dungeon/forge-a.png", "./img/dungeon/forge-b.png", "./img/dungeon/forge-bg.png", "./img/dungeon/forge-c.png", "./img/dungeon/forge-g.png", "./img/dungeon/forge-light.png", "./img/dungeon/forge-n.png", "./img/dungeon/forge-p.png", "./img/dungeon/forge-trap.png", "./img/dungeon/library-a.png", "./img/dungeon/library-b.png", "./img/dungeon/library-barrel.png", "./img/dungeon/library-bars.png", "./img/dungeon/library-bg.png", "./img/dungeon/library-c.png", "./img/dungeon/library-g.png", "./img/dungeon/library-light.png", "./img/dungeon/library-n.png", "./img/dungeon/library-p.png", "./img/dungeon/library-trap.png", "./img/dungeon/vault-a.png", "./img/dungeon/vault-b.png", "./img/dungeon/vault-bg.png", "./img/dungeon/vault-c.png", "./img/dungeon/vault-g.png", "./img/dungeon/vault-n.png", "./img/dungeon/vault-p.png", "./img/uniques.png", "./img/campfire.png", "./img/tower.png", "./img/world-marches.png", "./img/world-vell.png", "./img/world-mogun.png", "./img/world-tenth.png", "./img/world-isles.png", "./img/world-knee.png", "./img/world-fjord.png", "./img/world-gill.png", "./img/world-steppe.png", "./img/world-fair.png", "./img/world-omek.png", "./img/world-skar.png", "./img/world-umber.png", "./img/world-russet.png", "./img/world-harrow.png", "./img/world-kasumine.png", "./img/world-ommery.png", "./img/world-haldrun.png", "./img/world-ozmerell.png", "./img/world-ombrel.png", "./img/world-tarrow.png", "./img/world-orrow.png", "./fonts/jersey-15.woff2",
  ...["archivist", "asmodeus", "dragon", "faceless", "forge", "gazer", "cutter", "hours", "idiom", "iron", "khufu", "might", "sphinx", "voice"].flatMap((b) => [`./img/bosses/boss_${b}.png`, `./img/bosses/boss_${b}_2.png`]),
  ...["drusk", "kharzim", "ummora", "chaff", "gorehide", "garner", "nan", "squall", "candlemaw", "crackle", "strangleroot", "poorly", "dagna", "wickeater", "hearken", "thrumm", "gnaw", "makeroom", "vole", "longtooth", "oatbreaker", "tenpenny", "hookman", "encore", "grice", "examiner", "ottomaq", "sole", "overtime", "shareholder", "ninewicks", "hushabye", "crake", "pike", "ninepence", "everard", "becalmer", "nester", "everaloft", "ninefold", "kanzo", "ogon", "dibble", "hawkmoth", "copy", "tollgut", "ragvor", "hrodda", "marchpane", "brindlejaw", "ocelline", "compactor", "demand", "residuum", "impasto", "marshal", "pentimento", "smelter", "provost", "lonemark"].map((b) => `./img/bosses/boss_${b}.png`),
  ...["human_m", "human_f", "elf_m", "elf_f", "dwarf_m", "dwarf_f", "orc_m", "orc_f", "minotaur_m", "draconian_red_m"].flatMap((h) => ["warrior", "mage", "assassin"].map((c) => `./img/heroes/${h}-${c}.png`)),
  ...["floating_eye", "steelbarb_worm", "tentacled_monstrosity", "unseen_horror", "deep_troll", "wandering_mushroom", "quicksilver_ooze", "crystal_guardian", "crystal_tome", "death_scarab", "drowned_soul", "earthen_tome", "efreet", "fire_elemental", "flayed_ghost", "frostbound_tome", "ghoul", "goblin", "guardian_mummy", "guardian_serpent", "harpy", "ice_devil", "iron_golem", "iron_imp", "molten_gargoyle", "mummy", "necromancer", "orc_warrior", "phantom", "pharaoh_ant", "reaper", "royal_mummy", "salamander", "shadow", "shadow_wraith", "silent_spectre", "skelet", "tengu_conjurer", "ushabti", "vampire", "wraith"].map((m) => `./img/monsters/${m}.png`),
  ...["asmodeus", "dragon", "khufu", "hours", "forge", "iron", "faceless", "gazer", "cutter", "voice", "sphinx", "might", "archivist", "idiom"].flatMap((b) => [`./img/bosses/hd/boss_${b}.png`, `./img/bosses/hd/boss_${b}_2.png`]),
  "./icons/icon-192.png", "./icons/icon-512.png", "./icons/apple-touch-icon.png", "./icons/favicon-64.png",
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  const url = new URL(req.url);
  const sameOrigin = url.origin === self.location.origin;
  const cdn = url.hostname === "cdn.jsdelivr.net"; // librería de Supabase
  // Nunca tocar las llamadas a Supabase ni otras APIs: siempre van a la red.
  if (req.method !== "GET" || !(sameOrigin || cdn)) return;
  if (url.pathname.endsWith(".m4a")) return; // el audio se pide a trozos: que lo gestione el navegador

  e.respondWith(
    fetch(req)
      .then((res) => {
        if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
        return res;
      })
      .catch(async () =>
        (await caches.match(req, { ignoreSearch: true })) ||
        (req.mode === "navigate" ? caches.match("./index.html") : Response.error())
      )
  );
});
