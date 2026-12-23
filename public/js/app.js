{
const $=s=>document.querySelector(s),by=id=>P.find(p=>p.id===id),dept=id=>DEPTS.find(d=>d.id===id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ic=n=>`<svg class="i" aria-hidden="true"><use href="#i-${n}"/></svg>`,$$=n=>'$'+(Number.isInteger(n)?n:n.toFixed(2));
const HOT=/*HOT*/{"hero": {"armchair": [68.8, 61.8], "lamp": [80.6, 69.2], "teddy": [59.0, 72.9], "vases": [79.6, 73.0], "headphones": [53.7, 31.2], "camera": [88.4, 29.7], "sneaker": [47.8, 58.8], "serum": [95.1, 57.2], "tote": [71.7, 25.7], "watch": [81.1, 42.4], "sunglasses": [64.5, 41.6]}, "hero_m": {"armchair": [49.5, 59.4], "lamp": [69.1, 66.1], "teddy": [31.6, 69.5], "vases": [64.5, 69.5], "headphones": [23.8, 32.0], "camera": [79.8, 30.7], "sneaker": [12.9, 56.8], "serum": [89.5, 55.4], "tote": [54.3, 27.0], "watch": [65.5, 42.2], "sunglasses": [38.3, 41.4]}};
// ---- state, kept on this device only
const KEY='psar-1',S={bag:[],saved:['lamp'],viewed:[],ints:['home','electronics'],fw:'f',fm:'unwind',fx:80,skip:0,credit:0,pts:640,rev:{},em:''};
try{const o=JSON.parse(localStorage.getItem(KEY)||'{}');for(const k in S)if(k in o&&typeof o[k]===typeof S[k])S[k]=o[k];S.bag=S.bag.filter(l=>by(l.id));S.saved=S.saved.filter(by);S.viewed=S.viewed.filter(by)}catch{}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
// ---- offers rotate by local date
const day=()=>{const d=new Date();return Math.round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)};
let today=day();const flash=()=>FLASH[today%FLASH.length],price=p=>flash().includes(p.id)?Math.round(p.base*70)/100:p.base;
const pr=p=>`<span class="pr">${$$(price(p))}${price(p)<p.base?`<s>${$$(p.base)}</s>`:''}</span>`;
const rt=p=>`<span class="rt"><b>★</b> ${p.rating}<span> (${p.count.toLocaleString('en-US')})</span></span>`;
const img=(p,sz=320)=>`<img src="images/${p.id}.webp" alt="" width="${sz}" height="${sz}" loading="lazy">`;
const card=(p,why)=>`<article class="card"><button class="im" data-p="${p.id}" aria-label="View ${p.name}">${img(p)}</button>${flash().includes(p.id)?'<span class="tag">30% off today</span>':''}<button class="hb" data-save="${p.id}" aria-pressed="${S.saved.includes(p.id)}" aria-label="Save ${p.name}">${ic('h')}</button><button class="nm" data-p="${p.id}">${p.name}</button>${why?`<p class="why">${why}</p>`:rt(p)}<div class="meta">${pr(p)}<button class="add" data-add="${p.id}" aria-label="Add ${p.name} to bag">Add</button></div></article>`;
const mini=(p,b='')=>`<button class="mi" data-p="${p.id}">${img(p,44)}<span>${p.name}</span>${b}</button>`;

// ---- fixed parts
$('#nav').innerHTML=`<button data-act="mega" aria-expanded="false" id="mb">${ic('m')}All departments</button>`+DEPTS.map(d=>`<a href="#shop-${d.id}">${d.name}</a>`).join('')+'<a class="off" href="#shop-offers">Today’s offers</a>';
$('#rail').innerHTML=DEPTS.map(d=>`<li><a href="#shop-${d.id}"><img src="images/${d.img}.webp" alt="" width="92" height="92">${d.name}</a></li>`).join('');
$('#fd').innerHTML=DEPTS.map(d=>`<a href="#shop-${d.id}">${d.name}</a>`).join('');$('#fc').innerHTML=COLS.map(c=>`<a href="#set-${c.id}">${c.name}</a>`).join('');
$('#mega').innerHTML='<div class="w">'+DEPTS.map(d=>`<div><h3><a class="lk" href="#shop-${d.id}">${d.name}</a></h3>${P.filter(p=>p.dept===d.id).map(p=>mini(p)).join('')}</div>`).join('')+'</div>';
$('#tabs').innerHTML=[['home','o','Home','data-hash="home"'],['m','m','Browse','data-act="mega"'],['s','s','Search','data-act="search"'],['saved','h','Saved','data-hash="saved"'],['b','b','Bag','data-act="bag"']].map(t=>`<button ${t[3]} data-t="${t[0]}">${ic(t[1])}${t[2]}</button>`).join('');
for(const[k,el]of[['hero','#hsd'],['hero_m','#hsm']])$(el).innerHTML=Object.entries(HOT[k]||{}).map(([id,[x,y]])=>`<button class="hs ${x>78?'e':x<22?'s':''}" style="left:${x}%;top:${y}%" data-p="${id}" aria-label="${by(id).name}, ${$$(price(by(id)))}"><i></i><span>${by(id).name}<br>${$$(price(by(id)))}</span></button>`).join('');
$('#cols').innerHTML=COLS.map(c=>`<a class="col" href="#set-${c.id}"><img src="images/${c.id}.webp" alt="" loading="lazy"><div><h3>${c.name}</h3><p>${c.line}</p></div><span>4 pieces, from ${$$(Math.min(...c.items.map(i=>price(by(i)))))}</span></a>`).join('');
$('#bdept').innerHTML='<option value="">All</option>'+DEPTS.map(d=>`<option value="${d.id}">${d.name}</option>`).join('');
$('#rv').innerHTML=REVIEWS.map(([id,n,s,t])=>`<article><button data-p="${id}" aria-label="View ${by(id).name}">${img(by(id),84)}</button><div><div class="stars" role="img" aria-label="${s} out of 5 stars">${'★'.repeat(s)}${'☆'.repeat(5-s)}</div><p>${t}</p><span class="sm">${n} on ${by(id).name}</span></div></article>`).join('');

// ---- finder
const WHO=[['m','Me'],['p','My partner'],['f','A friend'],['k','A child'],['h','A host']],MOOD=[['unwind','Unwinding'],['move','Moving more'],['make','Making things'],['dress','Dressing up'],['sort','Getting organised']];
function finder(){
 const chips=(a,k)=>a.map(([v,t])=>`<button class="chip" data-f="${k}" data-v="${v}" aria-pressed="${S[k]===v}">${t}</button>`).join('');
 $('#f-who').innerHTML=chips(WHO,'fw');$('#f-mood').innerHTML=chips(MOOD,'fm');$('#f-max').value=S.fx;$('#f-out').textContent=$$(S.fx);
 const all=P.filter(p=>p.who.includes(S.fw)&&price(p)<=S.fx&&p.mood.includes(S.fm)).sort((a,b)=>(b.mood[0]===S.fm)-(a.mood[0]===S.fm)||b.rating-a.rating);
 const n=all.length,o=n>3?S.skip%n:0,three=n>3?[0,1,2].map(i=>all[(o+i)%n]):all;
 $('#picks').innerHTML=three.length?three.map(p=>card(p,p.desc)).join(''):`<div class="none"><h3>Nothing fits yet</h3><p>Raise the budget or choose a different aim and the picks will come back.</p></div>`;
 $('#fnote').innerHTML=n>3?`<button class="lk" data-act="swap">Show me a different three</button><span class="sm">${n} matches in total</span>`:n?`<span class="sm">${n===1?'That’s the only match':`Those are all ${n} matches`} up to ${$$(S.fx)}. Raise the budget to see more.</span>`:'';
}
// ---- campaigns
const now=new Date(),md=(now.getMonth()+1)*100+now.getDate(),live=c=>{const a=c.from[0]*100+c.from[1],b=c.to[0]*100+c.to[1];return a<=b?md>=a&&md<=b:md>=a||md<=b};
let camp=(CAMPS.find(live)||CAMPS[1]).id;
function season(){const c=CAMPS.find(c=>c.id===camp);$('#ctabs').innerHTML=CAMPS.map(x=>`<button class="chip" role="tab" data-camp="${x.id}" aria-selected="${x.id===camp}">${x.tab}</button>`).join('');
 $('#camp').innerHTML=`<article class="camp" style="color:${c.ink};--cb:${{giving:'#f9716d',newyear:'#97bdfb',sun:'#f2bc48'}[c.id]}"><img src="images/${c.id}.webp" alt=""><div><h2>${c.head}</h2><p>${c.line}<br>${live(c)?'On now, ':''}${c.when}</p><button class="btn" data-hash="season-${c.id}">${c.cta}</button></div></article>`}
// ---- recommendations
function recs(){
 $('#ints').innerHTML=DEPTS.map(d=>`<button class="chip" data-int="${d.id}" aria-pressed="${S.ints.includes(d.id)}">${d.name}</button>`).join('');
 const inb=S.bag.map(l=>l.id);
 const L=P.filter(p=>!inb.includes(p.id)).map(p=>{let s=p.rating-4,w='Rated '+p.rating+' by shoppers';
  if(S.ints.includes(p.dept)){s+=3;w='Because you follow '+dept(p.dept).name}
  const sv=S.saved.map(by).find(q=>q.id!==p.id&&(q.dept===p.dept||q.mood[0]===p.mood[0]));if(sv){s+=1.5;w='Goes with your saved '+sv.name}
  const v=S.viewed.slice(0,4).map(by).find(q=>q.id!==p.id&&q.dept===p.dept);if(v){s+=2;w='Because you viewed '+v.name}
  if(S.viewed.includes(p.id))s-=2.5;return{p,s,w}}).sort((a,b)=>b.s-a.s).slice(0,10);
 $('#recs').innerHTML=L.map(x=>card(x.p,x.w)).join('')}
function best(){const d=$('#bdept').value;$('#best').innerHTML=P.filter(p=>!d||p.dept===d).sort((a,b)=>b.count-a.count).slice(0,5).map((p,i)=>`<li><span class="no">${i+1}</span><button data-p="${p.id}" aria-label="View ${p.name}">${img(p,72)}</button><div><button class="nm" data-p="${p.id}">${p.name}</button><div class="meta">${pr(p)}${rt(p)}</div></div><button class="add" data-add="${p.id}" aria-label="Add ${p.name} to bag">Add</button></li>`).join('')}
function deals(){$('#flash').innerHTML=flash().map(by).map(p=>`<div class="fl"><button data-p="${p.id}" aria-label="View ${p.name}">${img(p,96)}</button><div><button class="nm" data-p="${p.id}">${p.name}</button><div>${pr(p)}</div><button class="btn" data-add="${p.id}">Add to bag</button></div></div>`).join('')}
function tick(){if(day()!==today){today=day();draw()}const n=new Date(),e=new Date(n.getFullYear(),n.getMonth(),n.getDate()+1),s=Math.max(0,Math.floor((e-n)/1000));
 $('#clock').innerHTML=[[s/3600,'hours'],[s/60%60,'minutes'],[s%60,'seconds']].map(([v,t])=>`<div><b>${String(Math.floor(v)).padStart(2,'0')}</b>${t}</div>`).join('')}
// ---- rewards
function rewards(){$('#hp').textContent=S.pts.toLocaleString('en-US')+' pts';$('#ptn').textContent=S.pts.toLocaleString('en-US');const ev=S.pts+S.credit*500;$('#tbar').style.width=Math.min(100,ev/15)+'%';$('#tnext').textContent=ev<1500?`${1500-ev} points to Nova`:'Nova reached';
 $('#perks').innerHTML=`<div><h3>$5 off your bag</h3><p>500 points</p>${S.credit?'<button class="btn q" data-act="unredeem">Undo</button>':S.pts>=500?'<button class="btn" data-act="redeem">Redeem</button>':'<span class="sm" style="color:#cbc7ff">'+(500-S.pts)+' to go</span>'}</div>`.replace(/<div><h3>(.*?)<\/h3><p>(.*?)<\/p>/,'<div><span><h3>$1</h3><p>$2</p></span>')+
 [['A birthday treat','Glow members choose one of three gifts in their birthday month','Glow'],['Early access','See each season a day before it opens','Glow'],['Free express delivery','On every order, with no minimum','Nova']].map(([h,p,t])=>`<div><span><h3>${h}</h3><p>${p}</p></span><b style="color:${t==='Glow'?'#ffb0ae':'#a9b4ff'}">${t==='Glow'?'Yours now':'At Nova'}</b></div>`).join('')}
// ---- listing
let F={max:420,sort:'top',off:false},query='',shown='';
function listing(h){
 let t,l,L=P,extra='';const[k,...r]=h.split('-'),id=r.join('-');
 if(k==='set'){const c=COLS.find(c=>c.id===id);if(!c)return false;L=c.items.map(by);t=c.name;l=c.line;extra=`<div class="setb"><b>All four together: ${$$(+L.reduce((s,p)=>s+price(p),0).toFixed(2))}</b><button class="btn" data-set="${id}">Add the set</button></div>`}
 else if(k==='season'){const c=CAMPS.find(c=>c.id===id);if(!c)return false;L=c.items.map(by);t=c.head;l=c.line}
 else if(k==='saved'){L=S.saved.map(by);t='Saved for later';l=L.length?'Kept on this device until you remove them.':''}
 else if(k==='search'){const q=query.toLowerCase();L=match(q);t=query?`Results for “${esc(query)}”`:'Search';l=`${L.length} ${L.length===1?'product':'products'}`}
 else if(id==='offers'){L=flash().map(by);t='Today’s flash offers';l='30% off until midnight. Tomorrow brings a different three.'}
 else if(id==='all'){t='Everything';l='The full range, one page.'}
 else if(dept(id)){L=P.filter(p=>p.dept===id);t=dept(id).name;l=dept(id).line}else return false;
 const total=L.length;let G=L.filter(p=>price(p)<=F.max&&(!F.off||price(p)<p.base));
 const srt={low:(a,b)=>price(a)-price(b),high:(a,b)=>price(b)-price(a),rate:(a,b)=>b.rating-a.rating,pop:(a,b)=>b.count-a.count}[F.sort];if(srt)G=[...G].sort(srt);
 const list=G.length?`<div class="gr">${G.map(p=>card(p)).join('')}</div>`:k==='saved'&&!total?`<div class="none"><h3>Nothing saved yet</h3><p>Tap the heart on any product and it will wait for you here.</p><button class="btn" data-hash="shop-all">See everything</button></div>`:!total?`<div class="none"><h3>No matches</h3><p>Try a simpler word, such as “bag” or “light”, or let the finder choose three.</p><button class="btn" data-go="finder">Narrow it to three</button></div>`:`<div class="none"><h3>The filters hide all ${total}</h3><p>Raise the price or clear the filters to bring them back.</p><button class="btn" data-act="clear">Clear filters</button></div>`;
 if(shown===h&&$('#res')){$('#res').innerHTML=list;$('#cnt').textContent=G.length+' shown';$('#lmx').textContent=$$(F.max);return true}
 shown=h;
 $('#shopin').innerHTML=`<a class="lk" href="#home">Back to home</a><div class="top"><div><h2>${t}</h2><p>${l}</p></div></div>${k==='shop'?`<div class="row">${[['all','All'],...DEPTS.map(d=>[d.id,d.name])].map(([i,n])=>`<button class="chip" data-hash="shop-${i}" aria-pressed="${i===id}">${n}</button>`).join('')}</div>`:''}${total>3?`<div class="flt"><label>Up to <output id="lmx">${$$(F.max)}</output><input id="l-max" type="range" min="20" max="420" step="10" value="${F.max}"></label><label>Sort <select id="l-sort" class="sel">${[['top','Featured'],['pop','Most bought'],['rate','Top rated'],['low','Price, low first'],['high','Price, high first']].map(([v,n])=>`<option value="${v}"${F.sort===v?' selected':''}>${n}</option>`).join('')}</select></label><label><input id="l-off" type="checkbox"${F.off?' checked':''}>On offer</label><span class="sm" id="cnt">${G.length} shown</span></div>`:'<span id="cnt" hidden></span><span id="lmx" hidden></span>'}${extra}<div id="res">${list}</div>`;return true}
const SYN={bag:'tote backpack',shoe:'sneaker',shoes:'sneaker',light:'lamp',chair:'armchair',gift:'teddy candle camera beanie',jumper:'knit',sweater:'knit',guitar:'ukulele',skin:'serum cream',makeup:'lipstick palette',toy:'teddy',weights:'dumbbells',music:'speaker headphones earbuds ukulele',cup:'mug',glasses:'sunglasses'};
function match(q){q=q.trim().toLowerCase();if(!q)return P;const w=q.split(/\s+/);return P.filter(p=>{const h=(p.name+' '+p.id+' '+p.desc+' '+dept(p.dept).name).toLowerCase();return w.every(x=>h.includes(x)||(x.length>3&&h.includes(x.replace(/s$/,'')))||(SYN[x]||'').split(' ').includes(p.id))})}
function sug(){const q=$('#q').value.trim(),L=q?match(q).slice(0,5):[...P].sort((a,b)=>b.count-a.count).slice(0,4),C=q?COLS.filter(c=>c.name.toLowerCase().includes(q.toLowerCase())||c.items.some(i=>L.some(p=>p.id===i))).slice(0,2):[];
 $('#sug').innerHTML=(q?'':'<p class="sm">Most bought</p>')+(L.length?L.map(p=>mini(p,`<b>${$$(price(p))}</b>`)).join(''):'<p style="padding:8px 0">No products match. Try “bag” or “light”.</p>')+(C.length?'<p class="sm" style="margin-top:8px">In collections</p>'+C.map(c=>`<a class="lk" style="margin-right:18px" href="#set-${c.id}">${c.name}</a>`).join(''):'');$('#sug').hidden=false}
// ---- product
let cur=null,size='',stars=0;
function product(id){const p=by(id);cur=p;size=p.sizes[0]||'';stars=0;S.viewed=[id,...S.viewed.filter(x=>x!==id)].slice(0,12);save();drawPd();if(!$('#pd').open)$('#pd').showModal();$('#pd').scrollTop=0;recs()}
function drawPd(){const p=cur,with3=[...new Set([...COLS.filter(c=>c.items.includes(p.id)).flatMap(c=>c.items),...P.filter(q=>q.dept===p.dept).map(q=>q.id)])].filter(i=>i!==p.id).slice(0,3).map(by),R=[...(S.rev[p.id]||[]).map(r=>['You',r[0],r[1]]),...REVIEWS.filter(r=>r[0]===p.id).map(r=>[r[1]+', sample',r[2],r[3]])];
 $('#pd').innerHTML=`<button class="xb" data-act="x" aria-label="Close">${ic('x')}</button><div class="pg"><img src="images/${p.id}.webp" alt="${p.name}"><div class="pi"><h2>${p.name}</h2><div class="meta" style="margin:0">${pr(p)}${rt(p)}</div><p>${p.desc}</p>${p.sizes.length?`<div class="row" role="group" aria-label="Size">${p.sizes.map(s=>`<button class="chip" data-size="${s}" aria-pressed="${s===size}">${s}</button>`).join('')}</div>`:''}<div class="buy"><button class="btn" data-add="${p.id}" data-full="1">Add to bag</button><button class="btn q" data-save="${p.id}" aria-pressed="${S.saved.includes(p.id)}">${S.saved.includes(p.id)?'Saved':'Save'}</button></div><p class="sm">${price(p)>=50?'Free delivery':'Free delivery over $50'}. Earns ${Math.floor(price(p))} points. Return it within 30 days.</p><blockquote><h3>Why it’s made this way</h3>${p.story}</blockquote><ul>${p.specs.map(s=>`<li>${s}</li>`).join('')}</ul></div></div>
 <div class="pb"><div><h3 style="margin-bottom:8px">Goes well with</h3>${with3.map(q=>mini(q,`<b style="margin-left:auto">${$$(price(q))}</b>`)).join('')}</div><div><h3 style="margin-bottom:8px">Reviews</h3>${R.length?`<ul>${R.map(r=>`<li><span class="stars" role="img" aria-label="${+r[1]} out of 5 stars">${'★'.repeat(+r[1])}</span> <span class="sm">${esc(r[0])}</span><br>${esc(r[2])}</li>`).join('')}</ul>`:'<p class="sm">No written reviews yet. Yours would be the first.</p>'}<form id="rf"><div class="sr" role="group" aria-label="Your rating">${[1,2,3,4,5].map(n=>`<button type="button" data-star="${n}" class="${n<=stars?'on':''}" aria-label="${n} stars">★</button>`).join('')}</div><textarea id="rt" maxlength="400" aria-label="Your review" placeholder="How has it held up?"></textarea><button class="btn q">Post review</button><p class="sm" id="rm">Saved on this device only.</p></form></div></div>`}
// ---- bag
const count=()=>S.bag.reduce((s,l)=>s+l.n,0);
function add(id,sz=''){const p=by(id);sz=sz||p.sizes[0]||'';const l=S.bag.find(l=>l.id===id&&l.s===sz);l?l.n++:S.bag.push({id,s:sz,n:1})}
function badges(){for(const e of document.querySelectorAll('[data-n]')){const n=e.dataset.n==='bag'?count():S.saved.length;e.textContent=n;e.hidden=!n}}
function bag(){const sub=S.bag.reduce((s,l)=>s+l.n*price(by(l.id)),0),off=S.credit&&S.bag.length?Math.min(5,sub):0,del=sub>=50||!sub?0:4.99,left=50-sub;
 $('#bd').innerHTML=`<header><h2>Your bag</h2><button class="xb" data-act="x" aria-label="Close">${ic('x')}</button></header><div class="li">${S.bag.length?S.bag.map((l,i)=>{const p=by(l.id);return`<div class="ln"><button data-p="${p.id}" aria-label="View ${p.name}">${img(p,84)}</button><div><h3>${p.name}</h3>${l.s?`<span class="sm">Size ${esc(l.s)}</span>`:''}<div class="qt"><button data-q="${i}" data-d="-1" aria-label="One fewer">−</button><span>${+l.n}</span><button data-q="${i}" data-d="1" aria-label="One more">+</button></div></div><b>${$$(+(l.n*price(p)).toFixed(2))}</b></div>`}).join(''):`<div class="none"><h3>Your bag is empty</h3><p>Not sure where to start? Answer two questions and get three picks.</p><button class="btn" data-go="finder">Narrow it to three</button></div>`}</div>
 ${S.bag.length?`<div class="tot"><span class="sm">${left>0?`${$$(+left.toFixed(2))} away from free delivery`:'You have free delivery'}</span><div class="shp"><i style="width:${Math.min(100,sub*2)}%"></i></div><div class="r"><span>Subtotal</span><span>$${sub.toFixed(2)}</span></div>${off?`<div class="r"><span>Rewards</span><span>−$${off.toFixed(2)}</span></div>`:S.pts>=500?'<div class="r"><span>500 points = $5 off</span><button class="lk" style="min-height:32px" data-act="redeem">Redeem</button></div>':''}<div class="r"><span>Delivery</span><span>${del?'$'+del:'Free'}</span></div><div class="r" style="font:800 22px var(--disp)"><span>Total</span><span>$${(sub-off+del).toFixed(2)}</span></div><button class="btn" data-act="pay">Check out</button><span class="sm" id="paym">Earns ${Math.floor(sub-off)} points</span></div>`:''}`}
// ---- shared
let tt;function toast(m,label,fn){const t=$('#toast'),host=$('dialog[open]')||document.body;host.append(t);t.innerHTML=`<span>${m}</span>`;if(label){const b=document.createElement('button');b.textContent=label;b.onclick=()=>{t.hidden=true;fn()};t.append(b)}t.hidden=false;clearTimeout(tt);tt=setTimeout(()=>t.hidden=true,4500)}
const closeAll=()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close()),mega=o=>{$('#mega').hidden=!o;$('#mb').setAttribute('aria-expanded',o)};
function openBag(){closeAll();mega(false);bag();$('#bd').showModal()}
function draw(){finder();season();recs();best();deals();rewards();badges();if(!$('#shop').hidden){shown='';listing(location.hash.slice(1))}}
const cat=()=>{const h=location.hash.slice(1);for(const e of document.querySelectorAll('.card .hb'))e.setAttribute('aria-pressed',S.saved.includes(e.dataset.save));if(h==='saved'){shown='';listing(h)}};
function route(){const h=location.hash.slice(1)||'home';mega(false);$('#sug').hidden=true;if(h!==shown)F={max:420,sort:'top',off:false};shown='';const ok=h!=='home'&&listing(h);$('#shop').hidden=!ok;$('#home').hidden=ok;
 for(const a of document.querySelectorAll('#nav a'))a.hash==='#'+h?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current');for(const b of document.querySelectorAll('#tabs button'))b.dataset.t===h||(b.dataset.t==='home'&&!ok)?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current');scrollTo(0,0)}
const go=h=>{closeAll();mega(false);if(location.hash==='#'+h)route();else location.hash=h};
const HELP={delivery:['Delivery','Orders over $50 are delivered free. Smaller orders cost $4.99.'],returns:['Returns','Send anything back within 30 days, unused and in its box. Refunds go to the original payment method.'],points:['How points work','Every dollar spent earns a point. Redeem 500 points for $5 off. You reach Glow at 500 and Nova at 1,500 points earned, and redeeming never moves you down a tier.'],data:['Your data here','Your bag, saved items, reviews and recommendations are stored in this browser only. Clearing your browser data removes them.']};
const act={mega(){mega($('#mega').hidden)},bag:openBag,search(){mega(false);scrollTo(0,0);$('#q').focus()},x(){closeAll()},swap(){S.skip+=3;save();finder()},clear(){F={max:420,sort:'top',off:false};shown='';listing(location.hash.slice(1))},
 redeem(){if(S.pts<500||S.credit)return;S.pts-=500;S.credit=1;save();rewards();if($('#bd').open)bag();else toast('$5 off added to your bag','View bag',openBag)},unredeem(){S.pts+=500;S.credit=0;save();rewards()},
 pay(){$('#paym').textContent='This is a concept store, so checkout stops here. Your bag is saved.'}};
document.addEventListener('click',e=>{
 const b=e.target.closest('button,a');if(!e.target.closest('.find'))$('#sug').hidden=true;if(!e.target.closest('header')&&!e.target.closest('#tabs')&&!$('#mega').hidden)mega(false);
 if(e.target.tagName==='DIALOG'){e.target.close();return}if(!b)return;const d=b.dataset;
 if(d.p){const o=$('#bd');if(o.open)o.close();mega(false);$('#sug').hidden=true;product(d.p)}
 else if(d.add){add(d.add,d.full?size:'');save();badges();recs();toast('Added to your bag','View bag',openBag)}
 else if(d.save){const i=S.saved.indexOf(d.save);i<0?S.saved.push(d.save):S.saved.splice(i,1);save();badges();if($('#pd').open){b.textContent=i<0?'Saved':'Save';b.setAttribute('aria-pressed',i<0)}cat();if(!b.closest('#recs'))recs()}
 else if(d.f){S[d.f]=d.v;S.skip=0;save();finder();$(`[data-f="${d.f}"][data-v="${d.v}"]`).focus()}
 else if(d.int){const i=S.ints.indexOf(d.int);i<0?S.ints.push(d.int):S.ints.splice(i,1);save();recs();$('#recs').scrollTo({left:0});$(`[data-int="${d.int}"]`).focus()}
 else if(d.camp){camp=d.camp;season();$(`[data-camp="${camp}"]`).focus()}
 else if(d.set){COLS.find(c=>c.id===d.set).items.forEach(i=>add(i));save();badges();toast('Four pieces added to your bag','View bag',openBag)}
 else if(d.size){size=d.size;for(const c of b.parentNode.children)c.setAttribute('aria-pressed',c===b)}
 else if(d.star){stars=+d.star;for(const c of b.parentNode.children)c.classList.toggle('on',+c.dataset.star<=stars)}
 else if(d.q){const l=S.bag[d.q];l.n+=+d.d;if(l.n<1)S.bag.splice(d.q,1);save();badges();bag();recs()}
 else if(d.help){const[h,t]=HELP[d.help];$('#hdg').innerHTML=`<h2>${h}</h2><p>${t}</p><button class="btn" data-act="x">Close</button>`;$('#hdg').showModal()}
 else if(d.go){closeAll();const to=()=>$('#'+d.go).scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});if($('#home').hidden){location.hash='home';setTimeout(to,60)}else to()}
 else if(d.hash)go(d.hash);
 else if(d.act)act[d.act]();
 else if(b.parentNode.dataset?.for){const s=$('#'+b.parentNode.dataset.for);s.scrollBy({left:(b===b.parentNode.firstElementChild?-1:1)*s.clientWidth*.8,behavior:'smooth'})}
 else if(b.hash&&b.hash===location.hash){e.preventDefault();route()}
});
document.addEventListener('input',e=>{const t=e.target;if(t.id==='f-max'){S.fx=+t.value;S.skip=0;save();finder()}else if(t.id==='l-max'){F.max=+t.value;listing(location.hash.slice(1))}else if(t.id==='l-sort'){F.sort=t.value;listing(location.hash.slice(1))}else if(t.id==='l-off'){F.off=t.checked;listing(location.hash.slice(1))}else if(t.id==='bdept')best();else if(t.id==='q')sug();else if(t.id==='em'){S.em=t.value;save()}});
document.addEventListener('submit',e=>{e.preventDefault();if(e.target.id==='sf'){query=$('#q').value.trim();$('#q').blur();$('#sug').hidden=true;go('search')}
 else if(e.target.id==='nf'){$('#nmsg').textContent='Thanks. This is a concept store, so no email will be sent.';$('#em').value='';S.em='';save()}
 else if(e.target.id==='rf'){const t=$('#rt').value.trim();if(!stars||!t){$('#rm').textContent=stars?'Write a line or two before posting.':'Choose a star rating before posting.';return}(S.rev[cur.id]??=[]).unshift([stars,t]);stars=0;save();const y=$('#pd').scrollTop;drawPd();$('#pd').scrollTop=y;$('#rm').textContent='Review posted.'}});
$('#q').addEventListener('focus',sug);document.addEventListener('keydown',e=>{if(e.key==='Escape'){$('#sug').hidden=true;mega(false)}if(e.target.id==='recs'&&/^Arrow(L|R)/.test(e.key)){e.preventDefault();$('#recs').scrollBy({left:e.key==='ArrowRight'?256:-256,behavior:'smooth'})}});
$('#em').value=S.em;addEventListener('hashchange',route);draw();route();tick();setInterval(tick,1000);
}
