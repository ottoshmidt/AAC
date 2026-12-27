// Service worker: makes the app work offline.
//
// Strategy: network first, cache as fallback. When online you always get the
// latest files (no stale versions while developing); when offline the cached
// copy is used. Requests revalidate with the server ('no-cache'), otherwise
// the browser's HTTP cache could hand back old files for hours on servers
// that send no cache headers, and even mix old and new files. Bump CACHE_NAME when the PRECACHE list changes.
//
// Downloaded voices live in a separate cache managed by js/piper.js
// ('aac-voices-…'); it is left alone here so updates never re-download them.

const CACHE_NAME = 'aac-app-v102';
const VOICE_CACHE_PREFIX = 'aac-voices-';

const PRECACHE = [
  './',
  'index.html',
  'manifest.webmanifest',
  'css/style.css',
  'js/main.js',
  'js/games/index.js',
  'js/games/bubbles.js',
  'js/games/guess.js',
  'js/games/letters.js',
  'js/games/match.js',
  'js/games/train.js',
  'js/i18n.js',
  'js/items.js',
  'js/letters.js',
  'js/shapes.js',
  'js/piper.js',
  'js/piper-engine.js',
  'js/piper-worker.js',
  'js/pages.js',
  'js/scanner.js',
  'js/settings.js',
  'js/speech.js',
  'js/ui.js',
  'js/clips.js',
  'js/wav.js',
  'js/wakelock.js',
  'vendor/onnxruntime-web/ort.wasm.bundle.min.mjs',
  'vendor/piper-wasm/piper_phonemize.js',
  // Every picture under assets/images (tests/items.test.js checks this).
  'assets/images/animals/bear.webp',
  'assets/images/animals/camel.webp',
  'assets/images/animals/cat.webp',
  'assets/images/animals/cow.webp',
  'assets/images/animals/deer.webp',
  'assets/images/animals/dog.webp',
  'assets/images/animals/elephant.webp',
  'assets/images/animals/fox.webp',
  'assets/images/animals/frog.webp',
  'assets/images/animals/giraffe.webp',
  'assets/images/animals/goat.webp',
  'assets/images/animals/hedgehog.webp',
  'assets/images/animals/horse.webp',
  'assets/images/animals/lion.webp',
  'assets/images/animals/monkey.webp',
  'assets/images/animals/mouse.webp',
  'assets/images/animals/pig.webp',
  'assets/images/animals/rabbit.webp',
  'assets/images/animals/sheep.webp',
  'assets/images/animals/squirrel.webp',
  'assets/images/animals/tiger.webp',
  'assets/images/animals/turtle.webp',
  'assets/images/animals/wolf.webp',
  'assets/images/animals/zebra.webp',
  'assets/images/apple.webp',
  'assets/images/ball.webp',
  'assets/images/balloon.webp',
  'assets/images/banana.webp',
  'assets/images/bed.webp',
  'assets/images/bird.webp',
  'assets/images/birds/chick.webp',
  'assets/images/birds/chicken.webp',
  'assets/images/birds/crow.webp',
  'assets/images/birds/dove.webp',
  'assets/images/birds/duck.webp',
  'assets/images/birds/eagle.webp',
  'assets/images/birds/flamingo.webp',
  'assets/images/birds/goose.webp',
  'assets/images/birds/heron.webp',
  'assets/images/birds/hummingbird.webp',
  'assets/images/birds/magpie.webp',
  'assets/images/birds/ostrich.webp',
  'assets/images/birds/owl.webp',
  'assets/images/birds/parrot.webp',
  'assets/images/birds/peacock.webp',
  'assets/images/birds/penguin.webp',
  'assets/images/birds/rooster.webp',
  'assets/images/birds/seagull.webp',
  'assets/images/birds/sparrow.webp',
  'assets/images/birds/stork.webp',
  'assets/images/birds/swallow.webp',
  'assets/images/birds/swan.webp',
  'assets/images/birds/turkey.webp',
  'assets/images/birds/woodpecker.webp',
  'assets/images/wish/meal.webp',
  'assets/images/wish/drink.webp',
  'assets/images/wish/toilet.webp',
  'assets/images/wish/outside.webp',
  'assets/images/wish/cartoon.webp',
  'assets/images/wish/music.webp',
  'assets/images/wish/dance.webp',
  'assets/images/wish/play.webp',
  'assets/images/wish/read.webp',
  'assets/images/wish/video-call.svg',
  'assets/images/book.webp',
  'assets/images/bread.webp',
  'assets/images/cake.webp',
  'assets/images/car.webp',
  'assets/images/carrot.webp',
  'assets/images/cat.webp',
  'assets/images/clothes/backpack.webp',
  'assets/images/clothes/blouse.webp',
  'assets/images/clothes/boots.svg',
  'assets/images/clothes/cap.svg',
  'assets/images/clothes/coat.webp',
  'assets/images/clothes/dress.webp',
  'assets/images/clothes/glasses.svg',
  'assets/images/clothes/gloves.webp',
  'assets/images/clothes/handbag.svg',
  'assets/images/clothes/hat.svg',
  'assets/images/clothes/high-heels.svg',
  'assets/images/clothes/hiking-boots.svg',
  'assets/images/clothes/trousers.webp',
  'assets/images/clothes/necktie.svg',
  'assets/images/clothes/sandals.svg',
  'assets/images/clothes/scarf.webp',
  'assets/images/clothes/shoes.svg',
  'assets/images/clothes/shorts.webp',
  'assets/images/clothes/sneakers.svg',
  'assets/images/clothes/socks.webp',
  'assets/images/clothes/sun-hat.svg',
  'assets/images/clothes/sunglasses.svg',
  'assets/images/clothes/t-shirt.webp',
  'assets/images/clothes/umbrella.svg',
  'assets/images/fish.webp',
  'assets/images/flower.webp',
  'assets/images/fruit/apple.webp',
  'assets/images/fruit/apricot.webp',
  'assets/images/fruit/avocado.webp',
  'assets/images/fruit/banana.webp',
  'assets/images/fruit/blueberries.webp',
  'assets/images/fruit/cherries.webp',
  'assets/images/fruit/coconut.webp',
  'assets/images/fruit/fig.webp',
  'assets/images/fruit/grapes.webp',
  'assets/images/fruit/green-apple.webp',
  'assets/images/fruit/kiwi.webp',
  'assets/images/fruit/lemon.webp',
  'assets/images/fruit/mango.webp',
  'assets/images/fruit/melon.webp',
  'assets/images/fruit/orange.webp',
  'assets/images/fruit/peach.webp',
  'assets/images/fruit/mulberry.webp',
  'assets/images/fruit/pear.webp',
  'assets/images/fruit/persimmon.webp',
  'assets/images/fruit/pineapple.webp',
  'assets/images/fruit/plum.webp',
  'assets/images/fruit/pomegranate.webp',
  'assets/images/fruit/raspberry.webp',
  'assets/images/fruit/quince.webp',
  'assets/images/fruit/sour-cherry.webp',
  'assets/images/fruit/strawberry.webp',
  'assets/images/fruit/watermelon.webp',
  'assets/images/fruit/white-mulberry.webp',
  'assets/images/grapes.webp',
  'assets/images/house.webp',
  'assets/images/milk.webp',
  'assets/images/moon.svg',
  'assets/images/orange.webp',
  'assets/images/star.svg',
  'assets/images/strawberry.webp',
  'assets/images/sun.svg',
  'assets/images/transport/airplane.webp',
  'assets/images/transport/ambulance.webp',
  'assets/images/transport/bicycle.webp',
  'assets/images/transport/bus.webp',
  'assets/images/transport/cable-car.webp',
  'assets/images/transport/car.webp',
  'assets/images/transport/fire-engine.webp',
  'assets/images/transport/helicopter.webp',
  'assets/images/transport/kick-scooter.webp',
  'assets/images/transport/metro.webp',
  'assets/images/transport/minibus.webp',
  'assets/images/transport/motorcycle.webp',
  'assets/images/transport/police-car.webp',
  'assets/images/transport/rocket.webp',
  'assets/images/transport/sailboat.webp',
  'assets/images/transport/scooter.webp',
  'assets/images/transport/ship.webp',
  'assets/images/transport/speedboat.webp',
  'assets/images/transport/taxi.webp',
  'assets/images/transport/tractor.webp',
  'assets/images/transport/train.webp',
  'assets/images/transport/tram.webp',
  'assets/images/transport/trolleybus.webp',
  'assets/images/transport/truck.webp',
  'assets/images/tree.webp',
  'assets/images/vegetables/beans.webp',
  'assets/images/vegetables/beet.webp',
  'assets/images/vegetables/bell-pepper.webp',
  'assets/images/vegetables/broccoli.webp',
  'assets/images/vegetables/cabbage.webp',
  'assets/images/vegetables/carrot.webp',
  'assets/images/vegetables/cauliflower.webp',
  'assets/images/vegetables/corn.webp',
  'assets/images/vegetables/cucumber.webp',
  'assets/images/vegetables/eggplant.webp',
  'assets/images/vegetables/garlic.webp',
  'assets/images/vegetables/green-beans.webp',
  'assets/images/vegetables/hot-pepper.svg',
  'assets/images/vegetables/lettuce.webp',
  'assets/images/vegetables/mushroom.webp',
  'assets/images/vegetables/olives.webp',
  'assets/images/vegetables/onion.webp',
  'assets/images/vegetables/peas.webp',
  'assets/images/vegetables/potato.webp',
  'assets/images/vegetables/pumpkin.webp',
  'assets/images/vegetables/radish.webp',
  'assets/images/vegetables/sweet-potato.webp',
  'assets/images/vegetables/tomato.webp',
  'assets/images/vegetables/zucchini.webp',
  'assets/images/water.webp',
  'assets/icons/icon.svg',
  'assets/icons/game-mixed.webp',
  'assets/icons/letters-ka.svg',
  'assets/icons/game-bubbles.svg',
  'assets/icons/game-match.svg',
  'assets/icons/letters-en.svg',
  'assets/icons/letters-ru.svg',
  'assets/icons/icon-192.png',
  'assets/icons/icon-512.png',
  // clips:begin (generated by scripts/record-server.mjs)
  'assets/audio/ka/female/apple.wav',
  'assets/audio/ka/female/banana.wav',
  'assets/audio/ka/female/orange.wav',
  'assets/audio/ka/female/grapes.wav',
  'assets/audio/ka/female/strawberry.wav',
  'assets/audio/ka/female/carrot.wav',
  'assets/audio/ka/female/bread.wav',
  'assets/audio/ka/female/cake.wav',
  'assets/audio/ka/female/milk.wav',
  'assets/audio/ka/female/water.wav',
  'assets/audio/ka/female/bed.wav',
  'assets/audio/ka/female/house.wav',
  'assets/audio/ka/female/ball.wav',
  'assets/audio/ka/female/balloon.wav',
  'assets/audio/ka/female/car.wav',
  'assets/audio/ka/female/book.wav',
  'assets/audio/ka/female/sun.wav',
  'assets/audio/ka/female/moon.wav',
  'assets/audio/ka/female/star.wav',
  'assets/audio/ka/female/tree.wav',
  'assets/audio/ka/female/flower.wav',
  'assets/audio/ka/female/fish.wav',
  'assets/audio/ka/female/cat.wav',
  'assets/audio/ka/female/bird.wav',
  'assets/audio/ka/female/green-apple.wav',
  'assets/audio/ka/female/pear.wav',
  'assets/audio/ka/female/lemon.wav',
  'assets/audio/ka/female/watermelon.wav',
  'assets/audio/ka/female/blueberries.wav',
  'assets/audio/ka/female/melon.wav',
  'assets/audio/ka/female/cherries.wav',
  'assets/audio/ka/female/sour-cherry.wav',
  'assets/audio/ka/female/peach.wav',
  'assets/audio/ka/female/mango.wav',
  'assets/audio/ka/female/pineapple.wav',
  'assets/audio/ka/female/coconut.wav',
  'assets/audio/ka/female/kiwi.wav',
  'assets/audio/ka/female/avocado.wav',
  'assets/audio/ka/female/pomegranate.wav',
  'assets/audio/ka/female/plum.wav',
  'assets/audio/ka/female/fig.wav',
  'assets/audio/ka/female/apricot.wav',
  'assets/audio/ka/female/quince.wav',
  'assets/audio/ka/female/persimmon.wav',
  'assets/audio/ka/female/mulberry.wav',
  'assets/audio/ka/female/white-mulberry.wav',
  'assets/audio/ka/female/raspberry.wav',
  'assets/audio/ka/female/tomato.wav',
  'assets/audio/ka/female/eggplant.wav',
  'assets/audio/ka/female/potato.wav',
  'assets/audio/ka/female/corn.wav',
  'assets/audio/ka/female/hot-pepper.wav',
  'assets/audio/ka/female/bell-pepper.wav',
  'assets/audio/ka/female/cucumber.wav',
  'assets/audio/ka/female/lettuce.wav',
  'assets/audio/ka/female/broccoli.wav',
  'assets/audio/ka/female/garlic.wav',
  'assets/audio/ka/female/onion.wav',
  'assets/audio/ka/female/mushroom.wav',
  'assets/audio/ka/female/peas.wav',
  'assets/audio/ka/female/beans.wav',
  'assets/audio/ka/female/green-beans.wav',
  'assets/audio/ka/female/sweet-potato.wav',
  'assets/audio/ka/female/olives.wav',
  'assets/audio/ka/female/cabbage.wav',
  'assets/audio/ka/female/pumpkin.wav',
  'assets/audio/ka/female/beet.wav',
  'assets/audio/ka/female/radish.wav',
  'assets/audio/ka/female/zucchini.wav',
  'assets/audio/ka/female/cauliflower.wav',
  'assets/audio/ka/female/taxi.wav',
  'assets/audio/ka/female/bus.wav',
  'assets/audio/ka/female/minibus.wav',
  'assets/audio/ka/female/trolleybus.wav',
  'assets/audio/ka/female/tram.wav',
  'assets/audio/ka/female/train.wav',
  'assets/audio/ka/female/metro.wav',
  'assets/audio/ka/female/truck.wav',
  'assets/audio/ka/female/tractor.wav',
  'assets/audio/ka/female/motorcycle.wav',
  'assets/audio/ka/female/scooter.wav',
  'assets/audio/ka/female/bicycle.wav',
  'assets/audio/ka/female/kick-scooter.wav',
  'assets/audio/ka/female/airplane.wav',
  'assets/audio/ka/female/helicopter.wav',
  'assets/audio/ka/female/rocket.wav',
  'assets/audio/ka/female/ship.wav',
  'assets/audio/ka/female/sailboat.wav',
  'assets/audio/ka/female/speedboat.wav',
  'assets/audio/ka/female/ambulance.wav',
  'assets/audio/ka/female/fire-engine.wav',
  'assets/audio/ka/female/police-car.wav',
  'assets/audio/ka/female/cable-car.wav',
  'assets/audio/ka/female/t-shirt.wav',
  'assets/audio/ka/female/blouse.wav',
  'assets/audio/ka/female/trousers.wav',
  'assets/audio/ka/female/shorts.wav',
  'assets/audio/ka/female/dress.wav',
  'assets/audio/ka/female/coat.wav',
  'assets/audio/ka/female/scarf.wav',
  'assets/audio/ka/female/gloves.wav',
  'assets/audio/ka/female/socks.wav',
  'assets/audio/ka/female/necktie.wav',
  'assets/audio/ka/female/boots.wav',
  'assets/audio/ka/female/sneakers.wav',
  'assets/audio/ka/female/shoes.wav',
  'assets/audio/ka/female/high-heels.wav',
  'assets/audio/ka/female/sandals.wav',
  'assets/audio/ka/female/hiking-boots.wav',
  'assets/audio/ka/female/hat.wav',
  'assets/audio/ka/female/cap.wav',
  'assets/audio/ka/female/sun-hat.wav',
  'assets/audio/ka/female/glasses.wav',
  'assets/audio/ka/female/sunglasses.wav',
  'assets/audio/ka/female/backpack.wav',
  'assets/audio/ka/female/handbag.wav',
  'assets/audio/ka/female/umbrella.wav',
  'assets/audio/ka/female/dog.wav',
  'assets/audio/ka/female/horse.wav',
  'assets/audio/ka/female/cow.wav',
  'assets/audio/ka/female/pig.wav',
  'assets/audio/ka/female/sheep.wav',
  'assets/audio/ka/female/goat.wav',
  'assets/audio/ka/female/rabbit.wav',
  'assets/audio/ka/female/mouse.wav',
  'assets/audio/ka/female/hedgehog.wav',
  'assets/audio/ka/female/squirrel.wav',
  'assets/audio/ka/female/fox.wav',
  'assets/audio/ka/female/wolf.wav',
  'assets/audio/ka/female/bear.wav',
  'assets/audio/ka/female/lion.wav',
  'assets/audio/ka/female/tiger.wav',
  'assets/audio/ka/female/elephant.wav',
  'assets/audio/ka/female/giraffe.wav',
  'assets/audio/ka/female/zebra.wav',
  'assets/audio/ka/female/monkey.wav',
  'assets/audio/ka/female/camel.wav',
  'assets/audio/ka/female/deer.wav',
  'assets/audio/ka/female/frog.wav',
  'assets/audio/ka/female/turtle.wav',
  'assets/audio/ka/female/sparrow.wav',
  'assets/audio/ka/female/dove.wav',
  'assets/audio/ka/female/eagle.wav',
  'assets/audio/ka/female/duck.wav',
  'assets/audio/ka/female/swan.wav',
  'assets/audio/ka/female/owl.wav',
  'assets/audio/ka/female/flamingo.wav',
  'assets/audio/ka/female/peacock.wav',
  'assets/audio/ka/female/parrot.wav',
  'assets/audio/ka/female/penguin.wav',
  'assets/audio/ka/female/chicken.wav',
  'assets/audio/ka/female/rooster.wav',
  'assets/audio/ka/female/chick.wav',
  'assets/audio/ka/female/turkey.wav',
  'assets/audio/ka/female/goose.wav',
  'assets/audio/ka/female/crow.wav',
  'assets/audio/ka/female/stork.wav',
  'assets/audio/ka/female/seagull.wav',
  'assets/audio/ka/female/woodpecker.wav',
  'assets/audio/ka/female/hummingbird.wav',
  'assets/audio/ka/female/ostrich.wav',
  'assets/audio/ka/female/magpie.wav',
  'assets/audio/ka/female/swallow.wav',
  'assets/audio/ka/female/heron.wav',
  'assets/audio/ka/female/meal.wav',
  'assets/audio/ka/female/drink.wav',
  'assets/audio/ka/female/toilet.wav',
  'assets/audio/ka/female/outside.wav',
  'assets/audio/ka/female/cartoon.wav',
  'assets/audio/ka/female/music.wav',
  'assets/audio/ka/female/dance.wav',
  'assets/audio/ka/female/play.wav',
  'assets/audio/ka/female/read.wav',
  'assets/audio/ka/female/video-call.wav',
  'assets/audio/ka/female/circle.wav',
  'assets/audio/ka/female/square.wav',
  'assets/audio/ka/female/triangle.wav',
  'assets/audio/ka/female/ka-1.wav',
  'assets/audio/ka/female/ka-2.wav',
  'assets/audio/ka/female/ka-3.wav',
  'assets/audio/ka/female/ka-4.wav',
  'assets/audio/ka/female/ka-5.wav',
  'assets/audio/ka/female/ka-6.wav',
  'assets/audio/ka/female/ka-7.wav',
  'assets/audio/ka/female/ka-8.wav',
  'assets/audio/ka/female/ka-9.wav',
  'assets/audio/ka/female/ka-10.wav',
  'assets/audio/ka/female/ka-11.wav',
  'assets/audio/ka/female/ka-12.wav',
  'assets/audio/ka/female/ka-13.wav',
  'assets/audio/ka/female/ka-14.wav',
  'assets/audio/ka/female/ka-15.wav',
  'assets/audio/ka/female/ka-16.wav',
  'assets/audio/ka/female/ka-17.wav',
  'assets/audio/ka/female/ka-18.wav',
  'assets/audio/ka/female/ka-19.wav',
  'assets/audio/ka/female/ka-20.wav',
  'assets/audio/ka/female/ka-21.wav',
  'assets/audio/ka/female/ka-22.wav',
  'assets/audio/ka/female/ka-23.wav',
  'assets/audio/ka/female/ka-24.wav',
  'assets/audio/ka/female/ka-25.wav',
  'assets/audio/ka/female/ka-26.wav',
  'assets/audio/ka/female/ka-27.wav',
  'assets/audio/ka/female/ka-28.wav',
  'assets/audio/ka/female/ka-29.wav',
  'assets/audio/ka/female/ka-30.wav',
  'assets/audio/ka/female/ka-31.wav',
  'assets/audio/ka/female/ka-32.wav',
  'assets/audio/ka/female/ka-33.wav',
  'assets/audio/ka/female/well-done.wav',
  // clips:end
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE.map((url) => new Request(url, { cache: 'no-cache' }))))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((names) =>
        Promise.all(
          names
            .filter((n) => n !== CACHE_NAME && !n.startsWith(VOICE_CACHE_PREFIX))
            .map((n) => caches.delete(n)),
        ),
      )
      .then(dropRetiredVoices)
      .then(() => self.clients.claim()),
  );
});

/**
 * Free the space of voices removed from the app (the Georgian Natia voice,
 * about 63 MB): its model, config and synthesised words.
 */
async function dropRetiredVoices() {
  try {
    for (const name of await caches.keys()) {
      if (!name.startsWith(VOICE_CACHE_PREFIX)) continue;
      const cache = await caches.open(name);
      for (const request of await cache.keys()) {
        if (/natia/i.test(request.url)) await cache.delete(request);
      }
    }
  } catch {
    // Not worth failing activation over.
  }
}

/**
 * The same request, but checked with the server instead of the HTTP cache.
 * A navigation request can't be copied with options, so it's rebuilt from its URL.
 * @param {Request} request
 */
function revalidating(request) {
  return request.mode === 'navigate'
    ? new Request(request.url, { cache: 'no-cache', credentials: 'same-origin' })
    : new Request(request, { cache: 'no-cache' });
}

/**
 * How long to wait for the network before answering from the cache instead.
 * A connection that stalls rather than failing (weak mobile signal, a captive
 * Wi-Fi portal) would otherwise leave pictures and sounds hanging for as long
 * as the browser keeps trying; with a cached copy at hand there is no reason
 * to make a child wait for it.
 */
const NETWORK_TIMEOUT_MS = 4000;

/**
 * Keep a fresh copy of a response for offline use. Only whole responses:
 * audio is often fetched in parts (206), and the cache refuses those.
 * @param {Request} request
 * @param {Response} response
 */
function store(request, response) {
  if (response.status !== 200) return;
  const copy = response.clone();
  caches
    .open(CACHE_NAME)
    .then((cache) => cache.put(request, copy))
    .catch(() => {}); // a full disk or a refused response: the network copy still stands
}

/** @param {Request} request */
function cached(request) {
  return caches
    .match(request, { ignoreSearch: true })
    .then((hit) => hit ?? (request.mode === 'navigate' ? caches.match('index.html') : undefined));
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;

  // Network first, so an online device always gets the latest files. The
  // network also keeps going after a timeout, so the cache is refreshed for
  // next time even when this answer came from it.
  const network = fetch(revalidating(request)).then((response) => {
    store(request, response);
    return response;
  });
  // Only a request that has a cached copy is worth giving up on early.
  const fallback = new Promise((resolve) => setTimeout(resolve, NETWORK_TIMEOUT_MS))
    .then(() => cached(request))
    .then((hit) => hit ?? network);

  event.respondWith(
    Promise.race([network, fallback])
      .catch(() => cached(request))
      .then((response) => response ?? Response.error()),
  );
  // Let the refresh finish even if the page was answered from the cache.
  event.waitUntil(network.then(() => {}, () => {}));
});
