/* ENG's offline helper: saves the front page, the category pages, Show Me How, and the apps, so one Home Screen icon opens
   everything without a connection. Made by the site build (Manifest 1.28.2): never edit it by hand.
   An app's own sw.js looks after its folder once that app has been opened online; this one covers the rest.
   Online, a page comes from the network, so it's the newest. With no answer after WAIT ms, or no connection, it comes from the saved copy.
   Requests to other sites are never touched. */
const NAME='eng-offline',WAIT=3000,APPS=["mechanics-lab","mechanics-lab-engines","continuum-mechanics","game-physics","formula-tables","graphics-tutorial","strength-of-materials","fluids","from-your-eye-to-a-pixel","light-and-materials","classic-ai","all-the-ls","vibe-coding","many-lenses","siggraph-guide","digital-twins","xr-tutorial","data-visualization","intro-to-robotics"];
/* each file, and a mark made from its contents: only files that changed are fetched again, and each download is checked against its mark */
const FILES={
 "./": "0bb24858eb00",
 "./manifest.webmanifest": "f1e981c71af7",
 "./icon-192.png": "b9cd3b57d70f",
 "./icon-512.png": "c1e05ec7c4ba",
 "./apple-touch-icon.png": "962a096610f0",
 "./ai/": "68ef04c2d90f",
 "./digital-engineering/": "6e42f899b514",
 "./engineering/": "acbea0976f70",
 "./formulas/": "c9cd7bcb7dba",
 "./physics-for-games/": "26a942682640",
 "./graphics/": "4bef39eb5e11",
 "./mechanics/": "1567e2b8f236",
 "./install/": "8d369e522a34",
 "./mechanics-lab/": "3a568f21cffc",
 "./mechanics-lab/manifest.webmanifest": "a3cb01f966cc",
 "./mechanics-lab/icon-192.png": "6470cb960786",
 "./mechanics-lab/icon-512.png": "9b8a546fb171",
 "./mechanics-lab/apple-touch-icon.png": "bbdc01c37841",
 "./mechanics-lab-engines/": "c6ef411e81cc",
 "./mechanics-lab-engines/manifest.webmanifest": "635ceef53d54",
 "./mechanics-lab-engines/icon-192.png": "7662359fc4a6",
 "./mechanics-lab-engines/icon-512.png": "b5c71a54ba9d",
 "./mechanics-lab-engines/apple-touch-icon.png": "c425dfccb6e6",
 "./continuum-mechanics/": "45b8171a7b2d",
 "./continuum-mechanics/manifest.webmanifest": "fe6fb7578da3",
 "./continuum-mechanics/icon-192.png": "37ee8007097e",
 "./continuum-mechanics/icon-512.png": "644f6e325d53",
 "./continuum-mechanics/apple-touch-icon.png": "8381e6b9d782",
 "./game-physics/": "d2262dc2b4b6",
 "./game-physics/manifest.webmanifest": "906a0f7b3ddc",
 "./game-physics/icon-192.png": "5ed0e701796e",
 "./game-physics/icon-512.png": "304a4f5f84e5",
 "./game-physics/apple-touch-icon.png": "6da3fbc44a2b",
 "./formula-tables/": "570c24176d03",
 "./formula-tables/manifest.webmanifest": "35350a745c3c",
 "./formula-tables/icon-192.png": "10110844116f",
 "./formula-tables/icon-512.png": "6e13008dfdc3",
 "./formula-tables/apple-touch-icon.png": "9766b3b9e71c",
 "./graphics-tutorial/": "ccba73859db6",
 "./graphics-tutorial/manifest.webmanifest": "872553334d84",
 "./graphics-tutorial/icon-192.png": "38db0ad82633",
 "./graphics-tutorial/icon-512.png": "33782e0b7c73",
 "./graphics-tutorial/apple-touch-icon.png": "2f87a92ce020",
 "./strength-of-materials/": "00340b0533d2",
 "./strength-of-materials/manifest.webmanifest": "cfee37840783",
 "./strength-of-materials/icon-192.png": "9ac6616dc50b",
 "./strength-of-materials/icon-512.png": "8b0c6aca4505",
 "./strength-of-materials/apple-touch-icon.png": "d9f143903ddb",
 "./fluids/": "368c7b3fd6d7",
 "./fluids/manifest.webmanifest": "1b1d3ba78259",
 "./fluids/icon-192.png": "507bf658ce63",
 "./fluids/icon-512.png": "c3560580cd2b",
 "./fluids/apple-touch-icon.png": "3a18ba11d53d",
 "./from-your-eye-to-a-pixel/": "e3e3d34774ff",
 "./from-your-eye-to-a-pixel/manifest.webmanifest": "d08599b1b928",
 "./from-your-eye-to-a-pixel/icon-192.png": "f5c6c7f90754",
 "./from-your-eye-to-a-pixel/icon-512.png": "32e84e0cf227",
 "./from-your-eye-to-a-pixel/apple-touch-icon.png": "8879d06c7769",
 "./light-and-materials/": "4432821b1dc7",
 "./light-and-materials/manifest.webmanifest": "6122eecbbffc",
 "./light-and-materials/icon-192.png": "a7ade3967819",
 "./light-and-materials/icon-512.png": "3401a86fe059",
 "./light-and-materials/apple-touch-icon.png": "580ab95a0699",
 "./classic-ai/": "c7ea5bc4306b",
 "./classic-ai/manifest.webmanifest": "1a08c4874b07",
 "./classic-ai/icon-192.png": "901f2a2159cd",
 "./classic-ai/icon-512.png": "525eeb199220",
 "./classic-ai/apple-touch-icon.png": "0ed7cf0ae71e",
 "./all-the-ls/": "1cd54e5b6bae",
 "./all-the-ls/manifest.webmanifest": "97220f8e1daa",
 "./all-the-ls/icon-192.png": "e6a0e0ad4753",
 "./all-the-ls/icon-512.png": "e03aeac31f1f",
 "./all-the-ls/apple-touch-icon.png": "34f4741f4f2c",
 "./vibe-coding/": "c1fd100756b3",
 "./vibe-coding/manifest.webmanifest": "e196a2a532da",
 "./vibe-coding/icon-192.png": "a6de18767296",
 "./vibe-coding/icon-512.png": "f77dfbe6238e",
 "./vibe-coding/apple-touch-icon.png": "cf4cac0aebff",
 "./many-lenses/": "22aae00061c5",
 "./many-lenses/manifest.webmanifest": "e83238bb0259",
 "./many-lenses/icon-192.png": "cfa3150839b3",
 "./many-lenses/icon-512.png": "817d996580c2",
 "./many-lenses/apple-touch-icon.png": "7d917e8decb0",
 "./siggraph-guide/": "49566d214f31",
 "./siggraph-guide/manifest.webmanifest": "9cb799768b79",
 "./siggraph-guide/icon-192.png": "bc3bd775d45e",
 "./siggraph-guide/icon-512.png": "e9e22ee46904",
 "./siggraph-guide/apple-touch-icon.png": "9a4e9a4e906a",
 "./digital-twins/": "df917bddeb9e",
 "./digital-twins/manifest.webmanifest": "9518f84590c9",
 "./digital-twins/icon-192.png": "4b8d977b9c2b",
 "./digital-twins/icon-512.png": "aa5962f15358",
 "./digital-twins/apple-touch-icon.png": "d0dd381a0c87",
 "./xr-tutorial/": "6875017711d0",
 "./xr-tutorial/manifest.webmanifest": "0a48d7cdcfad",
 "./xr-tutorial/icon-192.png": "0debb981378e",
 "./xr-tutorial/icon-512.png": "b59e7e99a717",
 "./xr-tutorial/apple-touch-icon.png": "d9bdbd887e10",
 "./data-visualization/": "4401abbb4860",
 "./data-visualization/manifest.webmanifest": "752ddc3e615f",
 "./data-visualization/icon-192.png": "893343429592",
 "./data-visualization/icon-512.png": "316191729e49",
 "./data-visualization/apple-touch-icon.png": "d7db920e317c",
 "./intro-to-robotics/": "2bcbac95e2a5",
 "./intro-to-robotics/manifest.webmanifest": "a84b6d7c6d46",
 "./intro-to-robotics/icon-192.png": "0acaa7a034d3",
 "./intro-to-robotics/icon-512.png": "13bbddfe3b1a",
 "./intro-to-robotics/apple-touch-icon.png": "85694733fc26"
};
const abs=f=>new URL(f,self.registration.scope).href,key=f=>abs(f)+'?v='+FILES[f],BY=new Map(Object.keys(FILES).map(f=>[new URL(abs(f)).pathname,f]));
const page=a=>'./'+a+'/',inApp=f=>APPS.some(a=>f.startsWith(page(a))),CORE=Object.keys(FILES).filter(f=>!inApp(f)||f.endsWith('/icon-192.png'));
const load=async(c,f)=>{
  if(await c.match(key(f)))return;
  const r=await fetch(key(f),{cache:'no-store'});if(!r.ok)throw new Error(f+': '+r.status);
  const b=await r.arrayBuffer(),h=[...new Uint8Array(await crypto.subtle.digest('SHA-256',b))].map(x=>x.toString(16).padStart(2,'0')).join('');
  if(!h.startsWith(FILES[f]))throw new Error(f+' is not the version listed here');
  await c.put(key(f),new Response(b,{headers:{'Content-Type':r.headers.get('Content-Type')||''}}));
};
/* four at a time; what is saved before a dropped connection is kept, so the next try carries on from there */
const save=async(list,tell)=>{
  const c=await caches.open(NAME),left=list.slice();let bad=null;
  await Promise.all([1,2,3,4].map(async()=>{while(left.length){const f=left.shift();try{await load(c,f);if(tell&&f.endsWith('/'))await tell()}catch(e){bad=bad||e}}}));
  if(bad)throw bad;
};
const state=async()=>{const c=await caches.open(NAME),ks=new Set((await c.keys()).map(r=>r.url));
  return{all:Object.keys(FILES).every(f=>ks.has(key(f))),games:APPS.length,saved:APPS.filter(a=>ks.has(key(page(a)))).length}};
/* older copies go only once every new one is here */
const tidy=async()=>{const c=await caches.open(NAME),keep=new Set(Object.keys(FILES).map(key));for(const r of await c.keys())if(!keep.has(r.url))await c.delete(r)};
self.addEventListener('install',e=>{e.waitUntil(save(CORE).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(self.clients.claim())});
/* the front page asks for everything to be saved, and hears how far it is */
let busy=null,ears=[];
const tell=async more=>{const s=await state();s.more=more;ears.forEach(p=>p.postMessage(s))};
self.addEventListener('message',e=>{
  if(!e.data||e.data.ask!=='offline'||!e.ports[0])return;
  ears.push(e.ports[0]);
  busy=busy||save(Object.keys(FILES),()=>tell(true)).then(tidy).catch(()=>{}).then(()=>tell(false)).then(()=>{busy=null;ears=[]},()=>{busy=null;ears=[]});
  e.waitUntil(busy);
});
const AWAY='<!DOCTYPE html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Needs a Connection</title><style>:root{color-scheme:light dark}body{font:18px/1.5 system-ui,sans-serif;max-width:32em;margin:12vh auto;padding:0 20px}a{display:inline-block;padding:12px 0}</style><h1>Needs a Connection</h1><p>This page isn’t saved on your device. Connect to the internet, then try again.</p><a href="'+self.registration.scope+'">‹ Back to ENG</a></html>';
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url),path=u.pathname.replace(/\/index\.html$/,'/'),nav=e.request.mode==='navigate';
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  if(nav&&!BY.has(path)&&BY.has(path+'/')){e.respondWith(Response.redirect(path+'/'+u.search));return}
  if(!BY.has(path)){if(nav)e.respondWith(fetch(e.request).catch(()=>new Response(AWAY,{status:503,headers:{'Content-Type':'text/html; charset=utf-8'}})));return}
  /* this version's copy, or the one before it until the new one is saved */
  const saved=()=>caches.open(NAME).then(c=>c.match(key(BY.get(path))).then(r=>r||c.match(u.origin+path,{ignoreSearch:true})));
  if(!nav||!navigator.onLine){e.respondWith(saved().then(r=>r||fetch(e.request)));return}
  e.respondWith(new Promise(done=>{
    let sent=false;const send=r=>{if(!sent&&r){sent=true;clearTimeout(t);done(r)}};
    const t=setTimeout(()=>saved().then(send,()=>{}),WAIT);
    fetch(e.request).then(r=>r.status<500?send(r):saved().then(s=>send(s||r)),()=>saved().then(s=>send(s||Response.error()),()=>send(Response.error())));
  }));
});
