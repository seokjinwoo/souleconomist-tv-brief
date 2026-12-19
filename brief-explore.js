(()=>{
'use strict';
const config=JSON.parse(document.getElementById('archive-figures').textContent);
const $=s=>document.querySelector(s), node=(tag,cl='')=>Object.assign(document.createElement(tag),{className:cl});
const main='#006b62',neg='#b94720',ink='#193749',blue='#3d5986',gray='#516779';
const css=[
':host{display:block;min-width:0;max-width:100%;margin:1.15rem 0;color:#183747;font:15px/1.55 "Malgun Gothic",sans-serif;word-break:keep-all;scroll-margin-top:90px}',
'*{box-sizing:border-box}section{border:1px solid #c9dcd9;border-top:3px solid #006b62;border-radius:9px;padding:clamp(10px,2vw,19px);background:white;min-width:0;container-type:inline-size}button,select{font:inherit;color:#075952;font-weight:bold;border:1px solid #b6ceca;background:white;cursor:pointer;border-radius:7px;min-height:41px;padding:5px 10px;max-width:100%;font-size:14px}button:hover,select:hover{background:#eff8f5}button:disabled{opacity:.4;cursor:default}button:focus-visible,select:focus-visible,summary:focus-visible{outline:3px solid #e19b41;outline-offset:2px}',
'header,.controls,footer,.tabs{display:flex;gap:7px;align-items:center;justify-content:space-between;flex-wrap:wrap}header{margin-bottom:12px}header b{font-size:17px;letter-spacing:-.035em}header small{color:#00675e;font-weight:bold;font-size:13px}footer{color:#496372;font-size:13px;margin-top:9px}footer button{border:0;text-decoration:underline;font-size:13px;padding:2px}label{display:flex;align-items:center;gap:7px;max-width:100%;font-size:13px;font-weight:bold}.tabs{justify-content:flex-start}.tabs button{padding:4px 8px;font-size:13px;min-height:38px}.tabs button[aria-pressed=true]{background:#006b62;color:white;border-color:#006b62}.controls{margin-top:10px}.step{display:flex;gap:4px;max-width:100%}.step button{font-size:20px;min-width:38px;padding:0}.step select{min-width:0;max-width:calc(100% - 86px)}',
'.read{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(125px,100%),1fr));margin:12px 0 6px;gap:1px;background:#d3e6e0;border-radius:7px;overflow:hidden}.read div{background:#edf6f3;padding:9px 10px;font-size:13px;font-weight:600;overflow-wrap:anywhere}.read strong{display:block;color:#00665c;font-size:20px;letter-spacing:-.035em;font-variant-numeric:tabular-nums}.note{font-size:13px;color:#476171;margin:9px 0 0;line-height:1.65}.plot svg{display:block;width:100%;overflow:visible;touch-action:pan-y}.plot{margin-top:10px;min-width:0}.bars{max-height:465px;overflow:auto;padding:2px}.bar{display:grid;grid-template-columns:27% 1fr 24%;align-items:center;min-height:39px;padding:4px;gap:1%;text-align:right;width:100%;border:1px solid transparent;border-radius:4px;font-size:13px;color:#193749;font-variant-numeric:tabular-nums}.bar span:first-child{text-align:left;overflow-wrap:anywhere}.bar[aria-pressed=true]{background:#eff7f5;border-color:#6ba49b}.bar:focus-visible{outline-offset:-3px}.track{height:24px;position:relative;background:#f4f7f7}.track i{position:absolute;height:12px;top:6px;border-radius:2px}.track em{position:absolute;width:1px;top:0;bottom:0;background:#72898a}.bar span:last-child{white-space:nowrap}details{margin-top:6px}summary{color:#075952;cursor:pointer;font-size:13px;font-weight:bold;padding:6px 0}table{border-collapse:collapse;white-space:nowrap;width:100%;font-size:13px}th,td{padding:6px 9px;border-bottom:1px solid #d8e5df;text-align:right}th{background:#edf6f3;position:sticky;top:0}td:first-child,th:first-child{text-align:left}tr[aria-current=true]{background:#e3f1ef}.scroll{max-height:330px;overflow:auto}.hide,[hidden]{display:none!important}@container(max-width:440px){header b{font-size:16px}.tabs button{font-size:12px;min-height:39px}.read div{font-size:12px}.read strong{font-size:17px}.bar{font-size:12px;grid-template-columns:30% 1fr 27%;min-height:43px}.controls{gap:8px}footer{gap:2px}}@media print{:host{display:none}}'
].join('');
const fmt=(v,d=1)=>v==null?'—':Number(v).toLocaleString('ko-KR',{minimumFractionDigits:d,maximumFractionDigits:d}).replace('-','−');
const quarter=$('#brief-quarter');
function setup(c,id){
 const ci=c.kind==='ci',bars=c.kind==='bar',scatter=c.kind==='scatter',rows=c.rows,cols=c.cols;
 const fig=ci?document.getElementById(c.file+'-title')?.closest('figure'):Array.from(document.querySelectorAll('figure img')).filter(el=>el.getAttribute('src').split('/').pop().split('.')[0]===c.file).pop()?.closest('figure');
 if(!fig||!window.ResizeObserver)return;
 const host=node('div','bf-chart');host.id='explore-'+(id+1);
 const root=host.attachShadow({mode:'open'}),q=s=>root.querySelector(s);
 fig.before(host);
 try{
 root.innerHTML='<style>'+css+'</style><section><header><b></b><small></small></header><div class="body"><div class="tabs"></div><div class="controls"><div class="step"><button aria-label="이전 항목">‹</button><select class="point"></select><button aria-label="다음 항목">›</button></div></div><div class="read" aria-live="polite"></div><div class="plot"></div><p class="note"></p><details><summary>전체 수치 보기</summary><div class="scroll" tabindex="0"><table></table></div></details></div><footer><span></span><button class="original">원본 그림 보기</button></footer></section>';
 q('header b').textContent=c.title;q('header small').textContent=ci?'분기 비교':'그림 '+c.num+' · 직접 살펴보기';
 const picker=q('.point'),plot=q('.plot'),tabs=q('.tabs'),switcher=q('.original');
 let metric=c.default,sel=bars?0:rows.length-1,order=rows.map((_,i)=>i),zoom=false,orig=false;
 const val=(r,j)=>r[j+1],format=(r,j)=>fmt(val(r,j),cols[j][2])+(val(r,j)==null?'':cols[j][1]);
 const key=r=>ci?r[0].replace('Q','년 ')+'분기':/^\d{4}$/.test(r[0])?r[0]+'년':r[0];
 picker.setAttribute('aria-label',c.title+' 항목 선택');
 q('.note').textContent=c.note;
 if(scatter){const legend=node('div','note');legend.innerHTML='<b style="color:#3d5986">● 2000~2009년</b>　<b style="color:#006b62">● 2012~2024년</b>　<b style="color:#b94720">◆ 11월</b>';plot.before(legend)}
 q('footer span').textContent=bars?'막대를 눌러 항목을 비교하세요.':scatter?'점을 선택하면 해당 시점의 수치가 나옵니다.':'그래프를 누르거나 목록에서 선택하세요.';
 function options(){picker.replaceChildren();order.forEach(i=>picker.add(new Option(key(rows[i]),i)));picker.value=sel}
 function choose(i){
  if(i===undefined||!order.includes(i))return;
  if(ci&&quarter&&quarter.value!==rows[i][0]){quarter.value=rows[i][0];quarter.dispatchEvent(new Event('change'));return}
  sel=i;update()
 }
 picker.onchange=()=>choose(+picker.value);
 const [prev,next]=root.querySelectorAll('.step button');
 prev.onclick=()=>choose(order[order.indexOf(sel)-1]);next.onclick=()=>choose(order[order.indexOf(sel)+1]);
 const choices=ci?[0,3]:scatter?[]:cols.map((_,i)=>i);
 if(choices.length>1)for(const i of choices){
  const btn=node('button');btn.textContent=cols[i][0];btn.dataset.key=i;tabs.append(btn);btn.onclick=()=>{metric=i;sort()}
 }
 let sortMenu;
 if(bars){
  const label=node('label');label.textContent='정렬';sortMenu=node('select');['기본순','큰 값부터','작은 값부터'].forEach((s,i)=>sortMenu.add(new Option(s,i)));
  label.append(sortMenu);q('.controls').append(label);sortMenu.onchange=()=>sort()
 }
 if(scatter){
  const btn=node('button');tabs.append(btn);btn.textContent='연간 자료만 확대';
  btn.onclick=()=>{zoom=!zoom;btn.textContent=zoom?'11월 포함 전체 보기':'연간 자료만 확대';btn.setAttribute('aria-pressed',zoom);order=rows.map((_,i)=>i).filter(i=>!zoom||i<23);if(!order.includes(sel))sel=22;options();update()}
 }
 function sort(){
  if(bars){order=rows.map((_,i)=>i);if(+sortMenu.value)order.sort((i,j)=>(val(rows[j],metric)-val(rows[i],metric))*(+sortMenu.value===1?1:-1));options();plot.scrollTop=0}
  update()
 }
 const table=q('table'),head=table.createTHead().insertRow();
 ['구분',...cols.map(([label,u],j)=>(ci&&j%3?cols[j-j%3][0]+' ':'')+label+(u?' ('+u+')':''))].forEach(t=>{const th=node('th');th.textContent=t;head.append(th)});
 const tbody=table.createTBody();
 rows.forEach(r=>{const tr=tbody.insertRow();tr.insertCell().textContent=key(r);cols.forEach((col,i)=>tr.insertCell().textContent=fmt(val(r,i),col[2]))});
 function stat(title,txt,color=main){
  const el=node('div'),v=node('strong');el.textContent=title;v.textContent=txt;v.style.color=color;el.append(v);q('.read').append(el)
 }
 function update(){
  const r=rows[sel];picker.value=sel;prev.disabled=order[0]===sel;next.disabled=order.at(-1)===sel;
  root.querySelectorAll('[data-key]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.key===metric));
  Array.from(tbody.rows).forEach((tr,i)=>tr.setAttribute('aria-current',i===sel));
  q('.read').replaceChildren();
  if(ci){
   stat(key(r)+' · 격차',format(r,metric));stat('95% 동시 신뢰구간',sel?fmt(r[metric+2],2)+' ~ '+fmt(r[metric+3],2)+'%p':'기준점',blue)
  }else if(scatter){stat(key(r)+' · 수출',format(r,0));stat('고용',format(r,1),blue)}
  else{
   stat(key(r)+' · '+cols[metric][0],format(r,metric),val(r,metric)<0?neg:main);
   if(bars&&cols.length>1){const j=metric===0?1:0;stat(cols[j][0],format(r,j),blue)}
   else if(bars){stat('현재 정렬 순서',(order.indexOf(sel)+1)+' / '+rows.length,blue)}
   else if(sel>0){const before=rows[sel-1];stat(key(before),format(before,metric),blue);
    if(val(before,metric)!=null&&val(r,metric)!=null){const delta=val(r,metric)-val(before,metric);stat('직전 관측값과 차이',(delta>0?'+':'')+fmt(delta,cols[metric][2])+(cols[metric][1]==='%'?'%p':cols[metric][1]),delta<0?neg:main)}
   }
  }
  if(!orig)draw()
 }
 function draw(){
  if(bars){
   const a=rows.map(r=>val(r,metric)),lo=Math.min(0,...a),hi=Math.max(0,...a),pct=v=>100*(v-lo)/(hi-lo||1);
   plot.classList.add('bars');
   if(plot.dataset.order!==metric+'-'+sortMenu.value){
    plot.dataset.order=metric+'-'+sortMenu.value;plot.replaceChildren();
    order.forEach(i=>{
     const btn=node('button','bar'),v=a[i],t=node('span'),track=node('span','track'),fill=node('i'),base=node('em'),value=node('span');
     t.textContent=key(rows[i]);value.textContent=fmt(v,cols[metric][2])+(cols[metric][1]==='만 원'?'':cols[metric][1]);value.style.color=v<0?neg:main;
     base.style.left=pct(0)+'%';fill.style.left=Math.min(pct(0),pct(v))+'%';fill.style.width=Math.abs(pct(v)-pct(0))+'%';fill.style.background=v<0?neg:main;
     track.append(fill,base);btn.append(t,track,value);btn.dataset.i=i;btn.onclick=()=>choose(i);plot.append(btn)
    })
   }
   for(const btn of plot.children)btn.setAttribute('aria-pressed',+btn.dataset.i===sel);
   const chosen=plot.children[order.indexOf(sel)];
   if(root.activeElement===picker||root.activeElement===next||root.activeElement===prev){
    const b=chosen.getBoundingClientRect(),c=plot.getBoundingClientRect();if(b.top<c.top||b.bottom>c.bottom)plot.scrollTop+=b.top-c.top-75
   }
   q('footer span').textContent='단위 '+cols[metric][1]+' · 막대를 눌러 비교하세요.';plot.setAttribute('aria-label','단위 '+cols[metric][1]);return
  }
  const w=plot.clientWidth;if(w<100)return;
  const h=275,L=cols[metric][1]==='억 달러'?54:44,R=w-20,T=36,B=h-44;
  const values=order.flatMap(i=>scatter?[rows[i][2]]:ci?rows[i].slice(1):[val(rows[i],metric)]).filter(v=>v!=null);
  let lo=Math.min(...values),hi=Math.max(...values);
  if(ci){lo=-Math.max(...config.flatMap(t=>t.rows.flatMap(a=>a.slice(1))).map(Math.abs));hi=-lo}if(ci||scatter){lo=Math.min(0,lo);hi=Math.max(0,hi)}
  const pad=(hi-lo||1)*.09;lo-=pad;hi+=pad;
  if(!ci&&!scatter&&Math.min(...values)>=0)lo=Math.max(0,lo);
  const Y=v=>B-(v-lo)*(B-T)/(hi-lo);
  let xmin=0,xmax=rows.length-1;
  if(scatter){xmin=Math.min(...order.map(i=>rows[i][1]))-6;xmax=Math.max(...order.map(i=>rows[i][1]))+6}
  const X=v=>L+(v-xmin)*(R-L)/(xmax-xmin);
  let markup='';
  function line(x,y,a,b,c='#d5e3e1',width=1){markup+='<path d="M'+x+' '+y+'L'+a+' '+b+'" fill="none" stroke="'+c+'" stroke-width="'+width+'"/>'}
  function label(x,y,t,anchor='middle',c=gray,size=11){markup+='<text x="'+x+'" y="'+y+'" text-anchor="'+anchor+'" fill="'+c+'" font-size="'+size+'">'+t+'</text>'}
  const digits=scatter?1:Math.min(cols[metric][2],hi-lo<.2?3:hi-lo<10?2:1);
  for(let j=0;j<=4;j++){const v=lo+(hi-lo)*j/4;line(L,Y(v),R,Y(v));label(L-6,Y(v)+4,fmt(v,digits),'end')}
  if(lo<0&&hi>0)line(L,Y(0),R,Y(0),'#8da2aa',1.3);
  label(1,17,scatter?'고용 증가율 (%)':cols[metric][0]+(cols[metric][1]?' ('+cols[metric][1]+')':''),'start',ink,12);
  if(scatter){
   for(let k=0;k<=(zoom?2:3);k++){const v=xmin+(xmax-xmin)*k/(zoom?2:3);label(X(v),B+19,fmt(v,0),k===0?'start':k===(zoom?2:3)?'end':'middle')}
   label((R+L)/2,h-3,'수출 증가율 (%)');
   for(const [begin,end,c] of [[0,10,blue],[10,23,main]]){
    const g=rows.slice(begin,end),a=g.reduce((s,r)=>s+r[1],0)/g.length,b=g.reduce((s,r)=>s+r[2],0)/g.length;
    const slope=g.reduce((s,r)=>s+(r[1]-a)*(r[2]-b),0)/g.reduce((s,r)=>s+(r[1]-a)**2,0);
    const xx=g.map(r=>r[1]),l=Math.min(...xx),u=Math.max(...xx);line(X(l),Y(b+(l-a)*slope),X(u),Y(b+(u-a)*slope),c,2)
   }
   for(const i of [...order.filter(i=>i!==sel),sel]){
    const r=rows[i],x=X(r[1]),y=Y(r[2]),c=i<10?blue:i<23?main:neg;
    markup+='<g data-i="'+i+'" transform="translate('+x+' '+y+')" fill="'+c+'" stroke="white"><title>'+key(r)+'</title>'+(i===sel?'<circle r="10" stroke="'+ink+'" fill="none" stroke-width="2"/>':'')+(i>=23?'<rect width="12" height="12" x="-6" y="-6" transform="rotate(45)"/>':'<circle r="5"/>')+'</g>'
   }
   label(R,17,key(rows[sel]),'end',neg,12);
  }else{
   const col=ci&&metric?blue:main;
   line(X(sel),T,X(sel),B,'#83bcb4',2);
   let last=null;
   rows.forEach((r,i)=>{
    const v=val(r,metric);if(v==null){last=null;return}
    const x=X(i),y=Y(v);
    if(last)line(...last,x,y,col,2.3);last=[x,y];
    if(ci&&i){const l=Y(r[metric+2]),u=Y(r[metric+3]);line(x,l,x,u,col,1.5);for(const t of [l,u])line(x-5,t,x+5,t,col,1.5)}
    markup+='<circle cx="'+x+'" cy="'+y+'" r="'+(i===sel?6:3.6)+'" stroke="white" stroke-width="1.4" fill="'+(i===sel?neg:col)+'"/>'
   });
   const count=Math.min(rows.length-1,Math.max(2,Math.floor((R-L)/(ci||rows[0][0].length>5?82:58))));
   for(let j=0;j<=count;j++){const i=Math.round(j*(rows.length-1)/count);label(X(i),B+19,rows[i][0],j===count?'end':'middle')}
   label(w-2,17,rows[sel][0],'end',neg,12)
  }
  plot.innerHTML='<svg role="img" width="'+w+'" height="'+h+'" aria-label="'+c.title+' · 아래 전체 수치 표 참조">'+markup+'</svg>';
  function point(e){const x=e.clientX-plot.getBoundingClientRect().left;if(scatter){const g=e.target.closest('[data-i]');if(g)choose(+g.dataset.i)}else{const i=Math.max(0,Math.min(rows.length-1,Math.round((x-L)*(rows.length-1)/(R-L))));if(i!==sel)choose(i)}}
  plot.onclick=point;plot.onpointermove=e=>{if(!scatter&&e.pointerType==='mouse'&&!e.buttons)point(e)}
 }
 switcher.onclick=()=>{orig=!orig;fig.classList.toggle('bf-static',!orig);q('.body').hidden=orig;switcher.textContent=orig?'그래프로 돌아가기':'원본 그림 보기';q('footer span').hidden=orig;if(!orig)update()};
 if(ci){quarter.addEventListener('change',()=>{sel=quarter.selectedIndex;update()});sel=quarter.selectedIndex}
 options();update();fig.classList.add('bf-static');
 if(!bars)new ResizeObserver(()=>{if(!orig)draw()}).observe(host);
 }catch(e){host.remove();fig.classList.remove('bf-static');console.error(e)}
}
config.forEach(setup);
const hero=$('main>.hero');
if(hero&&document.querySelectorAll('.bf-chart').length===config.length){
 const nav=node('nav','bf-nav wrap');nav.setAttribute('aria-label','인터랙티브 그래프 바로가기');
 nav.innerHTML='<b>그래프 둘러보기</b>';
 config.forEach((c,i)=>{const a=node('a');a.href='#explore-'+(i+1);a.textContent=c.title;nav.append(a)});
 hero.after(nav);
 if(/^#explore-[123]$/.test(location.hash))requestAnimationFrame(()=>$(location.hash)?.scrollIntoView())
}
})();
