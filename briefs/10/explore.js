(()=>{
'use strict';
const data=[{"year": 2010.0, "level": 52.4760568971848, "migrant": null, "foreign": null, "naturalized": null, "total": null, "pct": null}, {"year": 2011.0, "level": 56.8261258607512, "migrant": 4.3500689635664, "foreign": 2.543705858998493, "naturalized": 1.8063631045678008, "total": 18.365311090512932, "pct": 23.68633420978934}, {"year": 2012.0, "level": 58.7996370079181, "migrant": 1.973511147166903, "foreign": 1.6003679854567068, "naturalized": 0.37314316171030093, "total": 52.84506870361997, "pct": 3.7345228146741234}, {"year": 2013.0, "level": 54.0826703191499, "migrant": -4.716966688768203, "foreign": -4.424973338268998, "naturalized": -0.2919933504993004, "total": -109.9814534626762, "pct": 4.288874660461706}, {"year": 2014.0, "level": 53.3200798699653, "migrant": -0.7625904491846001, "foreign": -1.7925262831952082, "naturalized": 1.0299358340105993, "total": 18.603887140789084, "pct": -4.099091998427673}, {"year": 2015.0, "level": 49.8479400938692, "migrant": -3.4721397760960997, "foreign": -3.8164579271389982, "naturalized": 0.3443181510429998, "total": 33.279153479002844, "pct": -10.433377694798674}, {"year": 2016.0, "level": 49.2344423462091, "migrant": -0.613497747660098, "foreign": -0.7926523045773948, "naturalized": 0.1791545569173003, "total": -66.61371134502429, "pct": 0.9209781819278912}, {"year": 2017.0, "level": 47.1590337656285, "migrant": -2.0754085805806, "foreign": -2.0478050324789976, "naturalized": -0.027603548101701847, "total": -120.08653115037578, "pct": 1.728260913775346}, {"year": 2018.0, "level": 46.642979017613, "migrant": -0.5160547480154989, "foreign": -1.0366071913051087, "naturalized": 0.5205524432896009, "total": -74.8265919556128, "pct": 0.6896675827780891}, {"year": 2019.0, "level": 47.6360768237122, "migrant": 0.9930978060992004, "foreign": 0.9434164725882042, "naturalized": 0.04968133351109927, "total": -58.82899837335731, "pct": -1.6881093228827744}, {"year": 2020.0, "level": 44.1119301015904, "migrant": -3.524146722121799, "foreign": -1.6848903037592038, "naturalized": -1.8392564183625986, "total": -81.40024654366016, "pct": 4.329405464677031}, {"year": 2021.0, "level": 37.6262815431812, "migrant": -6.485648558409203, "foreign": -5.357743550456199, "naturalized": -1.1279050079530002, "total": -28.634949630247093, "pct": 22.649414935790258}, {"year": 2022.0, "level": 31.1779279964694, "migrant": -6.4483535467118, "foreign": -5.372930777766996, "naturalized": -1.0754227689448994, "total": -30.137907912406945, "pct": 21.39615518586541}, {"year": 2023.0, "level": 29.8881423663032, "migrant": -1.2897856301662003, "foreign": -1.1304840550102995, "naturalized": -0.15930157515589993, "total": -57.29420293582689, "pct": 2.2511625331638547}, {"year": 2024.0, "level": 33.665903113203996, "migrant": 3.777760746900796, "foreign": 3.6666430667468006, "naturalized": 0.1111176801540994, "total": 27.432388232226344, "pct": 13.77116973892507}, {"year": 2025.0, "level": 33.4355407863314, "migrant": -0.23036232687259428, "foreign": 0.8191245205261986, "naturalized": -1.0494868473988994, "total": 50.35407141296423, "pct": -0.457485006492017}], countries=[["베트남", 0.6418077634835472, 0.7371804589874499, 0.6134487268563746, 1.895, 2827.0, 128550.0, 24.20075460161065], ["중국", 0.2142848322366619, 0.2145248086488189, 0.1936380785530631, 1.013, 996.0, 172181.0, 13.763234135725824], ["일본", 1.5171692160130543, 1.7304698933554297, 1.88807102491768, 1.15, 830.0, 13826.0, 65.91747405695175], ["태국", 0.2259535873342631, 0.2671112054986942, 0.3569893145961528, 1.204, 718.0, 73615.0, 11.366489147787513], ["필리핀", 0.9868836779527927, 0.8874885329629527, 1.1158640750781497, 1.894, 545.0, 20826.0, 46.48907388137357], ["미국", 0.6234896818138742, 0.7645372840877309, 0.7911075368430289, 1.6265, 401.0, 13769.0, 17.65746105801791], ["캄보디아", 0.5889827601208999, 1.0659356953946697, 0.6237635182643663, 2.548, 349.0, 19369.0, 18.11046511627907], ["러시아", 0.4506999589646899, 0.4362761408040488, 0.5166336465690503, 1.418, 178.0, 9461.0, 18.6757073497405], ["캐나다", 0.7461661794308951, 0.8115374163137883, 1.032114085652094, 1.25, 166.0, 3779.0, 24.21875], ["대만", 0.7372807624296738, 0.8513568815179138, 0.8415316612442663, 0.89, 148.0, 4711.0, 25.638225255972696], ["우즈베키스탄", 0.3347707085507195, 0.2396174359172344, 0.2255220193408425, 3.486, 136.0, 19162.0, 8.042529989094875], ["인도네시아", 0.5817490180073935, 0.4397704899820639, 0.5280548911982877, 2.115, 127.0, 6310.0, 19.185876860227605], ["몽골", 0.1616442412855308, 0.1726532380179985, 0.1345421568858649, 2.5, 88.0, 21665.0, 8.483137720992422], ["카자흐스탄", 0.1268000919370535, 0.1107016346462912, 0.1569645172357477, 2.984, 62.0, 12258.0, 4.093701555951082], ["미얀마", 0.3248684248015798, 0.2042563341915432, 0.1633883046163768, 2.098, 42.0, 9415.0, 3.9775051124744376], ["파키스탄", 0.553809423362437, 0.376164448362477, 0.3099521030338897, 3.547, 23.0, 2073.0, 6.324379462767766], ["네팔", 0.0871370243536692, 0.0857708532289674, 0.0476408813391142, 1.961, 20.0, 16458.0, 3.2962576758197195], ["방글라데시", 0.2543062595962205, 0.173836399568967, 0.1252173830801321, 2.138, 10.0, 3706.0, 2.772197669746886], ["스리랑카", 0.0994858037111558, 0.0995394478698797, 0.0465590654697734, 1.952, 4.0, 3619.0, 1.9043084979766722]], teal='#00685f',rust='#b24a26',ink='#193747';
const css="\n*{box-sizing:border-box}:host{margin:0;background:#f1f5f3;color:#183541;font:16px/1.55 \"Malgun Gothic\",sans-serif;word-break:keep-all}article{max-width:900px;margin:3vh auto;padding:clamp(14px,4vw,38px);background:white;border-top:6px solid #006862;box-shadow:0 6px 40px #123a4110}header,.controls,nav,.caption{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}header{font-size:14px;color:#00645f;font-weight:bold}header span{font-size:12px;letter-spacing:.05em}h1{font-size:clamp(23px,3.6vw,31px);letter-spacing:-.055em;line-height:1.35;margin:18px 0 6px}p{margin:6px 0}small,footer,.caption{font-size:13px;color:#47616c}footer{border-top:1px solid #ccdcd9;padding-top:14px;margin-top:18px}a{color:#00625d}img{width:100%}nav{gap:6px}select,button{cursor:pointer;font:inherit;font-weight:bold;border:1px solid #b6ceca;border-radius:7px;background:white;color:#075952;min-height:44px;padding:4px 13px}button:disabled{opacity:.35;cursor:default}button:enabled:hover{background:#e0f1ed}button:focus-visible,select:focus-visible,summary:focus-visible{outline:3px solid #ca7300}button{min-width:44px;font-size:22px}.controls{margin:18px 0 12px}.controls label{font-weight:bold}.stats{display:grid;grid-template-columns:repeat(4,1fr);gap:1px;border-radius:9px;overflow:hidden;background:#d7e5e2}.stats div{background:#edf6f3;padding:12px 14px;font-size:14px}.stats b{display:block;font-size:23px;font-variant-numeric:tabular-nums;letter-spacing:-.04em}.pos{color:#00685f}.neg{color:#ac401e}svg{display:block;width:100%;touch-action:pan-y;cursor:crosshair}#note{padding:12px 14px;border-left:4px solid #006862;background:#f3f6f5;font-size:15px}.caption{gap:4px;margin-top:6px}summary{cursor:pointer;color:#005951;font-weight:bold;padding:10px 0}table{border-collapse:collapse;width:100%;font-size:14px;white-space:nowrap}td,th{padding:7px;text-align:right;border-bottom:1px solid #dbe5e3}th,tr[aria-current=true]{background:#ebf6f3}#tablewrap{overflow:auto}.active #fallback{display:none}\n@media(max-width:610px){article{margin:0 auto}.stats{grid-template-columns:repeat(2,1fr)}.stats div{padding:8px 10px;font-size:13px}.stats b{font-size:20px}nav{gap:3px}select{padding:4px}button{padding:2px 8px}:host{font-size:15px}}\n"+
`:host{display:block;background:white;line-height:1.5;box-shadow:none;margin:1.25em 0;padding:clamp(9px,2vw,20px);border:1px solid #c6dcd7;border-top:3px solid #00685f;border-radius:8px;min-width:0;font-size:15px;font-variant-numeric:tabular-nums}
.controls{margin:0 0 12px}.controls small{font-size:13px}
select{max-width:100%;font-size:15px;padding:5px 8px}
.stats div{padding:10px;font-size:13px;overflow-wrap:anywhere}.stats b{font-size:clamp(17px,2vw,22px)}
.tools{display:flex;justify-content:space-between;align-items:center;gap:.5rem;flex-wrap:wrap;font-size:13px;margin-top:10px}
.tools a{font-weight:700}.tag{font-weight:700;color:#00685f}
.hint{font-size:13px;color:#47616c;margin:9px 0}
button.toggle{font-size:14px;padding:4px 10px}button[aria-pressed=true]{background:#00685f;color:white}
.heat{font-size:14px;margin-top:10px} .heat td,.heat th{padding:6px 5px;border:2px solid white;text-align:center}
.heat th{background:#e9f1f0}.heat td:first-child,.heat th:first-child{text-align:left}
.heat tr{cursor:pointer}.heat tr:hover,.heat tr[aria-current=true]{outline:2px solid #00776b;outline-offset:-2px}
.heat td:first-child{font-weight:bold}.heat td:nth-child(5){color:#a43b14}
.heat tr[aria-current=true] td:first-child{color:#005952}
#matrix{overflow:auto;max-height:480px}thead{position:sticky;top:0;z-index:1} .heat th{font-size:12px}
#plot{cursor:default}#plot circle{cursor:pointer}
#detail{border-left:3px solid #00685f;background:#f2f7f5;padding:10px 12px;margin:10px 0}
#detail strong{color:#075952}
@media(max-width:650px){.heat{font-size:12px}.heat td,.heat th{padding:8px 3px}.heat td:first-child{white-space:normal;word-break:break-all}.stats{grid-template-columns:1fr 1fr}button.toggle{font-size:13px}.controls{gap:6px}}
@media print{:host{display:none}}`;
const num=v=>v.toLocaleString('ko-KR'),rate=v=>v.toLocaleString('ko-KR',{minimumFractionDigits:3,maximumFractionDigits:3});
const options=rs=>rs.map(r=>'<option>'+r[0]+'</option>').join('');
const byName=s=>countries.find(r=>r[0]===s);
function init(n,html,render){
 const fig=document.getElementById('sec'+n)?.parentElement.querySelector('figure');
 if(!fig||!window.ResizeObserver)return;
 const host=document.createElement('div');host.className='explore10';host.id='figure-'+n;
 const root=host.attachShadow({mode:'open'});
 root.innerHTML='<style>'+css+'</style>'+html+'<div class="tools"><span class="tag">그림 '+n+' · 직접 살펴보기</span><a href="./figure-'+n+'.png" target="_blank" rel="noopener">원본 그림 보기 ↗</a></div>';
 fig.before(host);
 try{render(root);fig.classList.add('enhanced')}catch(e){host.remove();console.error(e)}
}
init(7,"\n<div class=\"controls\"><label for=\"year\">연도 선택</label><nav aria-label=\"관측 연도\"><button id=\"back\" aria-label=\"이전 연도\">‹</button><select id=\"year\"></select><button id=\"next\" aria-label=\"다음 연도\">›</button></nav><small>그래프를 누르거나 연도를 선택하세요.</small></div>\n<div class=\"stats\" aria-live=\"polite\" aria-atomic=\"true\"></div>\n<svg id=\"chart\" role=\"img\" aria-label=\"위쪽은 전국 합계출산율 중 이주여성의 몫, 아래는 전년 대비 기여분. 연도별 수치는 아래 표에서 볼 수 있습니다.\"></svg>\n<p id=\"note\"></p>\n<details><summary>16개 연도 전체 수치 보기</summary><div id=\"tablewrap\" tabindex=\"0\"><table><thead><tr><th>연도</th><th>이주여성 몫</th><th>전년 대비</th><th>외국인 기여</th><th>귀화 기여</th><th>전국 변화</th><th>기여율</th></tr></thead><tbody></tbody></table></div></details>",root=>{const q=s=>root.querySelector(s), menu=q('#year'), chart=q('#chart'), last=data.length-1;
const fmt=(v,sign=true)=>v==null?'—':(v<0?'−':sign&&v>0?'+':'')+Math.abs(v).toFixed(2);
let idx=last;
data.forEach((r,i)=>{
menu.add(new Option(r.year+'년',i));
const row=q('tbody').insertRow();[r.year,fmt(r.level,false),fmt(r.migrant),fmt(r.foreign),fmt(r.naturalized),fmt(r.total),r.pct==null?'—':fmt(r.pct,false)+'%'].forEach(v=>row.insertCell().textContent=v);
});
function draw(){
const W=chart.clientWidth,H=360,sm=W<550,dx=(W-36)/data.length,X=i=>30+(i+.5)*dx,Y=v=>160-(v-25)*3.25,zero=254;
const teal='#00685f',red='#b24722',ink='#183541',muted='#526b73';
let html='';
const line=(x,y,a,b,c)=>html+='<line x1="'+x+'" y1="'+y+'" x2="'+a+'" y2="'+b+'" stroke="'+c+'"/>';
const text=(x,y,s,c=ink,n=12,anchor='middle',w=500)=>html+='<text x="'+x+'" y="'+y+'" fill="'+c+'" font-size="'+n+'" font-weight="'+w+'" text-anchor="'+anchor+'">'+s+'</text>';
const rect=(x,y,w,h,c)=>html+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'" rx="2"/>';
chart.setAttribute('viewBox','0 0 '+W+' '+H);chart.style.height=H+'px';
rect(X(idx)-dx*.48,34,dx*.96,298,'#e3f2ee');
text(0,23,'전국 지표 중 이주여성의 몫',ink,14,'start',700);
text(0,199,'전년 대비 기여분',ink,14,'start',700);
text(W-4,186,'▲ 증가   ▼ 감소',muted,12,'end');
for(const v of [30,40,50,60]){line(30,Y(v),W-6,Y(v),'#dbe6e4');text(23,Y(v)+4,v,muted,11,'end')}
for(const v of [4,0,-4]){line(30,zero-v*10,W-6,zero-v*10,v?'#e4ebea':'#7d9595');text(23,zero-v*10+4,v,muted,11,'end')}
html+='<polyline fill="none" stroke="'+teal+'" stroke-width="2.5" points="'+data.map((r,i)=>X(i)+','+Y(r.level)).join(' ')+'"/>';
data.forEach((r,i)=>{
const a=X(i),b=Y(r.level),v=r.migrant,c=v>0?teal:red,on=i===idx;
html+='<circle cx="'+a+'" cy="'+b+'" r="'+(on?6:3.7)+'" fill="'+teal+'" stroke="white" stroke-width="1.4"/>';
if(i)rect(a-dx*.3,zero-Math.max(v*10,0),dx*.6,Math.abs(v*10),c);
if(on||(!sm&&[0,2,13,15].includes(i)&&Math.abs(i-idx)>1))text(Math.min(a,W-22),b-12,fmt(r.level,false),teal,13,'middle',700);
if(on)text(Math.min(a,W-23),i?zero-v*10+(v>0?-7:15):zero-9,i?fmt(v):'기준',i?c:muted,13,'middle',700);
if(on||!sm||(i%4===0&&Math.abs(i-idx)>2))text(Math.min(a,W-17),348,on||sm||i===0?r.year:String(r.year).slice(-2),on?teal:muted,12,'middle',on?800:500)
});
chart.innerHTML=html;
}
function select(i){
idx=Math.max(0,Math.min(i,last));menu.selectedIndex=idx;
q('#back').disabled=idx===0;q('#next').disabled=idx===last;
const d=data[idx];
q('.stats').innerHTML=[['이주여성 몫',d.level],['전년 대비',d.migrant],['외국인 기여',d.foreign],['귀화 기여',d.naturalized]].map(([title,v],k)=>'<div>'+title+'<b class="'+(!k||v==null?'':v>0?'pos':'neg')+'">'+fmt(v,k!==0)+'</b></div>').join('');
q('#note').textContent=idx?d.year+'년 전국 변화는 '+fmt(d.total)+'명, 이주여성의 기여분은 '+fmt(d.migrant)+'명이다. 기여율은 '+fmt(d.pct,false)+'%다. '+(d.total<0?(d.migrant<0?'두 수치가 모두 줄어 기여율은 양수다.':'전국은 줄고 이주여성 몫은 늘어 기여율은 음수다.'):d.migrant<0?'전국은 늘고 이주여성 몫은 줄어 기여율은 음수다.':''):'2010년은 기준연도다. 2009년 자료에서 어머니의 국적을 구분할 수 없어 변화량은 비워 두었다.';
q('tbody').querySelectorAll('tr').forEach((row,j)=>row.setAttribute('aria-current',String(j===idx)));draw();
}
menu.onchange=()=>select(menu.selectedIndex);q('#back').onclick=()=>select(idx-1);q('#next').onclick=()=>select(idx+1);
function pick(e){const a=chart.getBoundingClientRect();const i=Math.floor((e.clientX-a.left-30)*data.length/(a.width-36));if(i>=0&&i<=last&&i!==idx)select(i)}
chart.onclick=pick;chart.onpointermove=e=>{if(e.pointerType==='mouse'&&!e.buttons)pick(e)};
select(last);new ResizeObserver(draw).observe(chart);
});
init(9,`<div class="controls"><label>국적 <select id="pick" aria-label="비교할 국적">${options(countries)}</select></label><label>정렬 <select id="sort"><option value="5">출생아 많은 순</option><option value="3">2025년 출산율순</option><option value="delta">전년 대비 상승폭순</option><option value="alpha">가나다순</option></select></label></div>
<div class="stats" aria-live="polite"></div><p id="detail"></p>
<div class="hint">행을 누르면 해당 국적의 수치가 나옵니다. 녹색은 국내 신고 기준, 주황색은 본국 전체 여성의 2024년 출산율입니다. 표 안에서 아래로 스크롤하면 19개 국적을 모두 볼 수 있습니다.</div>
<div id="matrix" tabindex="0"><table class="heat"><thead><tr><th>국적</th><th>2023</th><th>2024</th><th>2025</th><th>본국 2024</th></tr></thead><tbody></tbody></table></div>`,root=>{
 const q=s=>root.querySelector(s),pick=q('#pick'),sort=q('#sort');
 function highlight(move){
 const r=byName(pick.value),delta=r[3]-r[2],gap=r[2]-r[4];
 q('.stats').innerHTML=['국내 2023','국내 2024','국내 2025','본국 2024'].map((s,i)=>'<div>'+s+'<b class="'+(i===3?'neg':'pos')+'">'+rate(r[i+1])+'</b></div>').join('');
 q('#detail').innerHTML='<strong>'+r[0]+'</strong> · 2025년 신고 출생아 '+num(r[5])+'명, 여성 '+num(r[6])+'명<br>국내 신고 기준으로 전년보다 '+rate(Math.abs(delta))+'명 '+(delta>0?'상승':'하락')+'했다. 2024년에는 본국보다 '+rate(Math.abs(gap))+'명 '+(gap>0?'높았다.':'낮았다.');
 for(const row of q('tbody').rows){
 const active=row.cells[0].textContent===r[0];row.setAttribute('aria-current',active);
 if(active&&move){const box=q('#matrix');box.scrollTop+=row.getBoundingClientRect().top-box.getBoundingClientRect().top-80}
 }}
 function build(){
 const k=sort.value,rs=[...countries].sort((a,b)=>k==='alpha'?a[0].localeCompare(b[0],'ko'):k==='delta'?b[3]-b[2]-a[3]+a[2]:b[k]-a[k]);
 q('tbody').replaceChildren();
 for(const r of rs){const tr=q('tbody').insertRow();tr.insertCell().textContent=r[0];
 for(let i=1;i<=4;i++){const cell=tr.insertCell();cell.textContent=rate(r[i]);if(i<4){cell.style.background='rgba(0,86,79,'+(.055+.94*r[i]/1.9)+')';if(r[i]>1.20)cell.style.color='white';else cell.style.color='#092f30'}}
 tr.onclick=()=>{pick.value=r[0];highlight(false)}}
 q('#matrix').scrollTop=0;highlight(false)
 }
 pick.onchange=()=>highlight(true);sort.onchange=build;build();
});
init(10,`<div class="controls"><label>국적 <select id="country">${options(countries)}</select></label><button class="toggle" aria-pressed="false">혼인 이력 10% 미만 확대</button></div>
<div class="stats" aria-live="polite"></div><p class="hint">점을 누르거나 국적을 선택하세요. 주황색 선은 전체 19개 국적의 회귀선입니다.</p>
<svg id="plot" role="img" aria-label="혼인 이력 비중과 신고 기준 합계출산율의 관계"></svg>
<p id="detail"></p>`,root=>{
 const q=s=>root.querySelector(s),menu=q('#country'),svg=q('svg'),zoom=q('button');
 let close=false;
 const predict=x=>0.038226776256370915+0.027720482337092022*x;
 function draw(){
 const w=svg.clientWidth,h=340,W=w-58,H=h-85,xmax=close?10:70,ymax=close ? 0.4 : 2;
 const X=v=>42+v*W/xmax,Y=v=>h-48-v*H/ymax;
 const rows=countries.filter(r=>!close||r[7]<10);
 const r=byName(menu.value);
 svg.setAttribute('viewBox','0 0 '+w+' '+h);svg.style.height=h+'px';
 let s='';
 const line=(a,b,c,d,color='#d9e7e5',width=1)=>s+='<line x1="'+a+'" y1="'+b+'" x2="'+c+'" y2="'+d+'" stroke="'+color+'" stroke-width="'+width+'"/>';
 const text=(x,y,t,anchor='middle',c=ink,weight=500)=>s+='<text x="'+x+'" y="'+y+'" fill="'+c+'" text-anchor="'+anchor+'" font-size="12" font-weight="'+weight+'">'+t+'</text>';
 text(2,16,'신고 기준 합계출산율 (명)','start',ink,700);
 text(w-2,16,rows.length+'개 국적','end',teal,700);
 for(let i=0;i<=4;i++){const y=i*ymax/4;line(42,Y(y),w-16,Y(y));text(33,Y(y)+4,y.toFixed(1),'end')}
 for(let i=0;i<=(close?5:7);i++){const x=i*(close?2:10);line(X(x),Y(0),X(x),Y(0)+5,ink);text(X(x),Y(0)+20,x)}
 text(w/2,h-4,'한국인과의 혼인 이력 비중 (%)','middle',ink,700);
 const xs=rows.map(t=>t[7]),lo=Math.min(...xs),hi=Math.max(...xs);
 line(X(lo),Y(predict(lo)),X(hi),Y(predict(hi)),rust,2.3);
 const cx=X(r[7]),cy=Y(r[3]);
 line(cx,cy,cx,Y(0),'#7eaaa5');line(42,cy,cx,cy,'#7eaaa5');
 for(const t of [...rows.filter(t=>t!==r),r]){
 const selected=t===r;
 s+='<circle data-label="'+t[0]+'" cx="'+X(t[7])+'" cy="'+Y(t[3])+'" r="'+(selected?8:5.5)+'" fill="'+(selected?'#003d39':'#31978b')+'" stroke="white" stroke-width="1.4"><title>'+t[0]+' · '+t[7].toFixed(2)+'% · '+rate(t[3])+'명</title></circle>';
 }
 const tw=r[0].length*13+20,tx=Math.max(2,Math.min(w-tw-2,cx-tw/2)),ty=cy<65?cy+15:cy-40;
 s+='<rect x="'+tx+'" y="'+ty+'" width="'+tw+'" height="26" rx="6" fill="#003d39" pointer-events="none"/>';
 text(tx+tw/2,ty+17,r[0],'middle','white',700);
 svg.innerHTML=s;
 q('.stats').innerHTML=['혼인 이력','신고 출산율','신고 출생아','여성 인구'].map((title,i)=>'<div>'+title+'<b>'+[r[7].toFixed(2)+'%',rate(r[3])+'명',num(r[5])+'명',num(r[6])+'명'][i]+'</b></div>').join('');
 q('#detail').innerHTML='<strong>'+r[0]+'</strong> · 2025년 혼인 이력 비중은 전체 연령 외국인 여성 기준이다. 출생아 수와 여성 인구는 15~49세 기준이다. '+(close?'확대해도 회귀식은 전체 19개 국적 기준으로 유지된다.':'');
 }
 function setZoom(on){
 close=on;zoom.setAttribute('aria-pressed',on);zoom.textContent=on?'19개 국적 전체 보기':'혼인 이력 10% 미만 확대';
 if(on&&byName(menu.value)[7]>=10)menu.value='몽골';draw()
 }
 menu.onchange=()=>setZoom(close&&byName(menu.value)[7]<10);zoom.onclick=()=>setZoom(!close);
 svg.onclick=e=>{const name=e.target.getAttribute('data-label');if(name){menu.value=name;draw()}};
 draw();new ResizeObserver(draw).observe(svg)
});
const first=document.querySelector('.issue-summary');
if(first&&document.querySelectorAll('.explore10').length===3){
 const links=document.createElement('p');links.className='jump10';
 links.innerHTML='<strong>그래프로 살펴보기</strong>　<a href="#sec7">연도별 기여분</a> · <a href="#sec9">국적별 비교</a> · <a href="#sec10">혼인 이력과 출산율</a>';first.append(links)
}
})();
