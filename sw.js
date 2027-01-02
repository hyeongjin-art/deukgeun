/* 득근일지: 오프라인 실행과 알림. 빌드할 때 vite.config.ts가 아래 세 값을 채운다.
   화면은 저장해 둔 판을 연다. 새 판은 파일을 모두 받은 뒤에만, 앱이 바꾸라고 할 때 한꺼번에 바뀐다. */
const CACHE = `deukgeun-${"a9a92ca58834"}`;
const FILES = {"./art/bar.webp":"283401cbaf04","./art/body-on.webp":"38606edc8408","./art/body.webp":"a86cb592a5e1","./art/clear.webp":"d499d21b5b4c","./art/ex/abductor.webp":"ac7dfe6dccb2","./art/ex/abwheel.webp":"1c3058844325","./art/ex/assistdip.webp":"446c8fc76316","./art/ex/assistpull.webp":"bec4a51e292a","./art/ex/backext.webp":"1fee485b0338","./art/ex/bandapart.webp":"404d77ffba78","./art/ex/bandcurl.webp":"abf1a7ad0379","./art/ex/bandlat.webp":"cdbdd41faa3c","./art/ex/bandpull.webp":"7a8999ca1a39","./art/ex/bandrow.webp":"4a246b87199d","./art/ex/bandwalk.webp":"4b8cad1a0746","./art/ex/bbcurl.webp":"6bc455bb9eb0","./art/ex/bench.webp":"9e4bc4ebb773","./art/ex/benchdip.webp":"2ae047d4231b","./art/ex/bike.webp":"ea2809c7e63a","./art/ex/birddog.webp":"654e5c09b38e","./art/ex/bodycalf.webp":"7b91f47b5426","./art/ex/bodylunge.webp":"d2d3e5abc3bd","./art/ex/bodysquat.webp":"9031a355b2df","./art/ex/bridge.webp":"a969406b413c","./art/ex/bss.webp":"12f255b3fbc0","./art/ex/cablecrunch.webp":"f9146755c962","./art/ex/cablecurl.webp":"2d8849457830","./art/ex/cablefly.webp":"1c8e5ab6f621","./art/ex/cablelat.webp":"596cf96e8792","./art/ex/cableoh.webp":"e994e68e027e","./art/ex/calf.webp":"f86f65318105","./art/ex/catcow.webp":"f97e45b035c1","./art/ex/chinup.webp":"4c7cf9dea5e7","./art/ex/climber.webp":"b9860ee05aa4","./art/ex/closegrip.webp":"a142af2f70a3","./art/ex/crunch.webp":"07a50d865bf0","./art/ex/dbbench.webp":"80ae9c335eeb","./art/ex/dbcurl.webp":"bd15ef2af2e5","./art/ex/dbfly.webp":"95490eac57c4","./art/ex/dboh.webp":"7c5694108397","./art/ex/dbpress.webp":"8bf3e93c67a1","./art/ex/dbrdl.webp":"208cc698f7d3","./art/ex/dbrow.webp":"b89261b976d1","./art/ex/deadbug.webp":"4881dccf10b7","./art/ex/deadlift.webp":"982fac14eb50","./art/ex/decpush.webp":"71223e7dcd0f","./art/ex/diamond.webp":"b3ac58d7ba77","./art/ex/dips.webp":"e27bac152c55","./art/ex/erg.webp":"df3f06def71a","./art/ex/facepull.webp":"5746bccaf5e1","./art/ex/floorpress.webp":"b39413d833ce","./art/ex/foam.webp":"f9ba2a7fbf89","./art/ex/frontsquat.webp":"869a8d619207","./art/ex/glutebridge.webp":"85179e8c5e15","./art/ex/goblet.webp":"716266329402","./art/ex/hack.webp":"a61532372674","./art/ex/hammer.webp":"e5a5e4702145","./art/ex/hamstretch.webp":"f444dc2ea44a","./art/ex/hike.webp":"6e6b9717e3bf","./art/ex/hip9090.webp":"14c38f749a27","./art/ex/hipthrust.webp":"1e8d2e82ddbd","./art/ex/incbench.webp":"eb347a632c6c","./art/ex/inccurl.webp":"5ab5a58527cc","./art/ex/incdb.webp":"c3bb3f134abe","./art/ex/incmachine.webp":"ebc48e466c8b","./art/ex/invrow.webp":"59c65639311c","./art/ex/kbswing.webp":"02b5998cefa2","./art/ex/kneepush.webp":"5f30c470a8f9","./art/ex/lateral.webp":"60ea1d6efa2f","./art/ex/latpull.webp":"c17e092caf14","./art/ex/legcurl.webp":"052702aafea6","./art/ex/legext.webp":"95ea6575deb3","./art/ex/legpress.webp":"7af98010d71f","./art/ex/legraise.webp":"b706fa74cd3c","./art/ex/lunge.webp":"740b731cde3d","./art/ex/lyingraise.webp":"5fa8ff25fa8b","./art/ex/mchest.webp":"1bca56718732","./art/ex/mlateral.webp":"a5fef0c85919","./art/ex/mrow.webp":"8263c44ddfff","./art/ex/mshoulder.webp":"061d3b17d197","./art/ex/mthrust.webp":"a9e28e628a46","./art/ex/ohp.webp":"b346e5d29422","./art/ex/pallof.webp":"8e66454786df","./art/ex/pecdeck.webp":"f3044e698cfc","./art/ex/pike.webp":"3e70552d7a48","./art/ex/pilates.webp":"f9fcb89d33f3","./art/ex/plank.webp":"ddd1543fac50","./art/ex/pullover.webp":"0a4adaa10ae8","./art/ex/pullup.webp":"c20455bda030","./art/ex/pushdown.webp":"1c7acf07e158","./art/ex/pushup.webp":"1d1a2be39481","./art/ex/quadstretch.webp":"d27db351f7ff","./art/ex/rdl.webp":"62c7ddbf6aac","./art/ex/reardb.webp":"70fc701f2414","./art/ex/revpec.webp":"5970256afbb8","./art/ex/rope.webp":"c6a322d54151","./art/ex/row.webp":"ac2ab6060921","./art/ex/run.webp":"35d9e0c65824","./art/ex/seatedrow.webp":"37d6d673c49d","./art/ex/shrug.webp":"8adcfc84a211","./art/ex/sideleg.webp":"fa73d8c2dc4c","./art/ex/sideplank.webp":"6d4ff38c7260","./art/ex/skull.webp":"3bd590509725","./art/ex/slidecurl.webp":"62d8ec1e6efe","./art/ex/smithbench.webp":"85445a1b39b6","./art/ex/smithsquat.webp":"3b71477606ba","./art/ex/sport.webp":"3e9540b3c652","./art/ex/squat.webp":"b79301af6d8d","./art/ex/stair.webp":"16abd806fbb6","./art/ex/stepup.webp":"9d3461a40491","./art/ex/stretch.webp":"d0cd491e1f30","./art/ex/superman.webp":"353c9512b9c8","./art/ex/swim.webp":"689b4772c85a","./art/ex/tbar.webp":"71c0777046fc","./art/ex/thoracic.webp":"155f818e1d2b","./art/ex/vpulldown.webp":"54a9cde951ea","./art/ex/walk.webp":"51ac1b262357","./art/ex/wallsit.webp":"b96614c04849","./art/ex/wallslide.webp":"450c8f3446b2","./art/ex/wristcurl.webp":"237120702857","./art/ex/yoga.webp":"15065b582f83","./art/figure-map.webp":"542a2a7f384e","./art/figure.bin":"e2ad4a375a78","./art/iron.webp":"03146784662b","./art/plate.webp":"3bbdbb3c51fe","./art/t/bag.webp":"a2ee65eed581","./art/t/bagel.webp":"694f00e7df2a","./art/t/beer.webp":"893e9428acb6","./art/t/bell-cheer.webp":"97c6c8e3d9e7","./art/t/bell-coach.webp":"ee35390ba49c","./art/t/bell-drink.webp":"2cdb9c5ea91a","./art/t/bell-eat.webp":"eb69ebed398e","./art/t/bell-fast.webp":"dcb3098ce219","./art/t/bell-full.webp":"bbdee78e59e3","./art/t/bell-hi.webp":"3b53976a2065","./art/t/bell-hungry.webp":"f84e293764ee","./art/t/bell-lift.webp":"69d096ef7c6e","./art/t/bell-look.webp":"064693fc0f56","./art/t/bell-plan.webp":"8b3197e1c041","./art/t/bell-rest.webp":"77eac9fb0ff5","./art/t/bell-shop.webp":"f76cc96068dc","./art/t/bell-tipsy.webp":"09eb37cc24de","./art/t/bell-tired.webp":"37191b27c76f","./art/t/bell-weigh.webp":"1d32967753dd","./art/t/bibimbap.webp":"01f47532e671","./art/t/bonesoup.webp":"c0cd5ac7a94e","./art/t/bubble.webp":"9f5a7ba165ed","./art/t/bulgogi.webp":"c5c0e7e14d9e","./art/t/burger.webp":"74ce0952886c","./art/t/chickbowl.webp":"dc5157e6780e","./art/t/chicken.webp":"f77fadba3fd9","./art/t/chickplate.webp":"d7d4b1eff41c","./art/t/coffee.webp":"dd53e3e28312","./art/t/coins.webp":"13697860b18a","./art/t/curry.webp":"f89db201531a","./art/t/cutlet.webp":"ae895542891d","./art/t/doen.webp":"c52c200140fc","./art/t/drum.webp":"c7304dc4b4aa","./art/t/dumbbell.webp":"8d8aa5183280","./art/t/eggfruit.webp":"b85073909a9a","./art/t/eggs.webp":"730935c25211","./art/t/eggtoast.webp":"64fc89308f33","./art/t/face-angry.webp":"8c571acfb3ea","./art/t/face-bad.webp":"e5b347683831","./art/t/face-good.webp":"e3adee79a687","./art/t/face-great.webp":"b12b5dcbdc21","./art/t/face-low.webp":"5c5c7b619a92","./art/t/face-soso.webp":"3770c36ed23a","./art/t/friedrice.webp":"4df973bf307d","./art/t/fruit.webp":"506fe70a99cc","./art/t/gimbap.webp":"e364242e958e","./art/t/gomtang.webp":"bf2c85eae61c","./art/t/hotpot.webp":"b51246fb439b","./art/t/jeyuk.webp":"044f3be71c51","./art/t/jjim.webp":"3c8b4c06b34e","./art/t/kimchi.webp":"78f00299b51a","./art/t/lunchbox.webp":"c5dad1b62a05","./art/t/mackerel.webp":"2af345b27f8a","./art/t/makgeolli.webp":"d4352d7ab5e1","./art/t/milk.webp":"ee124b55a442","./art/t/miyeok.webp":"d0f6f1eaa562","./art/t/moon.webp":"bc8f9599d5bf","./art/t/naeng.webp":"6c98538d3b33","./art/t/oats.webp":"8125585462e3","./art/t/omurice.webp":"ce71c6545ae7","./art/t/onigiri.webp":"a0a3a64228aa","./art/t/parcel.webp":"9a09d2be9006","./art/t/pasta.webp":"db56d585f092","./art/t/pbtoast.webp":"5319fa83617b","./art/t/pizza.webp":"680dfbe17d0b","./art/t/porridge.webp":"bd7d1377087c","./art/t/ramyeon.webp":"68496c9f72bf","./art/t/salad.webp":"503aa4c23b7b","./art/t/salmonbowl.webp":"827c2da8286e","./art/t/samgye.webp":"115841aa77ef","./art/t/samgyeop.webp":"2ceaa8b00bf4","./art/t/sandwich.webp":"165a702ca17d","./art/t/scale.webp":"29826273b159","./art/t/shaker.webp":"a5fdb03c1b56","./art/t/shrimppasta.webp":"9b16ec7e30ea","./art/t/soju.webp":"155862b5cb29","./art/t/soup.webp":"68719fd47f0a","./art/t/steak.webp":"f8a67a90fd9b","./art/t/sundubu.webp":"092f1209fa23","./art/t/sushi.webp":"7ad8bef08284","./art/t/suyuk.webp":"196214e93f03","./art/t/tofu.webp":"79bc63833f91","./art/t/tofusalad.webp":"1ef71799ea22","./art/t/tray.webp":"8027129fd797","./art/t/tteokbokki.webp":"71b707b9274a","./art/t/tunamayo.webp":"476424e79b46","./art/t/udon.webp":"681a106727a7","./art/t/water.webp":"d2be6ea0c7a4","./art/t/whisky.webp":"de06c76dbcd5","./art/t/widget.webp":"3762a0f255b2","./art/t/wine.webp":"1ddecf26dc6d","./art/t/wrap.webp":"e097fa1688af","./art/t/yogurt.webp":"602829ff7f7f","./assets/ItemSwipeLayer-Bk50GLhq.js":"833ee1a48744","./assets/MenuBottomSheet-IMD7MlEt.js":"a63cc4a06829","./assets/index-D0dJ7nFy.css":"2e670fc50be1","./assets/index-DSWJEpQw.js":"d634e4565bcb","./assets/node.browser-BA0x0Kad.js":"4cc0ca5db369","./assets/node.browser-nWBmlPK1.js":"8840f9293d74","./assets/node.browser-xeDuzJSh.js":"6affcedabc44","./assets/sdk-BuJ9S4ug.js":"275e1c498f61","./assets/stage-Bn-Iw-Ad.js":"f5223a5bd410","./fonts/paperlogy-400.woff2":"0137eda0b5f0","./fonts/paperlogy-500.woff2":"137a8f93b360","./fonts/paperlogy-600.woff2":"7016dbe1818b","./fonts/paperlogy-700.woff2":"0e153d1ce5ed","./fonts/paperlogy-900.woff2":"640ade7cc3c3","./foods.json":"8e2705b0d342","./icons/apple-touch-icon-180.png":"6f9a3f536c50","./icons/favicon-48.png":"9e4e04f44301","./icons/icon-192.png":"dc14ca426467","./icons/icon-512.png":"7b53f5bdd565","./icons/icon-maskable-512.png":"41ea0843f7b9","./manifest.webmanifest":"a4076864dd0f","./index.html":"58b335c1864d"};
/** 알림이 왔을 때 결과를 계산하는 파일(src/push/worker.ts) */
const BRAIN = "./assets/push-459e89bf343f.js";
const LIST = './_files.json';
const PAGE = './index.html';
const HOME = new URL('./', self.location).pathname;

/** 한 번에 받는 파일 수. 많은 파일을 조금씩 받다가 끊기면 남는 것이 없으므로, 몇 개씩 끝까지 받는다 */
const LANES = 8;

/** 바뀌지 않은 파일은 앞 판에서 옮겨 오고, 받다가 끊긴 적이 있으면 남은 것만 받는다.
    CACHE의 이름은 파일 내용으로 정하므로 여기에는 이 판의 파일만 들어 있다 */
async function fill() {
  const next = await caches.open(CACHE);
  const have = new Set((await next.keys()).map((r) => r.url));
  const olds = [];
  for (const k of await caches.keys()) {
    if (!k.startsWith('deukgeun-') || k === CACHE) continue;
    const c = await caches.open(k);
    const l = await c.match(LIST);
    if (l) olds.push([c, await l.json()]);
  }
  const one = async ([url, sum]) => {
    for (const [c, l] of olds) {
      if (l[url] !== sum) continue;
      const r = await c.match(url);
      if (r) return next.put(url, r);
    }
    let r = await fetch(new Request(url === PAGE ? './' : url, {cache: 'no-cache'}));
    if (!r.ok) throw new Error(`${r.status} ${url}`);
    if (r.redirected) r = new Response(await r.blob(), {headers: {'content-type': r.headers.get('content-type') ?? ''}});
    return next.put(url, r);
  };
  const left = Object.entries(FILES).filter(([url]) => !have.has(new URL(url, self.location).href));
  await Promise.all(Array.from({length: LANES}, async () => { for (let x = left.shift(); x; x = left.shift()) await one(x); }));
  await next.put(LIST, new Response(JSON.stringify(FILES), {headers: {'content-type': 'application/json'}}));
}
/** 알림이 올 때에만 연다. 브라우저는 설치하는 동안 한 번 연 파일만 나중에도 열게 해 주므로 설치할 때 미리 열어 둔다 */
function brain() {
  if (!self.dgPush) importScripts(BRAIN);
  return self.dgPush;
}
/** 이 파일을 받지 못해도 새 판은 설치한다. 알림은 서버가 적어 보낸 글로 보인다 */
async function warm() {
  for (let i = 0; i < 3; i++) {
    try { brain(); return; } catch { await new Promise((ok) => setTimeout(ok, 400)); }
  }
}
self.addEventListener('install', (e) => e.waitUntil(fill().then(warm)));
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

/* ------------------------------------------------------------------ 알림 */
/** navigate는 아이폰이 눌렀을 때 여는 주소, data.url은 다른 휴대폰이 쓰는 같은 주소 */
const show = (n) => self.registration.showNotification(n.title, {
  body: n.body ?? '', lang: 'ko-KR', icon: './icons/icon-192.png', silent: !!n.silent,
  ...(n.tag ? {tag: n.tag, renotify: !n.silent} : {}), ...(n.navigate ? {navigate: n.navigate} : {}),
  data: {...n.data, url: n.navigate},
});
const world = {
  // 같은 주소를 쓰는 다른 사이트의 화면은 이 앱이 아니다
  pages: async () => (await self.clients.matchAll({type: 'window', includeUncontrolled: true})).filter((x) => new URL(x.url).pathname.startsWith(HOME)),
  shown: () => self.registration.getNotifications(),
  show,
  file: async (path) => (await (await caches.open(CACHE)).match(path)) ?? fetch(path),
};
self.addEventListener('push', (e) => {
  // iOS 18.4부터는 서버가 적은 알림을 브라우저가 먼저 읽어 준다(선언형). 여기서 아무것도 보이지 않으면 그 글이 그대로 보인다
  const given = e.notification;
  let n = null;
  try { n = given ? {title: given.title, body: given.body, tag: given.tag, navigate: given.navigate, data: given.data} : e.data.json().notification; } catch { /* 읽을 수 없는 알림 */ }
  e.waitUntil((async () => {
    let done = false;
    try { done = !!n && await brain()(n, world); } catch { /* 계산하지 못하면 서버의 글을 보인다 */ }
    // 알림을 받고도 보이지 않으면 휴대폰이 알림을 끊으므로, 읽을 수 없더라도 하나는 보인다
    if (!done && !given) await show(n?.title ? n : {title: '득근일지', body: '새 소식이 있습니다. 앱에서 확인해 주십시오.', navigate: new URL('./', self.location).href});
  })());
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const url = e.notification.data?.url ?? new URL('./', self.location).href;
  e.waitUntil((async () => {
    const [page] = await self.clients.matchAll({type: 'window'});
    if (!page) return self.clients.openWindow(url);
    page.postMessage({dg: 'go', url});
    return page.focus();
  })());
});
