/* 득근일지: 오프라인 실행. 빌드할 때 vite.config.ts가 아래 두 값을 채운다.
   화면은 저장해 둔 판을 연다. 새 판은 파일을 모두 받은 뒤에만, 앱이 바꾸라고 할 때 한꺼번에 바뀐다. */
const CACHE = `deukgeun-${"faf3af1cf214"}`;
const FILES = {"./art/bar.webp":"283401cbaf04","./art/body-on.webp":"b7168e1819a8","./art/body.webp":"d4b776f7e051","./art/clear.webp":"d499d21b5b4c","./art/iron.webp":"03146784662b","./art/plate.webp":"3bbdbb3c51fe","./art/t/bag.webp":"a2ee65eed581","./art/t/bagel.webp":"694f00e7df2a","./art/t/beer.webp":"893e9428acb6","./art/t/bell-cheer.webp":"97c6c8e3d9e7","./art/t/bell-drink.webp":"2cdb9c5ea91a","./art/t/bell-eat.webp":"eb69ebed398e","./art/t/bell-fast.webp":"dcb3098ce219","./art/t/bell-full.webp":"bbdee78e59e3","./art/t/bell-hi.webp":"3b53976a2065","./art/t/bell-hungry.webp":"f84e293764ee","./art/t/bell-lift.webp":"69d096ef7c6e","./art/t/bell-look.webp":"064693fc0f56","./art/t/bell-rest.webp":"77eac9fb0ff5","./art/t/bell-shop.webp":"f76cc96068dc","./art/t/bell-tipsy.webp":"09eb37cc24de","./art/t/bell-tired.webp":"37191b27c76f","./art/t/bell-weigh.webp":"1d32967753dd","./art/t/bibimbap.webp":"01f47532e671","./art/t/bonesoup.webp":"c0cd5ac7a94e","./art/t/bubble.webp":"9f5a7ba165ed","./art/t/bulgogi.webp":"c5c0e7e14d9e","./art/t/burger.webp":"74ce0952886c","./art/t/chickbowl.webp":"dc5157e6780e","./art/t/chicken.webp":"f77fadba3fd9","./art/t/chickplate.webp":"d7d4b1eff41c","./art/t/coffee.webp":"dd53e3e28312","./art/t/coins.webp":"13697860b18a","./art/t/curry.webp":"f89db201531a","./art/t/cutlet.webp":"ae895542891d","./art/t/doen.webp":"c52c200140fc","./art/t/drum.webp":"c7304dc4b4aa","./art/t/dumbbell.webp":"8d8aa5183280","./art/t/eggfruit.webp":"b85073909a9a","./art/t/eggs.webp":"730935c25211","./art/t/eggtoast.webp":"64fc89308f33","./art/t/face-angry.webp":"8c571acfb3ea","./art/t/face-bad.webp":"e5b347683831","./art/t/face-good.webp":"e3adee79a687","./art/t/face-great.webp":"b12b5dcbdc21","./art/t/face-low.webp":"5c5c7b619a92","./art/t/face-soso.webp":"3770c36ed23a","./art/t/friedrice.webp":"4df973bf307d","./art/t/fruit.webp":"506fe70a99cc","./art/t/gimbap.webp":"e364242e958e","./art/t/gomtang.webp":"bf2c85eae61c","./art/t/hotpot.webp":"b51246fb439b","./art/t/jeyuk.webp":"044f3be71c51","./art/t/jjim.webp":"3c8b4c06b34e","./art/t/kimchi.webp":"78f00299b51a","./art/t/lunchbox.webp":"c5dad1b62a05","./art/t/mackerel.webp":"2af345b27f8a","./art/t/makgeolli.webp":"d4352d7ab5e1","./art/t/milk.webp":"ee124b55a442","./art/t/miyeok.webp":"d0f6f1eaa562","./art/t/moon.webp":"bc8f9599d5bf","./art/t/naeng.webp":"6c98538d3b33","./art/t/oats.webp":"8125585462e3","./art/t/omurice.webp":"ce71c6545ae7","./art/t/onigiri.webp":"a0a3a64228aa","./art/t/parcel.webp":"9a09d2be9006","./art/t/pasta.webp":"db56d585f092","./art/t/pbtoast.webp":"5319fa83617b","./art/t/pizza.webp":"680dfbe17d0b","./art/t/porridge.webp":"bd7d1377087c","./art/t/ramyeon.webp":"68496c9f72bf","./art/t/salad.webp":"503aa4c23b7b","./art/t/salmonbowl.webp":"827c2da8286e","./art/t/samgye.webp":"115841aa77ef","./art/t/samgyeop.webp":"2ceaa8b00bf4","./art/t/sandwich.webp":"165a702ca17d","./art/t/scale.webp":"29826273b159","./art/t/shaker.webp":"a5fdb03c1b56","./art/t/shrimppasta.webp":"9b16ec7e30ea","./art/t/soju.webp":"155862b5cb29","./art/t/soup.webp":"68719fd47f0a","./art/t/steak.webp":"f8a67a90fd9b","./art/t/sundubu.webp":"092f1209fa23","./art/t/sushi.webp":"7ad8bef08284","./art/t/suyuk.webp":"196214e93f03","./art/t/tofu.webp":"79bc63833f91","./art/t/tofusalad.webp":"1ef71799ea22","./art/t/tray.webp":"8027129fd797","./art/t/tteokbokki.webp":"71b707b9274a","./art/t/tunamayo.webp":"476424e79b46","./art/t/udon.webp":"681a106727a7","./art/t/water.webp":"d2be6ea0c7a4","./art/t/whisky.webp":"de06c76dbcd5","./art/t/wine.webp":"1ddecf26dc6d","./art/t/wrap.webp":"e097fa1688af","./art/t/yogurt.webp":"602829ff7f7f","./assets/ItemSwipeLayer-D1WlM9MQ.js":"08251ed15485","./assets/MenuBottomSheet-CllIZWIW.js":"7a28ec058b48","./assets/index-C-MNg1je.js":"b3f3497b3d01","./assets/index-DayNE3VN.css":"376bd7f8c845","./assets/node.browser-BmNTuYyN.js":"1f660e936f54","./assets/node.browser-ChXQdRKF.js":"9d8f65e0f985","./assets/node.browser-xeDuzJSh.js":"6affcedabc44","./assets/sdk-xT7xnXtR.js":"9213104b21ac","./fonts/paperlogy-400.woff2":"0137eda0b5f0","./fonts/paperlogy-500.woff2":"137a8f93b360","./fonts/paperlogy-600.woff2":"7016dbe1818b","./fonts/paperlogy-700.woff2":"0e153d1ce5ed","./fonts/paperlogy-900.woff2":"640ade7cc3c3","./foods.json":"8e2705b0d342","./icons/apple-touch-icon-180.png":"6f9a3f536c50","./icons/favicon-48.png":"9e4e04f44301","./icons/icon-192.png":"dc14ca426467","./icons/icon-512.png":"7b53f5bdd565","./icons/icon-maskable-512.png":"41ea0843f7b9","./manifest.webmanifest":"a4076864dd0f","./index.html":"2da767b22c21"};
const LIST = './_files.json';
const PAGE = './index.html';
const HOME = new URL('./', self.location).pathname;

/** 바뀌지 않은 파일은 앞 판에서 옮겨 와 다시 받지 않는다 */
async function fill() {
  const next = await caches.open(CACHE);
  const olds = [];
  for (const k of await caches.keys()) {
    if (!k.startsWith('deukgeun-') || k === CACHE) continue;
    const c = await caches.open(k);
    const l = await c.match(LIST);
    if (l) olds.push([c, await l.json()]);
  }
  await Promise.all(Object.entries(FILES).map(async ([url, sum]) => {
    for (const [c, l] of olds) {
      if (l[url] !== sum) continue;
      const r = await c.match(url);
      if (r) return next.put(url, r);
    }
    let r = await fetch(new Request(url === PAGE ? './' : url, {cache: 'no-cache'}));
    if (!r.ok) throw new Error(`${r.status} ${url}`);
    if (r.redirected) r = new Response(await r.blob(), {headers: {'content-type': r.headers.get('content-type') ?? ''}});
    return next.put(url, r);
  }));
  await next.put(LIST, new Response(JSON.stringify(FILES), {headers: {'content-type': 'application/json'}}));
}
self.addEventListener('install', (e) => e.waitUntil(fill()));
self.addEventListener('activate', (e) => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('deukgeun-') && k !== CACHE) await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener('message', (e) => { if (e.data === 'apply') void self.skipWaiting(); });
self.addEventListener('fetch', (e) => {
  const r = e.request;
  const u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== self.location.origin || !u.pathname.startsWith(HOME)) return;
  const path = u.pathname.slice(HOME.length);
  if (path === 'version.txt' || path.startsWith('api/')) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    const hit = await c.match(r.mode === 'navigate' ? PAGE : `./${path}`, {ignoreSearch: true});
    return hit ?? fetch(r);
  })());
});
