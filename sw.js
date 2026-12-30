/* 득근일지: 오프라인 실행과 알림. 빌드할 때 vite.config.ts가 아래 세 값을 채운다.
   화면은 저장해 둔 판을 연다. 새 판은 파일을 모두 받은 뒤에만, 앱이 바꾸라고 할 때 한꺼번에 바뀐다. */
const CACHE = `deukgeun-${"da8e83a8466b"}`;
const FILES = {"./art/bar.webp":"283401cbaf04","./art/body-on.webp":"b7168e1819a8","./art/body.webp":"d4b776f7e051","./art/clear.webp":"d499d21b5b4c","./art/ex/abductor.webp":"f431a5245258","./art/ex/abwheel.webp":"d10ade5dcc74","./art/ex/assistdip.webp":"a48a58ed7699","./art/ex/assistpull.webp":"4091c6128ad9","./art/ex/backext.webp":"31f4ecb61051","./art/ex/bandapart.webp":"309ba1eeea64","./art/ex/bandcurl.webp":"d12124ad46aa","./art/ex/bandlat.webp":"be11b8b2023d","./art/ex/bandpull.webp":"775401f2bdc5","./art/ex/bandrow.webp":"f9a55d26b2f1","./art/ex/bandwalk.webp":"6810ef637a2b","./art/ex/bbcurl.webp":"8366ff711688","./art/ex/bench.webp":"674d7ea14ea0","./art/ex/benchdip.webp":"6f89b4a439e8","./art/ex/bike.webp":"b5bc88282735","./art/ex/bodycalf.webp":"f271a586bb6a","./art/ex/bodylunge.webp":"3016868cfead","./art/ex/bodysquat.webp":"193b0666edd2","./art/ex/bridge.webp":"a74a637166e9","./art/ex/bss.webp":"d63aa71959d2","./art/ex/cablecrunch.webp":"6c1d54e09040","./art/ex/cablecurl.webp":"043e517d6deb","./art/ex/cablefly.webp":"0831c2935620","./art/ex/cablelat.webp":"7842fa3372a7","./art/ex/cableoh.webp":"e160f4aeaeb1","./art/ex/calf.webp":"f928f99e2766","./art/ex/catcow.webp":"2e86e0fadd99","./art/ex/chinup.webp":"ced835a4377b","./art/ex/closegrip.webp":"27c8b96f4d40","./art/ex/crunch.webp":"1b3dadd7deb5","./art/ex/dbbench.webp":"e1440371d88e","./art/ex/dbcurl.webp":"afd3f4b754a0","./art/ex/dbfly.webp":"c2de3fbd00e3","./art/ex/dboh.webp":"2e1bdeb92cd8","./art/ex/dbpress.webp":"9c2993a6a3b7","./art/ex/dbrdl.webp":"30184ba5c03e","./art/ex/dbrow.webp":"b0459f2abe32","./art/ex/deadbug.webp":"5a1305cf9891","./art/ex/deadlift.webp":"aeab3b673f66","./art/ex/decpush.webp":"34266f6377ca","./art/ex/diamond.webp":"831cebb09ad2","./art/ex/dips.webp":"b84883699bfc","./art/ex/erg.webp":"30c2d009bd86","./art/ex/facepull.webp":"e05d1178fd7a","./art/ex/floorpress.webp":"f478278cd715","./art/ex/foam.webp":"7a0bb943dcf2","./art/ex/frontsquat.webp":"83a7d6687e8a","./art/ex/goblet.webp":"d3817630ed51","./art/ex/hack.webp":"60db2190a027","./art/ex/hammer.webp":"08177fa01713","./art/ex/hamstretch.webp":"843cefef7619","./art/ex/hike.webp":"078f8176717a","./art/ex/hip9090.webp":"28e6699be63d","./art/ex/hipthrust.webp":"7cdb9b85acdd","./art/ex/incbench.webp":"ac9d31434f91","./art/ex/inccurl.webp":"e2c2ca3997db","./art/ex/incdb.webp":"87928b8f3a1f","./art/ex/incmachine.webp":"f3344f689787","./art/ex/invrow.webp":"9cb369ecf192","./art/ex/kbswing.webp":"57166225953b","./art/ex/lateral.webp":"ae7631b0cd45","./art/ex/latpull.webp":"9579bb749648","./art/ex/legcurl.webp":"882e5c015b0c","./art/ex/legext.webp":"6b7caf4e5268","./art/ex/legpress.webp":"3f4ab97b19e4","./art/ex/legraise.webp":"6289b7ffe2dd","./art/ex/lunge.webp":"8a21219dc138","./art/ex/lyingraise.webp":"ca0a6984d9c0","./art/ex/mchest.webp":"86973bc4c3db","./art/ex/mlateral.webp":"1e86f4ce9cb7","./art/ex/mrow.webp":"964709a425fc","./art/ex/mshoulder.webp":"63927de95956","./art/ex/mthrust.webp":"28506a61255e","./art/ex/ohp.webp":"cebb04ad1559","./art/ex/pallof.webp":"8c607c71e302","./art/ex/pecdeck.webp":"f40325406992","./art/ex/pike.webp":"084b2ec4670b","./art/ex/pilates.webp":"0b0727e5e45b","./art/ex/plank.webp":"1f44e807da41","./art/ex/pullover.webp":"eec41ac181d5","./art/ex/pullup.webp":"35de45badf66","./art/ex/pushdown.webp":"c57f0166ab5d","./art/ex/pushup.webp":"730c11dbd697","./art/ex/quadstretch.webp":"91fabb84bda0","./art/ex/rdl.webp":"2ca5bfdf74a0","./art/ex/reardb.webp":"4b14aa86c3f4","./art/ex/revpec.webp":"5c5cc82be8a6","./art/ex/rope.webp":"ae7531663e26","./art/ex/row.webp":"f4cd13baf30c","./art/ex/run.webp":"6c89e21888f1","./art/ex/seatedrow.webp":"dcf4c9d76e60","./art/ex/shrug.webp":"b0942194b498","./art/ex/sideplank.webp":"fe52d8acc4da","./art/ex/skull.webp":"191942814cde","./art/ex/slidecurl.webp":"5cfb2b927cf8","./art/ex/smithbench.webp":"e75cc0e62118","./art/ex/smithsquat.webp":"fea59e970e63","./art/ex/sport.webp":"6dd938545ea8","./art/ex/squat.webp":"cdfd6f1f6635","./art/ex/stair.webp":"621fa2c7d485","./art/ex/stepup.webp":"3e0541dd48dd","./art/ex/stretch.webp":"14e4dfa343f8","./art/ex/superman.webp":"0af4d07e5aca","./art/ex/swim.webp":"480620d63235","./art/ex/tbar.webp":"44d865b8ceb2","./art/ex/thoracic.webp":"b866257956fa","./art/ex/vpulldown.webp":"c987b1ec142b","./art/ex/walk.webp":"162b547006b1","./art/ex/wallsit.webp":"b532acbfb623","./art/ex/wallslide.webp":"988d3570afcb","./art/ex/wristcurl.webp":"724f7278b025","./art/ex/yoga.webp":"e4f964f961aa","./art/figure-map.webp":"34879a203a9a","./art/figure.bin":"d54d5af0627a","./art/iron.webp":"03146784662b","./art/plate.webp":"3bbdbb3c51fe","./art/t/bag.webp":"a2ee65eed581","./art/t/bagel.webp":"694f00e7df2a","./art/t/beer.webp":"893e9428acb6","./art/t/bell-cheer.webp":"97c6c8e3d9e7","./art/t/bell-coach.webp":"ee35390ba49c","./art/t/bell-drink.webp":"2cdb9c5ea91a","./art/t/bell-eat.webp":"eb69ebed398e","./art/t/bell-fast.webp":"dcb3098ce219","./art/t/bell-full.webp":"bbdee78e59e3","./art/t/bell-hi.webp":"3b53976a2065","./art/t/bell-hungry.webp":"f84e293764ee","./art/t/bell-lift.webp":"69d096ef7c6e","./art/t/bell-look.webp":"064693fc0f56","./art/t/bell-plan.webp":"8b3197e1c041","./art/t/bell-rest.webp":"77eac9fb0ff5","./art/t/bell-shop.webp":"f76cc96068dc","./art/t/bell-tipsy.webp":"09eb37cc24de","./art/t/bell-tired.webp":"37191b27c76f","./art/t/bell-weigh.webp":"1d32967753dd","./art/t/bibimbap.webp":"01f47532e671","./art/t/bonesoup.webp":"c0cd5ac7a94e","./art/t/bubble.webp":"9f5a7ba165ed","./art/t/bulgogi.webp":"c5c0e7e14d9e","./art/t/burger.webp":"74ce0952886c","./art/t/chickbowl.webp":"dc5157e6780e","./art/t/chicken.webp":"f77fadba3fd9","./art/t/chickplate.webp":"d7d4b1eff41c","./art/t/coffee.webp":"dd53e3e28312","./art/t/coins.webp":"13697860b18a","./art/t/curry.webp":"f89db201531a","./art/t/cutlet.webp":"ae895542891d","./art/t/doen.webp":"c52c200140fc","./art/t/drum.webp":"c7304dc4b4aa","./art/t/dumbbell.webp":"8d8aa5183280","./art/t/eggfruit.webp":"b85073909a9a","./art/t/eggs.webp":"730935c25211","./art/t/eggtoast.webp":"64fc89308f33","./art/t/face-angry.webp":"8c571acfb3ea","./art/t/face-bad.webp":"e5b347683831","./art/t/face-good.webp":"e3adee79a687","./art/t/face-great.webp":"b12b5dcbdc21","./art/t/face-low.webp":"5c5c7b619a92","./art/t/face-soso.webp":"3770c36ed23a","./art/t/friedrice.webp":"4df973bf307d","./art/t/fruit.webp":"506fe70a99cc","./art/t/gimbap.webp":"e364242e958e","./art/t/gomtang.webp":"bf2c85eae61c","./art/t/hotpot.webp":"b51246fb439b","./art/t/jeyuk.webp":"044f3be71c51","./art/t/jjim.webp":"3c8b4c06b34e","./art/t/kimchi.webp":"78f00299b51a","./art/t/lunchbox.webp":"c5dad1b62a05","./art/t/mackerel.webp":"2af345b27f8a","./art/t/makgeolli.webp":"d4352d7ab5e1","./art/t/milk.webp":"ee124b55a442","./art/t/miyeok.webp":"d0f6f1eaa562","./art/t/moon.webp":"bc8f9599d5bf","./art/t/naeng.webp":"6c98538d3b33","./art/t/oats.webp":"8125585462e3","./art/t/omurice.webp":"ce71c6545ae7","./art/t/onigiri.webp":"a0a3a64228aa","./art/t/parcel.webp":"9a09d2be9006","./art/t/pasta.webp":"db56d585f092","./art/t/pbtoast.webp":"5319fa83617b","./art/t/pizza.webp":"680dfbe17d0b","./art/t/porridge.webp":"bd7d1377087c","./art/t/ramyeon.webp":"68496c9f72bf","./art/t/salad.webp":"503aa4c23b7b","./art/t/salmonbowl.webp":"827c2da8286e","./art/t/samgye.webp":"115841aa77ef","./art/t/samgyeop.webp":"2ceaa8b00bf4","./art/t/sandwich.webp":"165a702ca17d","./art/t/scale.webp":"29826273b159","./art/t/shaker.webp":"a5fdb03c1b56","./art/t/shrimppasta.webp":"9b16ec7e30ea","./art/t/soju.webp":"155862b5cb29","./art/t/soup.webp":"68719fd47f0a","./art/t/steak.webp":"f8a67a90fd9b","./art/t/sundubu.webp":"092f1209fa23","./art/t/sushi.webp":"7ad8bef08284","./art/t/suyuk.webp":"196214e93f03","./art/t/tofu.webp":"79bc63833f91","./art/t/tofusalad.webp":"1ef71799ea22","./art/t/tray.webp":"8027129fd797","./art/t/tteokbokki.webp":"71b707b9274a","./art/t/tunamayo.webp":"476424e79b46","./art/t/udon.webp":"681a106727a7","./art/t/water.webp":"d2be6ea0c7a4","./art/t/whisky.webp":"de06c76dbcd5","./art/t/widget.webp":"3762a0f255b2","./art/t/wine.webp":"1ddecf26dc6d","./art/t/wrap.webp":"e097fa1688af","./art/t/yogurt.webp":"602829ff7f7f","./assets/ItemSwipeLayer-Dgcz-tVK.js":"b1af4a945865","./assets/MenuBottomSheet-BT3KT0R0.js":"a405ff2f317a","./assets/index-DuwqcSZW.css":"c758d7fc63c7","./assets/index-bttoab36.js":"a378082fa7ec","./assets/node.browser-CTAXl-S4.js":"4a272170e13c","./assets/node.browser-CuGZvAwe.js":"f70069bc7794","./assets/node.browser-xeDuzJSh.js":"6affcedabc44","./assets/sdk-Cvfla1j6.js":"ca373281392c","./assets/stage-Day2-tA7.js":"1fe648477b4e","./fonts/paperlogy-400.woff2":"0137eda0b5f0","./fonts/paperlogy-500.woff2":"137a8f93b360","./fonts/paperlogy-600.woff2":"7016dbe1818b","./fonts/paperlogy-700.woff2":"0e153d1ce5ed","./fonts/paperlogy-900.woff2":"640ade7cc3c3","./foods.json":"8e2705b0d342","./icons/apple-touch-icon-180.png":"6f9a3f536c50","./icons/favicon-48.png":"9e4e04f44301","./icons/icon-192.png":"dc14ca426467","./icons/icon-512.png":"7b53f5bdd565","./icons/icon-maskable-512.png":"41ea0843f7b9","./manifest.webmanifest":"a4076864dd0f","./index.html":"ec017e78a52d"};
/** 알림이 왔을 때 결과를 계산하는 파일(src/push/worker.ts) */
const BRAIN = "./assets/push-746622a7d779.js";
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
