(()=>{
'use strict';
const [D,M,C]=brief11,$=s=>document.querySelector(s),fmt=n=>n.toLocaleString('ko-KR'),pct=x=>x.toFixed(2)+'%',label=a=>a.s==='세종'?'세종시':a.s+' '+a.n;
const opt=(el,list)=>el.replaceChildren(...list.map(([value,name])=>new Option(name,value)));
const names=Object.keys(M),grp=$('#province'),area=$('#district'),svg=$('#map'),q=$('#query'),results=$('#results'),ns='http://www.w3.org/2000/svg';
let mode=0,current=D.find(a=>a.n==='용산구'),view=[35,5,610,575],box=view.slice(),active=-1;
const rate=a=>100*(a.c+(mode?0:a.b))/a.t, total=k=>D.reduce((s,a)=>s+a[k],0),base=()=>rate({t:total('t'),b:total('b'),c:total('c')});
function setBox(v){box=v;svg.setAttribute('viewBox',v.join(' '));$('#pin').setAttribute('r',v[2]/100)}
function fit(a){
 const r=a.path.getBBox(),w=Math.max(16,r.width*1.9,r.height*2);
 setBox([r.x+r.width/2-w/2,r.y+r.height/2-w*.47,w,w*.94])
}
function zoom(k){
 const w=Math.max(10,Math.min(view[2],box[2]*k)),cx=k<1?current.pt[0]:box[0]+box[2]/2,cy=k<1?current.pt[1]:box[1]+box[3]/2;
 setBox(w===view[2]?view:[cx-w/2,cy-w*.47,w,w*.94])
}
opt(grp,names.map(n=>[n,D.find(a=>a.s===n).full]));
function render(){
 const a=current,x=rate(a),gap=x-base(),breaks=mode?[6,10,14,18,22]:[15,20,25,30,35];
 const rank=1+D.filter(b=>rate(b)>x).length;
 grp.value=a.s;
 opt(area,D.filter(b=>b.s===a.s).sort((a,b)=>a.n.localeCompare(b.n,'ko')).map(b=>[b.id,b.n]));area.value=a.id;
 $('#legend').innerHTML=C.map((c,i)=>'<span><i style="background:'+c+'"></i>'+(!i?breaks[0]+' 미만':i===5?breaks[4]+' 이상':breaks[i-1]+'–'+breaks[i])+'</span>').join('');
 for(const b of D){
  b.path.setAttribute('fill',C[breaks.filter(t=>rate(b)>=t).length]);
  b.path.classList.toggle('chosen',a===b);
  b.path.firstChild.textContent=label(b)+'  '+pct(rate(b))
 }
 svg.append(a.path,$('#pin'));$('#pin').setAttribute('transform','translate('+a.pt.join(' ')+')');
 const desc=mode?'다른 시도':'시군구 밖';
 $('#readout').innerHTML='<div class="eyebrow">'+label(a)+' · '+desc+' 소유</div><div class="value">'+pct(x)+'</div><strong>전국 '+rank+'위 <small>/ 229곳</small></strong><div class="gap">전국 '+pct(base())+'보다 '+Math.abs(gap).toFixed(2)+'%p '+(gap>=0?'높음':'낮음')+'</div><div class="rail"><i style="width:'+x*2+'%"></i><b style="left:'+base()*2+'%"></b></div><div class="scale">0% <span>전국 기준선</span> 50%</div><p>개인 소유 '+fmt(a.t)+'호 중<br><b>'+fmt(a.c+(mode?0:a.b))+'호</b></p>'+
 [[a.t-a.b-a.c,'같은 시군구'],[a.b,'같은 시도 내 다른 시군구'],[a.c,'다른 시도']].map(([n,t])=>'<div class="line"><span>'+t+'</span><b>'+fmt(n)+'호</b></div>').join('');
 $('#goFlow').textContent=a.s+' 전체의 거주지 연결선 보기 ↓';$('#mapTitle').textContent='2025년 '+desc+' 거주자 소유 비중 (%)';
 $('#mapStatus').textContent=label(a)+'  '+pct(x)+'  ·  전국 '+rank+'위';
$('#rank').innerHTML=D.slice().sort((a,b)=>rate(b)-rate(a)).map((b,i)=>'<tr><td>' +(i+1)+'</td><td><button data-id="'+b.id+'">'+label(b)+'</button></td><td>'+pct(rate(b))+'</td></tr>').join('');
}
function close(){results.hidden=true;active=-1;q.setAttribute('aria-expanded','false');q.removeAttribute('aria-activedescendant')}
function choose(a,focus=true){
 if(!focus&&box[2]!==view[2])focus=true;current=a;close();q.value='';render();if(focus)fit(a)
}
for(const a of D){
 const el=document.createElementNS(ns,'path');a.path=el;el.setAttribute('d',a.d);el.append(document.createElementNS(ns,'title'));svg.append(el);
 el.onclick=()=>choose(a,false);
 el.onpointerenter=()=>{$('#mapStatus').textContent=label(a)+'  '+pct(rate(a))};
 el.onpointerleave=()=>{$('#mapStatus').textContent=label(current)+'  '+pct(rate(current))};
}
grp.onchange=()=>choose(D.find(a=>a.s===grp.value));
area.onchange=()=>choose(D.find(a=>a.id===area.value));
$('#plus').onclick=()=>zoom(.55);$('#minus').onclick=()=>zoom(1.8);$('#all').onclick=()=>setBox(view.slice());
$('#locate').onclick=()=>fit(current);
document.querySelectorAll('[name=scope]').forEach(el=>el.onchange=()=>{mode=Number(el.value);render()});
$('#rank').onclick=e=>{if(e.target.dataset.id){choose(D.find(a=>a.id===e.target.dataset.id));$('#ranking').open=false;area.focus()}};
function search(){
 const t=q.value.replace(/\s/g,'');close();if(!t)return;
 const hits=D.filter(a=>[a.n,...a.alt].some(n=>[a.full+n,a.s+n,n].some(s=>s.includes(t)))).sort((a,b)=>Number(b.n===t)-Number(a.n===t));
 results.innerHTML=hits.length?hits.map((a,i)=>'<li role="option" id="hit'+i+'" data-id="'+a.id+'">'+label(a)+(a.alt.some(n=>t.includes(n))?' (시 전체)':'')+' · '+pct(rate(a))+'</li>').join(''):'<li>검색 결과가 없습니다. 시군구 이름을 입력하세요.</li>';
 results.hidden=false;q.setAttribute('aria-expanded','true')
}
q.oninput=search;q.onfocus=search;
q.onkeydown=e=>{
 if(e.isComposing)return;
 if(e.key==='Escape')return close();
 const els=results.querySelectorAll('[data-id]');if(!els.length||results.hidden)return;
 if(e.key==='Enter'){e.preventDefault();els[Math.max(0,active)].click()}
 if(['ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();active=(active+(e.key==='ArrowUp'?-1:1)+els.length)%els.length;els.forEach((el,i)=>el.setAttribute('aria-selected',String(i===active)));els[active].scrollIntoView({block:'nearest'});q.setAttribute('aria-activedescendant',els[active].id)}
};
results.onclick=e=>{if(e.target.dataset.id)choose(D.find(a=>a.id===e.target.dataset.id))};
for(const event of ['pointerdown','focusin'])document.addEventListener(event,e=>{if(!e.target.closest('.search'))close()});
setBox(view.slice());render();$('#atlas').classList.add('ready');
const paper=$('#routes'),source=$('#source'),tones=['#955034','#655093','#1d6278','#9a3a64','#615e26','#3b548e','#614933','#964135','#415c4c'];
opt(source,names.map(n=>[n,D.find(a=>a.s===n).full]));
const land=D.map(a=>{const path=document.createElementNS(ns,'path');path.setAttribute('d',a.d);paper.append(path);return path});
const routes=document.createElementNS(ns,'g');paper.append(routes);
let picked=-1,wide=false;
function linkMap(){
 const s=source.value,[[x,y],towns]=flow11[s],six=$('#six').checked;
 const sorted=Object.entries(M[s]).filter(([name])=>name!==s).sort((a,b)=>b[1]-a[1]);
 const pairs=six?sorted.filter(([,v])=>v>=sorted[5][1]):towns;
 const spots=pairs.map(([id])=>six?{s:id,pt:flow11[id][0]}:D.find(a=>a.id===id));
 const title=a=>six?a.s:label(a),rank=i=>six?1+pairs.findIndex(t=>t[1]===pairs[i][1]):i+1;
 $('#flowNote').textContent=six?'2025년 '+s+'의 개인 소유 주택 전체가 100%입니다. '+s+' 밖의 거주 시도만 순위를 매겼습니다. 공표값이 같으면 공동 순위로 표시해 6곳을 넘을 수 있습니다.':'2023년 '+s+' 소재 주택 중 '+s+' 밖 거주자가 소유한 주택만 100%입니다. 주택 소재지는 시도 전체이며 소유자 거주 시군구는 3위까지 공개됐습니다.';
 paper.setAttribute('aria-label',s+' 소재 주택과 '+(six?'2025년 거주 시도 6위권':'2023년 거주 시군구 3위권')+' 연결 지도');
 const points=[[x,y],...spots.map(a=>a.pt)],xs=points.map(p=>p[0]),ys=points.map(p=>p[1]),dx=Math.min(...xs),dy=Math.min(...ys),w=Math.max(38,Math.max(...xs)-dx,Math.max(...ys)-dy)*1.47;
 const bounds=wide?view:[(dx+Math.max(...xs)-w)/2,(dy+Math.max(...ys)-w*.94)/2,w,w*.94],u=bounds[2]/420;
 paper.setAttribute('viewBox',bounds.join(' '));
 land.forEach((path,i)=>{const a=D[i],k=six?spots.findIndex(t=>t.s===a.s):spots.indexOf(a);path.setAttribute('fill',a.s===s?'#83cbbd':k<0?'#e1e7ec':['#ffbc99','#c8baed','#99d3ea','#f2bdd4','#dfdb9c','#b2c7f0','#dec9b0','#f2baa9','#c2dbc8'][k])});
 const order=spots.map((_,i)=>i).filter(i=>picked<0||i===picked);
 const disc=(a,b,r,c)=>'<circle cx="'+a+'" cy="'+b+'" r="'+(r*u)+'" fill="'+c+'" stroke="white" stroke-width="'+1.6*u+'"/>';
 const placed=[[x,y]],badges={};
 for(const i of order){
  const [a,b]=spots[i].pt;
  for(let j=0;j<=90;j++){
   const angle=j*2.4,dist=j?u*(24+Math.floor(j/10)*7):0,h=a+dist*Math.cos(angle),v=b+dist*Math.sin(angle);
   if(h<bounds[0]+13*u||v<bounds[1]+13*u||h>bounds[0]+bounds[2]-13*u||v>bounds[1]+bounds[3]-13*u)continue;
   if(placed.every(([l,t])=>Math.hypot(l-h,t-v)>25*u)){badges[i]=[h,v];placed.push([h,v]);break}
  }
 }
 routes.innerHTML=order.map(i=>{
  const [a,b]=spots[i].pt,f=[.18,-.16,.09,-.22,.26,-.1,.13,-.28,.04][i],p='M'+x+' '+y+' Q'+((x+a)/2+(b-y)*f)+' '+((y+b)/2-(a-x)*f)+' '+a+' '+b;
  return '<path d="'+p+'" stroke="white" fill="none" stroke-width="'+(5*u)+'"/><path d="'+p+'" stroke="'+tones[i]+'" fill="none" stroke-width="'+(2.6*u)+'"/>'}).join('')+disc(x,y,7,'#115f58')+order.map(i=>{
   const [px,py]=spots[i].pt,[a,b]=badges[i]||spots[i].pt;
   return (px===a?'':'<line x1="'+px+'" y1="'+py+'" x2="'+a+'" y2="'+b+'" stroke="'+tones[i]+'" stroke-width="'+u+'"/>'+disc(px,py,2.5,tones[i]))+disc(a,b,11,tones[i])+'<text x="'+a+'" y="'+(b+4.5*u)+'" fill="white" text-anchor="middle" font-size="'+(13*u)+'" font-weight="700">' +rank(i)+'</text>'
 }).join('');
 $('#routeTitle').textContent=s+' 소재 주택 · '+(six?'거주 시도 6위권':'거주 시군구 3위권');
 $('#links').innerHTML=spots.map((a,i)=>'<button aria-pressed="'+(picked===i)+'" data-key="'+i+'"><span style="background:'+tones[i]+'">' +rank(i)+'</span>'+title(a)+'<strong>'+pairs[i][1].toFixed(1)+'%</strong></button>').join('');
 $('#extent').textContent=wide?'연결 지역 확대':'전국 보기';
 $('#routeDesc').textContent=picked<0?'순위를 누르면 해당 연결선만 보입니다.':title(spots[picked])+' 거주자 소유분입니다. 다시 누르면 전체 연결선이 보입니다.';
}
$('#links').onclick=e=>{const el=e.target.closest('button');if(!el)return;const i=+el.dataset.key;picked=picked===i?-1:i;linkMap();$('#links').children[i].focus({preventScroll:true})};
$('#extent').onclick=()=>{wide=!wide;linkMap()};
source.onchange=()=>{picked=-1;wide=false;linkMap()};
for(const el of document.querySelectorAll('[name=flowMode]'))el.onchange=source.onchange;
$('#goFlow').onclick=()=>{source.value=current.s;source.onchange();source.focus({preventScroll:true});$('#connection').scrollIntoView()};
linkMap();$('#connection').classList.add('ready');
const origin=$('#origin');opt(origin,names.map(n=>[n,n]));
function update(){
 const s=origin.value,items=Object.entries(M[s]).filter(([t])=>t!==s).sort((a,b)=>b[1]-a[1]);
 $('#headline').textContent=s+' 밖 거주자 소유 '+(100-M[s][s]).toFixed(1)+'% · '+items[0][0]+' 거주자가 '+items[0][1].toFixed(1)+'%로 가장 많습니다.';
 $('#bars').innerHTML=items.map(([t,v])=>'<div class="bar"><b>'+t+'</b><div><i style="width:'+v/Math.max(10,items[0][1])*100+'%"></i></div><span>'+v.toFixed(1)+'%</span></div>').join('')
}
origin.onchange=update;update();$('#origins').classList.add('ready');
})();
