// The public show copy (tools/demo/build.mjs): the shop program in a browser, with an invented shop inside. Loaded before everything
// else. Every site of this account shares one address (leon-gold.github.io), so its store has names of its own: a device that
// holds the real shop's data never meets it here. Nothing is sent anywhere; what a visitor enters stays in their own browser.
(() => {
  const own = k => typeof k === "string" && k.startsWith("vellor.") ? "velor2demo:" + k : k, S = Storage.prototype;
  for (const f of ["getItem", "setItem", "removeItem"]) { const o = S[f]; S[f] = function (k, ...a) { return o.call(this, own(k), ...a); }; }
  const F = IDBFactory.prototype; for (const f of ["open", "deleteDatabase"]) { const o = F[f]; F[f] = function (n, ...a) { return o.call(this, "velor2demo-" + n, ...a); }; }

  // «بازار»: the market prices that the shop's site publishes for everyone, on the same address
  const f0 = window.fetch; if (/github\.io$/.test(location.hostname)) window.fetch = (u, ...a) => f0(typeof u === "string" && /^p\/mh?\.json/.test(u) ? "../velor/" + u : u, ...a);

  // the program's own commands, played in memory: the folder is a pretended one, «ذخیره» really downloads a file
  window.vellorDesktop = "2.0.0"; let own0 = null, ownAt = null, dir = null; const list = [];
  const info = () => ({ list: list.slice(), dir, there: !!dir, last: null, own: own0 ? ownAt : null });
  window.__TAURI__ = { core: { invoke: async (c, body, o) => { const h = (o && o.headers) || {};
    if (c === "bk_info") return info();
    if (c === "bk_pick") { dir = "E:\\پشتیبان ولور"; return info(); }
    if (c === "bk_write") { own0 = body; ownAt = Date.now(); const out = h.to === "own" || !dir ? null : true; if (out && !list.includes(h.name)) list.unshift(h.name); return { own: true, out }; }
    if (c === "bk_own") return own0 ? own0.slice().buffer : new ArrayBuffer(0);
    if (c === "bk_save_as") { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([body], { type: "application/json" })); a.download = h.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); return true; }
    return null; } } };

  const q = s => document.querySelector(s), wait = ms => new Promise(r => setTimeout(r, ms)), until = async f => { for (let i = 0; i < 200 && !f(); i++) await wait(50); return f(); };
  const put = (s, v) => { const e = q(s); e.value = v; e.dispatchEvent(new Event("input", { bubbles: true })); };
  addEventListener("DOMContentLoaded", async () => {
    // on the sign-in page: what this is, and the name and password already written
    const hint = () => { const f = q("#lg"); if (!f || f.dataset.demo) return; f.dataset.demo = 1; f.elements.u.value = "مدیر"; f.elements.p.value = "1379";
      f.insertAdjacentHTML("beforeend", `<p class="note">نسخه‌ی نمایشی با اطلاعات ساختگی است. نام «مدیر» و رمز ۱۳۷۹ از قبل نوشته شده؛ فقط «ورود» را بزنید.</p>`); };
    new MutationObserver(hint).observe(q("#main"), { childList: true }); hint();
    // the first visit: the invented shop is laid out while the opening screen plays; the screen waits for it
    const sp = q("#splash"), hold = sp && sp.animate([{ opacity: 1 }, { opacity: 1 }], { duration: 5500 });
    try { if (await until(() => q("[data-act=localonly], #lg, .side")) && q("[data-act=localonly]")) {
      q("[data-act=localonly]").click(); await until(() => q("#ow")); put("#ow [name=n]", "مدیر"); put("#ow [name=p]", "1379"); q("#ow").requestSubmit(); await until(() => q(".side"));
      await (async () => { // an invented shop: no name, number or sum here belongs to anyone
const Q=a=>Math.round(a*8/3/1e6)*1e6; // about today's price of gold
const D=__vellor.DB,J=await import('./jalali.js'),t=J.today();
D.save('settings',{id:'shop',name:'گالری ولور',tax:9,wage:18,profit:7,terms:'',thanks:'از خرید شما سپاسگزاریم'});
for(let i=0;i<30;i++)D.save('prices',{id:'p'+(t-i),day:t-i,gram:Math.round((93500000+Math.sin(i/3)*2600000-i*160000)*8/3/10000)*10000});
D.save('settings',{id:'accounts',list:[{id:'cash',k:'cash',name:'صندوق نقدی مغازه',open:Q(850000000)},{id:'pos',k:'pos',name:'کارتخوان',open:0},{id:'b1',k:'bank',name:'بانک ملت',open:Q(4200000000)},{id:'b2',k:'bank',name:'بانک سامان',open:Q(1900000000)}]});
const N=['مریم احمدی','رضا کریمی','سارا نوری','گالری نگین','کارگاه زرین','علی محمدی','الهام رستمی','نازنین صادقی','بنکداری پارس','حسین یوسفی'],K=['retail','retail','retail','colleague','supplier','retail','retail','retail','colleague','retail'];
N.forEach((n,i)=>D.save('parties',{id:'P'+i,name:n,kind:K[i],vip:i%4===0,phone:'0900000'+String(1000+i)}));
const G=[['انگشتر سولیتر','ring',3.42,4],['گردنبند ونیزی','necklace',8.75,3],['دستبند کارتیر','bracelet',12.3,2],['گوشواره حلقه‌ای','earring',2.15,6],['پلاک ون‌یکاد','pendant',1.9,9],['زنجیر آجری','chain',6.4,5],['النگو تک‌پوش','bangle',10.2,7],['نیم‌ست پروانه','halfset',15.6,1]];
G.forEach((g,i)=>D.save('products',{id:'G'+i,code:String(101+i),name:g[0],cat:g[1],karat:18,wage:18+i%3*2,costWage:9,minQty:i===7?2:1,variants:[{id:'V'+i,size:i<1?'54':'',weight:g[2],open:g[3]}]}));
let no={};const inv=(d,p,items,pays,x={})=>{const m=J.d2j(d)[1];no[m]=(no[m]||m*1000)+1;D.save('invoices',{id:'I'+no[m],no:String(no[m]),c:Date.now()-(t-d)*864e5,partyId:p,day:d,price:D.all('prices').find(q=>q.day===d)?.gram||249000000,tax:9,seller:'مدیر',kind:'r',doc:'pd',items,buys:[],melt:[],trade:[],misc:[],fx:[],pays,...x});};
const it=(i,w)=>({dir:'out',mode:'r',qty:1,weight:w||G[i][2],karat:18,wage:18,profit:7,costWage:9,desc:G[i][0],cat:G[i][1],productId:'G'+i,variantId:'V'+i});
const cash=(a,m='card')=>({dir:'in',method:m,amount:Q(a),acct:m==='cash'?'cash':'b1',dep:'b1'});
[[0,'P0',[it(0),it(4)],[cash(500000000)]],[0,'P5',[it(3)],[cash(270000000,'pos')]],[1,'P1',[it(1)],[cash(900000000)]],[2,'P2',[it(5)],[cash(780000000,'cash')]],[3,'P6',[it(2)],[cash(1200000000)]],[4,'P7',[it(4)],[cash(240000000)]],[5,'P0',[it(3),it(0)],[cash(700000000)]],[7,'P9',[it(6)],[cash(1100000000)]],[8,'P1',[it(4)],[cash(200000000)]],[10,'P2',[it(0)],[cash(420000000)]],[11,'P5',[it(5)],[cash(800000000)]]].forEach(a=>inv(t-a[0],a[1],a[2],a[3]));
inv(t,'P6',[],[{dir:'out',method:'cash',amount:Q(310000000)}],{buys:[{weight:3.6,karat:18,desc:'دستبند شکسته',mode:'r'}]});
inv(t-1,'P3',[{...it(1),mode:'g',wage:7},{...it(6),mode:'g',wage:6}],[],{kind:'g'});
inv(t-6,'P4',[{dir:'in',mode:'g',qty:4,weight:41,karat:18,wage:9,desc:'النگو تک‌پوش',productId:'G6',variantId:'V6'}],[],{kind:'g',doc:'rc'});
D.save('expenses',{id:'E1',day:t,amount:18500000,cat:'pack',acct:'cash',note:''});D.save('expenses',{id:'E2',day:t-3,amount:350000000,cat:'rent',acct:'b1'});
await new Promise(r=>setTimeout(r,250));
 })(); sessionStorage.removeItem("vellor.user"); location.hash = "#/"; window.__vellor.render(); } }
    finally { if (hold) hold.finish(); }
  });
})();
