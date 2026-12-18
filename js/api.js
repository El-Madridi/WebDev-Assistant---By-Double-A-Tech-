// API Hub. Most APIs here need NO key: press "Run request" and you see live data.
// key: none (no key) | optional (works without it) | demo (a demo key is built in) | required (free signup)
// {key} in the example URL is replaced by the key the user pastes.
const APIS = [
  // Weather
  { name: "Open-Meteo Forecast", cat: "Weather", key: "none", desc: "Weather forecast by latitude and longitude: temperature, wind, rain. Free for non-commercial use.", tags: "weather forecast temperature wind free طقس جو", docs: "https://open-meteo.com/en/docs", ex: "https://api.open-meteo.com/v1/forecast?latitude=31.2&longitude=29.9&current_weather=true" },
  { name: "Open-Meteo Air Quality", cat: "Weather", key: "none", desc: "Air quality (PM10, PM2.5, ozone) for any coordinates.", tags: "air quality pollution pm2.5 weather هواء تلوث", docs: "https://open-meteo.com/en/docs/air-quality-api", ex: "https://air-quality-api.open-meteo.com/v1/air-quality?latitude=31.2&longitude=29.9&current=pm10,pm2_5" },
  { name: "wttr.in", cat: "Weather", key: "none", desc: "Weather by city name. Just put the city in the URL.", tags: "weather city name forecast طقس", docs: "https://github.com/chubin/wttr.in#readme", ex: "https://wttr.in/Alexandria?format=j1" },
  { name: "OpenWeatherMap", cat: "Weather", key: "required", desc: "Current weather, forecasts and air quality for any city. Very popular in tutorials.", tags: "weather forecast temperature طقس جو", keyUrl: "https://home.openweathermap.org/api_keys", docs: "https://openweathermap.org/api", ex: "https://api.openweathermap.org/data/2.5/weather?q=Alexandria&units=metric&appid={key}" },

  // Photos
  { name: "Lorem Picsum", cat: "Photos", key: "none", desc: "Free random photos. The list endpoint gives you image links to use in your page.", tags: "photos images pictures random placeholder صور", docs: "https://picsum.photos/", ex: "https://picsum.photos/v2/list?page=1&limit=6" },
  { name: "Wikimedia Commons", cat: "Photos", key: "none", desc: "Search millions of free images by any word (places, people, things).", tags: "photos images search wikipedia commons city places صور", docs: "https://commons.wikimedia.org/w/api.php?action=help&modules=query", ex: "https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=Alexandria%20library&gsrnamespace=6&gsrlimit=4&prop=imageinfo&iiprop=url&iiurlwidth=300&format=json&origin=*" },
  { name: "The Cat API", cat: "Photos", key: "optional", desc: "Random cat photos. Works without a key; a key only unlocks more.", tags: "cats animals images fun قطط", keyUrl: "https://thecatapi.com/signup", docs: "https://developers.thecatapi.com/", ex: "https://api.thecatapi.com/v1/images/search?limit=3" },
  { name: "Dog CEO", cat: "Photos", key: "none", desc: "Random dog photos, or photos by breed.", tags: "dogs animals images fun كلاب", docs: "https://dog.ceo/dog-api/documentation", ex: "https://dog.ceo/api/breeds/image/random/3" },
  { name: "Random Fox", cat: "Photos", key: "none", desc: "One random fox photo per request.", tags: "fox animals images fun ثعلب", docs: "https://randomfox.ca/", ex: "https://randomfox.ca/floof/" },
  { name: "Unsplash", cat: "Photos", key: "required", desc: "High quality free photos. Search by city, place or topic.", tags: "photos images pictures city places صور", keyUrl: "https://unsplash.com/oauth/applications", docs: "https://unsplash.com/documentation", ex: "https://api.unsplash.com/search/photos?query=Alexandria&per_page=6&client_id={key}" },
  { name: "Pexels", cat: "Photos", key: "required", desc: "Free stock photos and videos with a simple search endpoint.", tags: "photos images videos pictures صور فيديو", keyUrl: "https://www.pexels.com/api/", docs: "https://www.pexels.com/api/documentation/", ex: "https://api.pexels.com/v1/search?query=Alexandria&per_page=6", h: { Authorization: "{key}" } },
  { name: "Pixabay", cat: "Photos", key: "required", desc: "Free images, illustrations and videos.", tags: "photos images illustrations vectors صور", keyUrl: "https://pixabay.com/api/docs/", docs: "https://pixabay.com/api/docs/", ex: "https://pixabay.com/api/?key={key}&q=Alexandria&image_type=photo&per_page=6" },

  // Cities and maps
  { name: "Open-Meteo Geocoding", cat: "Cities and Maps", key: "none", desc: "Search any city by name and get its coordinates, country and population.", tags: "cities geocoding coordinates population latitude longitude search مدن", docs: "https://open-meteo.com/en/docs/geocoding-api", ex: "https://geocoding-api.open-meteo.com/v1/search?name=Alexandria&count=5&language=en&format=json" },
  { name: "REST Countries", cat: "Cities and Maps", key: "none", desc: "Country names, capitals, flags, currencies and languages.", tags: "countries capital flags currency دول علم", docs: "https://restcountries.com/", ex: "https://restcountries.com/v3.1/name/egypt" },
  { name: "Nominatim (OpenStreetMap)", cat: "Cities and Maps", key: "none", desc: "Search places and addresses and get coordinates. Please follow the usage policy (light use only).", tags: "geocoding address maps places cities خرائط مدن", docs: "https://nominatim.org/release-docs/latest/api/Search/", ex: "https://nominatim.openstreetmap.org/search?q=Alexandria&format=json&limit=3" },
  { name: "Zippopotam.us", cat: "Cities and Maps", key: "none", desc: "Postal code to city, state and coordinates for many countries.", tags: "zip postal code city address", docs: "https://zippopotam.us/", ex: "https://api.zippopotam.us/us/90210" },
  { name: "ipwho.is", cat: "Cities and Maps", key: "none", desc: "Find the country, city and time zone of an IP address. With no IP it uses yours.", tags: "ip location geolocation country city موقع", docs: "https://ipwho.is/", ex: "https://ipwho.is/" },

  // Food and fitness
  { name: "TheMealDB", cat: "Food and Fitness", key: "none", desc: "Recipes, ingredients and meal photos. The test key 1 is already inside the URL.", tags: "food recipes meals cooking اكل وصفات", docs: "https://www.themealdb.com/api.php", ex: "https://www.themealdb.com/api/json/v1/1/search.php?s=chicken" },
  { name: "TheCocktailDB", cat: "Food and Fitness", key: "none", desc: "Drink recipes with photos and ingredients. The test key 1 is inside the URL.", tags: "drinks cocktails recipes مشروبات", docs: "https://www.thecocktaildb.com/api.php", ex: "https://www.thecocktaildb.com/api/json/v1/1/search.php?s=margarita" },
  { name: "Open Food Facts", cat: "Food and Fitness", key: "none", desc: "Nutrition facts, ingredients and photos of packaged food. Search by name or barcode.", tags: "food nutrition calories barcode products اكل سعرات", docs: "https://openfoodfacts.github.io/openfoodfacts-server/api/", ex: "https://world.openfoodfacts.org/api/v2/product/3017624010701.json" },
  { name: "wger Workouts", cat: "Food and Fitness", key: "none", desc: "Open exercise database with muscles, equipment and descriptions. Free reading, no key.", tags: "fitness exercises gym workout muscles تمارين جيم", docs: "https://wger.de/en/software/api", ex: "https://wger.de/api/v2/exerciseinfo/?language=2&limit=3" },
  { name: "Free Exercise DB", cat: "Food and Fitness", key: "none", desc: "800+ exercises as one JSON file (name, muscles, equipment, steps). A free replacement for paid exercise APIs.", tags: "fitness exercises gym workout json تمارين جيم", docs: "https://github.com/yuhonas/free-exercise-db", ex: "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/dist/exercises.json" },

  // News and info
  { name: "Wikipedia Summary", cat: "News and Info", key: "none", desc: "Short summary, photo and link for any Wikipedia page. Change en to ar for Arabic.", tags: "wikipedia summary article encyclopedia information ويكيبيديا", docs: "https://en.wikipedia.org/api/rest_v1/", ex: "https://en.wikipedia.org/api/rest_v1/page/summary/Egypt" },
  { name: "Hacker News", cat: "News and Info", key: "none", desc: "Tech news items. Use topstories.json for the list of ids, then item/ID.json for each story.", tags: "news tech programming stories اخبار", docs: "https://github.com/HackerNews/API", ex: "https://hacker-news.firebaseio.com/v0/item/8863.json" },
  { name: "Spaceflight News", cat: "News and Info", key: "none", desc: "Latest space news articles with images and summaries.", tags: "news space articles اخبار فضاء", docs: "https://api.spaceflightnewsapi.net/v4/docs/", ex: "https://api.spaceflightnewsapi.net/v4/articles/?limit=3" },
  { name: "Nager.Date Holidays", cat: "News and Info", key: "none", desc: "Public holidays of a country for any year (EG is Egypt).", tags: "holidays calendar dates country اجازات", docs: "https://date.nager.at/Api", ex: "https://date.nager.at/api/v3/PublicHolidays/2026/EG" },

  // Finance
  { name: "ExchangeRate-API (open access)", cat: "Finance", key: "none", desc: "Daily currency exchange rates for all currencies.", tags: "currency exchange rates money dollar عملات دولار", docs: "https://www.exchangerate-api.com/docs/free", ex: "https://open.er-api.com/v6/latest/USD" },
  { name: "Frankfurter", cat: "Finance", key: "none", desc: "Currency rates from the European Central Bank, with history.", tags: "currency exchange rates money euro عملات", docs: "https://frankfurter.dev/", ex: "https://api.frankfurter.dev/v1/latest?base=USD&symbols=EGP,EUR" },
  { name: "CoinGecko", cat: "Finance", key: "optional", desc: "Crypto prices and market data. Public endpoints work without a key, with low limits.", tags: "crypto bitcoin prices finance", keyUrl: "https://www.coingecko.com/en/developers/dashboard", docs: "https://docs.coingecko.com/", ex: "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd" },

  // Dev and test data
  { name: "JSONPlaceholder", cat: "Dev and Test Data", key: "none", desc: "Fake posts, comments, users and todos to practice fetch(). The classic for learning.", tags: "test fake data posts users todos practice learn تجربة", docs: "https://jsonplaceholder.typicode.com/", ex: "https://jsonplaceholder.typicode.com/posts?_limit=3" },
  { name: "DummyJSON", cat: "Dev and Test Data", key: "none", desc: "Fake products, carts, recipes and users with images. Great for shop projects.", tags: "test fake data products shop store cart ecommerce متجر منتجات", docs: "https://dummyjson.com/docs", ex: "https://dummyjson.com/products?limit=3" },
  { name: "Fake Store API", cat: "Dev and Test Data", key: "none", desc: "Fake store products with prices, categories and photos.", tags: "test fake data products shop store ecommerce متجر منتجات", docs: "https://fakestoreapi.com/docs", ex: "https://fakestoreapi.com/products?limit=3" },
  { name: "Random User", cat: "Dev and Test Data", key: "none", desc: "Random fake people with name, email, address and photo.", tags: "test fake data users people profile avatar مستخدم", docs: "https://randomuser.me/documentation", ex: "https://randomuser.me/api/?results=3" },
  { name: "GitHub Users", cat: "Dev and Test Data", key: "none", desc: "Public info of any GitHub user: name, avatar, repos count. Low limit without a key.", tags: "github users profile developers repos", docs: "https://docs.github.com/en/rest/users/users", ex: "https://api.github.com/users/octocat" },

  // Books and culture
  { name: "Open Library", cat: "Books and Culture", key: "none", desc: "Search books by title or author with covers and editions.", tags: "books authors library covers search كتب", docs: "https://openlibrary.org/developers/api", ex: "https://openlibrary.org/search.json?q=javascript&limit=3" },
  { name: "Google Books", cat: "Books and Culture", key: "none", desc: "Search books with descriptions and thumbnails. Works without a key for light use.", tags: "books search library كتب", docs: "https://developers.google.com/books/docs/v1/using", ex: "https://www.googleapis.com/books/v1/volumes?q=javascript&maxResults=3" },
  { name: "Al Quran Cloud", cat: "Books and Culture", key: "none", desc: "Quran text, translations and audio by surah or ayah.", tags: "quran surah ayah islam religion قران سورة", docs: "https://alquran.cloud/api", ex: "https://api.alquran.cloud/v1/surah/1" },
  { name: "Aladhan Prayer Times", cat: "Books and Culture", key: "none", desc: "Prayer times by city and country, with Hijri date.", tags: "prayer times salah islam hijri مواقيت الصلاة اذان", docs: "https://aladhan.com/prayer-times-api", ex: "https://api.aladhan.com/v1/timingsByCity?city=Cairo&country=Egypt&method=5" },
  { name: "The Met Museum", cat: "Books and Culture", key: "none", desc: "Artworks with photos, artist and year from the Metropolitan Museum of Art.", tags: "art museum paintings images history فن متحف", docs: "https://metmuseum.github.io/", ex: "https://collectionapi.metmuseum.org/public/collection/v1/objects/436535" },
  { name: "Art Institute of Chicago", cat: "Books and Culture", key: "none", desc: "Search artworks, artists and exhibitions.", tags: "art museum paintings artists فن متحف", docs: "https://api.artic.edu/docs/", ex: "https://api.artic.edu/api/v1/artworks/search?q=cats&limit=3&fields=id,title,artist_display" },

  // Fun and movies
  { name: "PokeAPI", cat: "Fun and Movies", key: "none", desc: "Pokemon data, types and sprites.", tags: "pokemon games fun بوكيمون", docs: "https://pokeapi.co/docs/v2", ex: "https://pokeapi.co/api/v2/pokemon/pikachu" },
  { name: "Rick and Morty API", cat: "Fun and Movies", key: "none", desc: "Characters, episodes and locations of the TV show, with pictures.", tags: "rick morty tv characters cartoon series مسلسل", docs: "https://rickandmortyapi.com/documentation", ex: "https://rickandmortyapi.com/api/character?page=1" },
  { name: "JokeAPI", cat: "Fun and Movies", key: "none", desc: "Programming and general jokes. Safe mode is on in the example.", tags: "jokes fun programming نكت", docs: "https://jokeapi.dev/", ex: "https://v2.jokeapi.dev/joke/Programming?safe-mode" },
  { name: "Advice Slip", cat: "Fun and Movies", key: "none", desc: "A random piece of advice in every request.", tags: "advice quotes fun نصيحة", docs: "https://api.adviceslip.com/", ex: "https://api.adviceslip.com/advice" },
  { name: "Open Trivia DB", cat: "Fun and Movies", key: "none", desc: "Quiz questions with answers. Good for building a quiz game.", tags: "trivia quiz questions game اسئلة لعبة", docs: "https://opentdb.com/api_config.php", ex: "https://opentdb.com/api.php?amount=3" },
  { name: "NASA Open APIs", cat: "Fun and Movies", key: "demo", desc: "Astronomy picture of the day and space data. The DEMO_KEY is already filled in, so no signup.", tags: "nasa space astronomy picture فضاء", keyUrl: "https://api.nasa.gov/", docs: "https://api.nasa.gov/", ex: "https://api.nasa.gov/planetary/apod?api_key={key}", def: "DEMO_KEY" },
  { name: "TMDB", cat: "Fun and Movies", key: "required", desc: "Movies, TV shows, posters and cast.", tags: "movies films tv posters افلام", keyUrl: "https://www.themoviedb.org/settings/api", docs: "https://developer.themoviedb.org/docs", ex: "https://api.themoviedb.org/3/search/movie?query=matrix&api_key={key}" },
  { name: "GIPHY", cat: "Fun and Movies", key: "required", desc: "Search GIFs and stickers.", tags: "gif stickers fun images", keyUrl: "https://developers.giphy.com/dashboard/", docs: "https://developers.giphy.com/docs/api/", ex: "https://api.giphy.com/v1/gifs/search?q=cat&limit=6&api_key={key}" },
];

const LABEL = { required: "Key required", none: "No key", optional: "Key optional", demo: "Demo key built in" };
const CATS = ["All", ...new Set(APIS.map((a) => a.cat))];
let cat = "All";

// APIs that work right now (no signup) come first
APIS.sort((a, b) => (a.key === "required") - (b.key === "required"));

const easy = (a) => a.key !== "required"; // works without creating an account
const fillUrl = (a, key) => a.ex.replaceAll("{key}", encodeURIComponent(key));
const fillHeaders = (a, key) => Object.fromEntries(Object.entries(a.h || {}).map(([k, v]) => [k, v.replaceAll("{key}", key)]));
const needsKey = (a) => a.ex.includes("{key}") || JSON.stringify(a.h || {}).includes("{key}");

function link(text, href, className) {
  const a = el("a", text, className);
  a.href = href;
  a.target = "_blank";
  a.rel = "noopener";
  return a;
}

// Example code that the person can copy
function snippet(a) {
  const options = a.h ? ', {\n  headers: ' + JSON.stringify(a.h, null, 4).replace(/\n/g, "\n  ") + "\n}" : "";
  return ('fetch("' + a.ex + '"' + options + ")\n  .then((res) => res.json())\n  .then(console.log);").replaceAll("{key}", "YOUR_KEY");
}

// Find up to 6 picture links inside the JSON so we can show them as thumbnails
const IMAGE_KEY = /^(download_url|image|image_url|thumbnail|thumburl|avatar_url|picture|large|medium|message|primaryImage|primaryImageSmall|strMealThumb|strDrinkThumb|front_default)$/i;
const IMAGE_EXT = /\.(jpe?g|png|gif|webp|svg|avif)(\?|$)/i;
function pictures(node, key = "", found = [], depth = 0) {
  if (found.length >= 6 || depth > 8 || node == null) return found;
  if (typeof node === "string") {
    if (/^https?:\/\//.test(node) && (IMAGE_EXT.test(node) || IMAGE_KEY.test(key)) && !found.includes(node)) found.push(node);
  } else if (Array.isArray(node)) {
    node.forEach((item) => pictures(item, key, found, depth + 1)); // array items keep the parent key
  } else if (typeof node === "object") {
    Object.entries(node).forEach(([k, v]) => pictures(v, k, found, depth + 1));
  }
  return found;
}

async function run(a, key, out, thumbs, button) {
  if (needsKey(a) && !key) return (out.textContent = "Paste your key first.");
  out.textContent = "Loading...";
  thumbs.replaceChildren();
  button.disabled = true;
  try {
    const res = await fetch(fillUrl(a, key), { headers: fillHeaders(a, key) });
    const text = await res.text();
    let body = text;
    let data = null;
    try {
      data = JSON.parse(text);
      body = JSON.stringify(data, null, 2);
    } catch (e) {}
    out.textContent = (res.ok ? "" : "HTTP " + res.status + "\n") + body.slice(0, 3000) + (body.length > 3000 ? "\n..." : "");
    if (res.ok && data) {
      pictures(data).forEach((src) => {
        const img = el("img");
        img.src = src;
        img.alt = "";
        img.loading = "lazy";
        img.referrerPolicy = "no-referrer";
        img.onerror = () => img.remove();
        thumbs.append(img);
      });
    }
  } catch (err) {
    out.textContent = "Request failed: " + err.message + "\nCheck your internet connection. If it is fine, this API may block calls from the browser (CORS).";
  }
  button.disabled = false;
}

function card(a) {
  const box = el("article", "", "api-card");
  const head = el("div", "", "api-head");
  head.append(el("h3", a.name), el("span", LABEL[a.key], "r-badge key-" + a.key));

  const actions = el("div", "", "api-actions");
  if (a.keyUrl && a.key !== "none") actions.append(link(a.key === "required" ? "Get free key" : "Get a key (optional)", a.keyUrl, a.key === "required" ? "r-btn" : "r-btn r-btn-outline"));
  actions.append(link("Docs", a.docs, a.keyUrl ? "r-btn r-btn-outline" : "r-btn"));

  const more = el("details", "", "api-try");
  more.append(el("summary", easy(a) ? "Try it now and copy code" : "Try it and copy code"));
  const out = el("pre", "Result appears here.", "api-out");
  const thumbs = el("div", "", "api-thumbs");
  const code = el("pre", snippet(a), "api-code");
  const copyBtn = el("button", "Copy code", "r-btn r-btn-outline");
  copyBtn.type = "button";
  copyBtn.onclick = async () => {
    try {
      await navigator.clipboard.writeText(code.textContent);
      copyBtn.textContent = "Copied";
    } catch (e) {
      copyBtn.textContent = "Select and copy";
    }
    setTimeout(() => (copyBtn.textContent = "Copy code"), 1500);
  };

  if (needsKey(a)) {
    // Only APIs with a real key need these steps
    if (a.key === "required") more.append(el("small", "1) Create a free account  2) Press \"Get free key\"  3) Copy the key and paste it below.", "api-steps"));
    const input = el("input", "", "r-input");
    input.type = "password";
    input.autocomplete = "off";
    input.value = a.def || "";
    input.placeholder = a.def ? "Demo key is filled in" : "Paste your key here (not saved)";
    input.setAttribute("aria-label", a.name + " key");
    const go = el("button", "Run request", "r-btn");
    go.type = "button";
    go.onclick = () => run(a, input.value.trim(), out, thumbs, go);
    more.append(input, go, out, thumbs);
  } else {
    const go = el("button", "Run request", "r-btn");
    go.type = "button";
    go.onclick = () => run(a, "", out, thumbs, go);
    const open = link("Open in new tab", a.ex, "r-btn r-btn-outline");
    more.append(el("div", "", "api-run"), out, thumbs);
    more.querySelector(".api-run").append(go, open);
  }
  more.append(code, copyBtn);

  box.append(head, el("small", a.cat, "api-cat"), el("p", a.desc), actions, more);
  return box;
}

function show() {
  const words = $("q").value.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const keyFilter = $("keyf").value;
  const matches = (a) => (cat === "All" || a.cat === cat) && words.every((w) => (a.name + " " + a.cat + " " + a.desc + " " + a.tags).toLowerCase().includes(w));
  const list = APIS.filter((a) => matches(a) && (!keyFilter || (keyFilter === "easy" ? easy(a) : a.key === "required")));
  $("results").replaceChildren(...list.map(card));
  if (list.length) $("count").textContent = list.length + " of " + APIS.length + " APIs";
  else if (keyFilter && APIS.some(matches)) $("count").textContent = "Nothing here for this filter. Change \"Show\" to see other APIs.";
  else $("count").textContent = "No API found. Try another word, for example weather, photos or cities.";
}

CATS.forEach((name) => {
  const b = el("button", name, name === cat ? "active" : "");
  b.type = "button";
  b.onclick = () => {
    cat = name;
    $("cats").querySelectorAll("button").forEach((x) => x.classList.toggle("active", x === b));
    show();
  };
  $("cats").append(b);
});
$("q").oninput = $("keyf").onchange = show;
show();
