// Small tools for the guides. Nothing typed here leaves the reader's phone.
const $=(q,r=document)=>r.querySelector(q),$$=(q,r=document)=>[...r.querySelectorAll(q)];
const ind=n=>Math.round(n).toLocaleString('en-IN');
const lakh=n=>{const a=Math.abs(n);return a>=1e7?'₹'+(a/1e7).toFixed(2)+' crore':a>=1e5?'₹'+(a/1e5).toFixed(1)+' lakh':'₹'+ind(a)};
const D=JSON.parse($('#data')?.textContent||'{}');
const toast=t=>{let e=$('.toast');if(!e){e=document.createElement('div');e.className='toast';e.setAttribute('role','status');document.body.append(e)}e.textContent=t;requestAnimationFrame(()=>e.classList.add('on'));clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),2200)};
const copy=async t=>{try{await navigator.clipboard.writeText(t);toast('Copied')}catch{toast('Press and hold the text to copy it')}};
// home: the trade table, by year, in crore or by the kilo
if(D.spices){let y=$('#hy [aria-pressed=true]').dataset.y,m=0;
  const draw=()=>{const v=D.spices.map(s=>{const [a,at,b,bt]=s.y[y];return m?[a*1e4/at,b==null?null:b*1e4/bt]:[a,b]}),big=Math.max(...v.map(r=>r[0])),bd=Math.max(...v.map(r=>r[1]==null?0:Math.abs(r[1]-r[0])));
    $$('.trade tbody tr').forEach((tr,i)=>{const [a,b]=v[i],t=$$('td',tr);t[0].style.setProperty('--w',(a/big).toFixed(3));$('span',t[0]).textContent=ind(a);t[1].textContent=b==null?'–':ind(b);
      const d=b==null?null:b-a;t[2].textContent=d==null?'–':(d<0?'−':'+')+ind(Math.abs(d));t[2].className=d==null?'':d<0?'x':'k';t[2].style.setProperty('--a',d==null?0:Math.min(.5,.07+Math.abs(d)/bd*.42).toFixed(2))});
    $$('#hy button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.y===y));$$('#hm button').forEach((b,i)=>b.setAttribute('aria-pressed',i===m))};
  $$('#hy button').forEach(b=>b.onclick=()=>{y=b.dataset.y;draw()});$$('#hm button').forEach((b,i)=>b.onclick=()=>{m=i;draw()});
  $('#all15').onclick=e=>{$('.trade').classList.add('full');e.target.remove()};draw()}
// guide: steps remember their ticks on this phone
$$('.steps input').forEach((c,i)=>{const k='steps-'+location.pathname+i;try{c.checked=localStorage[k]==='1'}catch{}c.onchange=()=>{try{localStorage[k]=c.checked?'1':'0'}catch{}}});
// guide: first message
const M=$('#msg');
if(M){
  const esc=s=>s.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
  const T=f=>`Hello ${f('to','buyer’s name')},\n\nI saw that you import black pepper. We supply whole Indian black pepper, bulk density ${f('den','500')} g/l, moisture under ${f('moi','12')}%.\n\nI can send a ${f('gram','200')} g sample with a lab report from that same lot.\n\nWhich limits and pack size do you work with? I will quote only what we can meet.\n\n${f('me','your name, company, registration number')}`;
  const val=n=>M.elements[n].value.trim(),plain=()=>T((n,d)=>val(n)||`[${d}]`);
  const run=()=>$('#letter').innerHTML=T((n,d)=>val(n)?esc(val(n)):`<mark>${d}</mark>`);
  M.oninput=run;M.onsubmit=e=>e.preventDefault();run();
  $('#m-copy').onclick=()=>copy(plain());$('#m-wa').onclick=()=>window.open('https://wa.me/?text='+encodeURIComponent(plain()),'_blank','noopener');
}
const Q=$('#q-copy');if(Q)Q.onclick=()=>copy($$('.ask li').map((l,i)=>`${i+1}. ${l.textContent}`).join('\n'));

// Guided lesson: steps, charts and tables. Nothing typed here leaves the reader's phone.
if($('.step')){
const st=$$('.step'),cover=$('.cover'),N=st.length,bar=$('.go-bar'),dlg=$('.steps-all'),atop=$('.app-top'),FAC=D.fac;
let at=-1,draw=()=>{};const KEY=(D.key||'pepper')+'-',names=st.map(s=>s.dataset.name);
const store=(k,v)=>{try{if(v===undefined)return localStorage[KEY+k];localStorage[KEY+k]=v}catch{}};
const show=(n,push=true)=>{const was=at;at=Math.max(-1,Math.min(N-1,n));document.body.classList.remove('all');
  cover.hidden=at>=0;$('.end').hidden=true;bar.hidden=at<0;atop.hidden=at<0;st.forEach((s,i)=>{s.classList.toggle('on',i===at);s.classList.toggle('fwd',i===at&&at>was&&was>=0);s.classList.toggle('bwd',i===at&&at<was)});const nt=at>=0&&st[at].classList.contains('dark');atop.classList.toggle('night',nt);bar.classList.toggle('night',nt);$('b',atop).textContent=names[at]||'';$('.ls',atop).textContent=`${at+1}/${N}`;$('meta[name=theme-color]').content=at<0||nt?'#0C0806':'#F7F2E6';
  $$('.prog').forEach(p=>$$('i',p).forEach((e,i)=>e.classList.toggle('d',i<=at)));$('.list',bar).textContent=`${at+1} of ${N}`;
  $('.next',bar).innerHTML=at<N-1?`<small>Next</small>${names[at+1]}`:'Finish';
  $$('.s',dlg).forEach((b,i)=>b.toggleAttribute('aria-current',i===at)||(i===at&&b.setAttribute('aria-current','step')));
  if(push)history.pushState({n:at},'',at<0?location.pathname:'#'+(at+1));
  scrollTo({top:0,behavior:'instant'});if(at>=0){$('h2',st[at]).focus({preventScroll:true});store('at',at);draw()}};
const end=(push=true)=>{$('.end').hidden=false;if(innerWidth>899)return $('.end').scrollIntoView({behavior:'smooth'});at=N-1;cover.hidden=bar.hidden=true;atop.hidden=false;st.forEach(s=>s.classList.remove('on'));atop.classList.add('night');$('b',atop).textContent='Finished';$('.ls',atop).textContent='Steps';$('meta[name=theme-color]').content='#0C0806';if(push)history.pushState({n:'end'},'','#end');scrollTo({top:0,behavior:'instant'})};
$('.next',bar).onclick=()=>at<N-1?show(at+1):end();$('.back',bar).onclick=()=>show(at-1);
$('.bk',atop).onclick=()=>show($('.end').hidden?at-1:at);$('.ls',atop).onclick=$('.list',bar).onclick=()=>dlg.showModal();$('.close',dlg).onclick=()=>dlg.close();dlg.onclick=e=>{if(e.target===dlg)dlg.close()};
$$('.s',dlg).forEach((b,i)=>b.onclick=()=>{dlg.close();show(i)});
$('.onepage',dlg).onclick=()=>{dlg.close();document.body.classList.add('all');cover.hidden=false;bar.hidden=atop.hidden=true;$('.end').hidden=false;history.pushState({n:'all'},'','#all');scrollTo(0,0);draw()};
$$('[data-start]').forEach(b=>b.onclick=()=>show(+b.dataset.start));
addEventListener('popstate',()=>fromHash());
addEventListener('keydown',e=>{if(at<0||dlg.open||/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))return;if(e.key==='ArrowRight'&&at<N-1)show(at+1);if(e.key==='ArrowLeft')show(at-1)});
const fromHash=()=>{const h=location.hash.slice(1);if(h==='end'){show(N-1,false);return end(false)}if(h==='all')return $('.onepage',dlg).click();show(h?(parseInt(h)||0)-1:-1,false)};
const last=+store('at');if(last>0&&last<N){const b=$('.resume');b.hidden=false;b.textContent=`Go on from step ${last+1}`;b.onclick=()=>show(last)}

// pepper only, from here to the end of this block
if($('#gapc')){
// 1. the gap: two lines, and the space between them
const Y=D.years;let yi=Y.length-1;
draw=()=>{const box=$('#gapc');if(!box||!box.offsetWidth)return;const W=box.offsetWidth,H=innerWidth<900?Math.min(270,Math.max(210,innerHeight-540)):Math.min(400,Math.max(280,W*.72)),L=8,R=8,T=34,B=26,max=50000;
  const x=i=>L+22+i*(W-L-R-44)/(Y.length-1),y=v=>H-B-v/max*(H-T-B),line=k=>Y.map((d,i)=>`${i?'L':'M'}${x(i).toFixed(1)} ${y(d[k]).toFixed(1)}`).join('');
  const area=line(1)+Y.map((d,i)=>[x(i),y(d[2])]).reverse().map(p=>`L${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('')+'Z',d=Y[yi];
  const first=!box.firstChild;
  box.innerHTML=`<svg viewBox="0 0 ${W} ${H}" height="${H}" role="img" aria-label="Pepper bought and sold by India, 2021-22 to 2025-26. Bought is higher every year.">
  <defs><pattern id="hs" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="7" height="7" fill="#C2412D" opacity=".09"/><rect width="1.6" height="7" fill="#C2412D" opacity=".3"/></pattern></defs>
  ${[0,20000,40000].map(v=>`<line x1="${L}" x2="${W-R}" y1="${y(v)}" y2="${y(v)}" stroke="#26402F" stroke-opacity=".3" stroke-dasharray="1 4" stroke-linecap="round"/>`).join('')}
  <path class="fill" d="${area}" fill="url(#hs)"/>
  <line x1="${x(yi)}" x2="${x(yi)}" y1="${y(d[1])}" y2="${y(d[2])}" stroke="#1E2A22" stroke-width="2" stroke-dasharray="2 4" stroke-linecap="round"/>
  <path ${first?'class="draw" pathLength="1"':''} d="${line(1)}" fill="none" stroke="#C2412D" stroke-width="3.5" stroke-linejoin="round"/><path ${first?'class="draw" pathLength="1"':''} d="${line(2)}" fill="none" stroke="#2A8054" stroke-width="3.5" stroke-linejoin="round"/>
  ${Y.map((e,i)=>[1,2].map(k=>`<circle cx="${x(i)}" cy="${y(e[k])}" r="${i===yi?7:4.5}" fill="${k===1?'#C2412D':'#2A8054'}" stroke="#F7F2E6" stroke-width="2"/>`).join('')).join('')}
  <text x="${x(yi)}" y="${y(d[1])-14}" text-anchor="middle" font-size="${innerWidth<900?14:17}" fill="#1E2A22" stroke="${innerWidth<900?'#FFFDF8':'#F7F2E6'}" stroke-width="5" paint-order="stroke" stroke-linejoin="round">${ind(d[1])}</text><text x="${x(yi)}" y="${y(d[2])+25}" text-anchor="middle" font-size="${innerWidth<900?14:17}" fill="#1E2A22" stroke="${innerWidth<900?'#FFFDF8':'#F7F2E6'}" stroke-width="5" paint-order="stroke" stroke-linejoin="round">${ind(d[2])}</text></svg>`;
  $('#gap-read').innerHTML=`In ${d[0]} India bought <b>${ind(d[1])}</b> tonnes and sold <b>${ind(d[2])}</b>. The gap: <b>${ind(d[1]-d[2])} tonnes</b>.`;
  $$('.yr button').forEach((b,i)=>b.setAttribute('aria-pressed',i===yi));
  $('#gapc svg').onpointerdown=$('#gapc svg').onpointermove=e=>{if(e.type==='pointermove'&&e.pointerType==='touch')return;const r=box.getBoundingClientRect(),n=Math.max(0,Math.min(Y.length-1,Math.round((e.clientX-r.left-L-22)/((W-L-R-44)/(Y.length-1)))));if(n!==yi){yi=n;draw()}}};
$$('.yr button').forEach((b,i)=>b.onclick=()=>{yi=i;draw()});
let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(draw,120)});

// 2 to 6. one order that follows the reader
const E=$('#order').elements,v=n=>Math.max(0,parseFloat(E[n].value)||0),low=Math.min(...Object.values(D.buyers));
const the=c=>/^(UAE|United|Neth)/.test(c)?'the '+c:c,sgn=n=>(n<0?'−':'+')+Math.abs(n);
let who=store('who')in D.buyers?store('who'):'Germany',own=false;
const pick=c=>{who=c;own=false;store('who',c);E.sell.value=Math.round(D.buyers[c]*D.rate);run()};
const run=()=>{
  $$('tr.pickable').forEach(r=>{const on=r.dataset.c===who;r.classList.toggle('sel',on);$('.pick',r).setAttribute('aria-pressed',on)});
  const ex=(D.buyers[who]-low)*D.rate*1e4;
  $('#who-say').innerHTML=ex>0?`On 10,000 kilos, ${the(who)} pays <b>${lakh(ex)} more</b> than the UAE, on average.`:`The UAE pays the least of these nine. On 10,000 kilos, France pays <b>${lakh((D.buyers.France-low)*D.rate*1e4)} more</b>.`;
  $('#o-who').textContent=own?'your own selling price':`${the(who)}, at its average price`;
  const kg=v('kg'),sale=v('sell')*kg,buy=v('buy')*kg,work=v('work')*kg,ship=v('ship'),f=E.fail.checked,got=f?0:sale,left=got-buy-work-ship,loss=left<0;
  $('#o-n').textContent=(loss?'You lose ':'You keep ')+lakh(left);$('#o-n').classList.toggle('loss',loss);
  const lo=Math.min(0,left),hi=Math.max(got,1,left),sp=(hi-lo)||1,X=n=>(n-lo)/sp*(innerWidth<600?50:66);
  const row=(id,a,b,t)=>{const r=$('#w-'+id),l=X(Math.min(a,b)),w=Math.abs(X(a)-X(b));$('i',r).style.left=l+'%';$('i',r).style.width=w+'%';$('em',r).style.left=`calc(${l+w}% + 8px)`;$('em',r).textContent=t};
  row('in',0,got,lakh(got));let c=got;row('buy',c,c-buy,'−'+lakh(buy));c-=buy;row('work',c,c-work,'−'+lakh(work));c-=work;row('ship',c,c-ship,'−'+lakh(ship));row('left',0,left,lakh(left));
  $('#w-left').classList.toggle('loss',loss);$('#w-left span').textContent=loss?'You lose':'You keep';
  const most=kg?v('sell')-v('work')-ship/kg:0;
  $('#o-m').textContent=!kg?'Type how many kilos you want to sell.':f?'The load is destroyed, the buyer pays nothing, and nothing is insured. The lab test comes before the ship.':most>0?`Pay more than ₹${ind(most)} a kilo for the pepper, and this order loses money.`:'At this selling price, the other costs alone are more than the sale.';
  // every price at a glance
  const base=Math.round(v('buy')/100)*100||700,rows=[-200,-100,0,100,200].map(d=>Math.max(100,base+d));
  $$('#mx tbody tr').forEach((tr,i)=>{const p=rows[i];$('th',tr).textContent='₹'+ind(p);$$('td',tr).forEach((td,j)=>{const cn=D.mx[j],n=((Math.round(D.buyers[cn]*D.rate)-p-v('work'))*kg-ship)/1e5,r=Math.round(n);td.textContent=r===0?'0':sgn(r);td.className=(r<0?'x':r>0?'k':'')+(cn===who&&!own&&i===2?' me':'');td.style.setProperty('--a',Math.min(.55,.08+Math.abs(n)/90).toFixed(2))})});
  $('#mx-c').textContent=`₹ lakh kept (+) or lost (−) on ${ind(kg)} kilos, with your costs from step 5.`};
$$('tr.pickable').forEach(r=>r.onclick=()=>pick(r.dataset.c));
$('#order').addEventListener('input',e=>{if(e.target.name==='sell')own=true;run()});$('#order').onsubmit=e=>e.preventDefault();
E.sell.value=Math.round(D.buyers[who]*D.rate);run();
// 4. sample readings, judged inside the table
$$('.smp input').forEach(i=>i.oninput=()=>{const t=$('.tag',i.closest('tr')),x=parseFloat(i.value),k=i.name;
  const no=isNaN(x)?null:{density:x<500,moist:x>12,dust:x>10,light:x>2}[k];
  t.className='tag'+(no===null?'':no?' no':' ok');t.textContent=no===null?'Waiting':no?({density:'✕ Too light',moist:'✕ Too wet',dust:'✕ Too dirty',light:'✕ Too many'}[k]):'✓ Fine';
  const all=$$('.smp .tag'),bad=all.filter(e=>e.classList.contains('no')).length,ok=all.filter(e=>e.classList.contains('ok')).length;
  $('#smp-say').textContent=bad?`${bad} of 4 would worry a buyer. Ask for a better lot, or clean and dry this one.`:ok===4?'All four are where buyers in Europe usually want them. Now send it to the lab.':`${ok} of 4 checked. Keep going.`});
}
fromHash();
}

// Cinnamon guide only. Nothing typed here leaves the reader's phone.
if($('#pair')){
// 1. spot the real one
$$('#pair button').forEach(b=>b.onclick=()=>{$('#pair').classList.add('done');const ok=b.classList.contains('real');$('#pair-say').innerHTML=ok?'<b>Yes.</b> Many thin layers, rolled together. That is true cinnamon. The other is cassia.':'<b>That is cassia.</b> One thick bark around a hollow tube. The other one is true cinnamon.'});
// 2. prices
const rows=$$('tr.pickable'),say=(r)=>{rows.forEach(x=>{const on=x===r;x.classList.toggle('sel',on);$('.pick',x).setAttribute('aria-pressed',on)});const p=+r.dataset.p;$('#src-say').innerHTML=p===D.real?`A kilo of real cinnamon costs as much as <b>${(D.real/D.cassia).toFixed(1)} kilos</b> of cassia from Vietnam.`:`For the price of one kilo from Sri Lanka, you get <b>${(D.real/p).toFixed(1)} kilos</b> of this.`};
rows.forEach(r=>r.onclick=()=>say(r));say(rows.find(r=>+r.dataset.p===D.cassia));
// 3. a hundred sticks
const yr=$$('#yrs button'),year=i=>{const d=D.years[i],c=Math.round(d[2]/(d[1]+d[2])*100);$$('.hundred i').forEach((e,n)=>e.classList.toggle('t',n>=c));$('.hundred').setAttribute('aria-label',`${c} of 100 sticks are cassia`);yr.forEach((b,n)=>b.setAttribute('aria-pressed',n===i));$('#hun-say').innerHTML=`In ${d[0]}: <b>${ind(d[2])}</b> tonnes of cassia, <b>${ind(d[1])}</b> of true cinnamon. That is <b>${c} in every 100</b>.`};
yr.forEach((b,i)=>b.onclick=()=>year(i));year(D.years.length-1);
// 5. look, then the lab number
const lk=$$('.look tbody tr');lk.forEach(tr=>$$('button',tr).forEach(b=>b.onclick=()=>{$$('button',tr).forEach(x=>x.setAttribute('aria-pressed',x===b));
  const a=lk.map(t=>$$('button',t).findIndex(x=>x.getAttribute('aria-pressed')==='true')),n=a.filter(x=>x>=0).length,c=a.filter(x=>x===1).length;
  $('#look-say').textContent=n<4?`${n} of 4 checked. Keep going.`:c===0?'All four point to true cinnamon.':c===4?'All four point to cassia.':a[0]===1?'Mixed signs, but the end of the stick says cassia. Send it to a lab.':'Mixed signs. Do not guess, send it to a lab.'}));
$('#cou').oninput=e=>{const x=parseFloat(e.target.value),t=$('#cou-t');t.className='tag'+(isNaN(x)?'':x<=.3?' ok':' no');t.textContent=isNaN(x)?'Waiting':x<=.3?'✓ Within the limit':'✕ Over the limit'};$$('.pow').forEach(f=>f.onsubmit=e=>e.preventDefault());
// 6. what one word costs
const F=$('#mix').elements,v=n=>Math.max(0,parseFloat(F[n].value)||0),cost=()=>{const kg=v('kg'),p=v('paid'),w=v('worth'),s=v('share')/100,paid=kg*p,worth=kg*((1-s)*p+s*w),gone=paid-worth,big=Math.max(paid,worth,1);
  $('#share-o').textContent=Math.round(s*100)+'%';$('#mix-n').textContent=gone>0?'You lose '+lakh(gone):gone<0?'Check your prices':'You lose nothing';$('#mix-n').classList.toggle('loss',gone!==0);
  $('#mix-m').textContent=!kg?'Type how many kilos you want to buy.':gone<0?'Here the cassia price is higher than the cinnamon price.':gone===0?'You got what you paid for.':`You paid for ${ind(kg)} kilos of cinnamon. ${s===1?'All':ind(kg*s)} of them are cassia.`;
  [['pa',paid],['wo',worth]].forEach(([c,n])=>{$(`.two-bars .${c} i`).style.width=n/big*58+'%';$(`.two-bars .${c} b`).textContent=lakh(n)});
  $$('#loss tbody tr').forEach(tr=>$$('td',tr).forEach(td=>{const g=+tr.dataset.kg*td.dataset.s*Math.max(0,p-w);td.textContent=g?'−⁠'+lakh(g):'0';td.style.setProperty('--a',g?Math.min(.5,.06+Math.log10(1+g/2e4)*.17).toFixed(2):0)}))};
$('#mix').oninput=cost;$('#mix').onsubmit=e=>e.preventDefault();cost();
// 8. the order, in words
const M=$('#cmsg'),esc=s=>s.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const T=f=>`Hello ${f('to','seller’s name')},\n\nPlease quote for ${f('kg','10,000')} kilos of true cinnamon, Cinnamomum verum (also called Cinnamomum zeylanicum), whole sticks, grown in ${f('from','Sri Lanka')}. Not cassia.\n\nCoumarin must be 0.3% or less by weight, dry, in a lab report on this same lot.\n\nPlease send ${f('gram','200')} g first. We will both keep a sealed half.\n\nIf the load tests as cassia, I can refuse it, and you pay the cost of sending it back. Do you agree?\n\n${f('me','your name and company')}`;
const val=n=>M.elements[n].value.trim(),plain=()=>T((n,d)=>val(n)||`[${d}]`),put=()=>$('#letter').innerHTML=T((n,d)=>val(n)?esc(val(n)):`<mark>${d}</mark>`);
M.oninput=put;M.onsubmit=e=>e.preventDefault();put();$('#m-copy').onclick=()=>copy(plain());$('#m-wa').onclick=()=>window.open('https://wa.me/?text='+encodeURIComponent(plain()),'_blank','noopener');
}

// Shared tools for the kiwi, clove, coconut, haldi and hing guides. Nothing typed here leaves the reader's phone.
const press=(bs,b)=>bs.forEach(x=>x.setAttribute('aria-pressed',x===b));
// tap an answer, read why
$$('.quiz').forEach(q=>{const bs=$$('button',q),say=q.parentElement.querySelector('.quiz-say');bs.forEach(b=>b.onclick=()=>{press(bs,b);q.classList.add('done');b.classList.add(b.dataset.ok?'yes':'not');say.innerHTML=(b.dataset.ok?'<b>Yes.</b> ':'<b>Not this one.</b> ')+b.dataset.say})});
// tap a row, read the comparison
$$('table.picks').forEach(t=>{const rs=$$('tr[data-say]',t),say=$('#'+t.dataset.out),go=r=>{rs.forEach(x=>{x.classList.toggle('sel',x===r);$('.pick',x).setAttribute('aria-pressed',x===r)});say.innerHTML=r.dataset.say};rs.forEach(r=>r.onclick=()=>go(r));go(rs[+t.dataset.at||0])});
// columns by year
$$('.cols').forEach(c=>{const bs=$$('button',c),say=$('#'+c.dataset.out),go=b=>{press(bs,b);say.innerHTML=b.dataset.say};bs.forEach(b=>b.onclick=()=>go(b));go(bs[bs.length-1])});
// a number against a limit
$$('tr[data-max],tr[data-min]').forEach(r=>{const i=$('input',r),t=$('.tag',r),out=$('#'+r.closest('table').dataset.out),all=$$('.tag',r.closest('table'));i.oninput=()=>{const x=parseFloat(i.value),no=x>+(r.dataset.max||1/0)||x<+(r.dataset.min||-1/0);t.className='tag'+(isNaN(x)?'':no?' no':' ok');t.textContent=isNaN(x)?'Waiting':no?'✕ '+(x>+(r.dataset.max||1/0)?'Too high':'Too low'):'✓ Fine';
  const bad=all.filter(e=>e.classList.contains('no')).length,ok=all.filter(e=>e.classList.contains('ok')).length;out.textContent=bad?`${bad} of ${all.length} outside the limit.`:ok===all.length?'Every number is inside the limit.':`${ok} of ${all.length} checked.`}});
// one sum, as big as the reader's own numbers
const SUMS={
  name:v=>{const more=v.kg*(v.own-v.plain),cost=v.classes*4500+v.extra,y1=more-cost;return[y1>0?'The name adds '+lakh(y1):'The name costs you '+lakh(-y1),y1<=0,more>0?`In the first year. From then on, about ${lakh(more)} a year, if the price holds.`:'Your two prices are the same, so the name is not earning yet.',[['The name brings',Math.max(0,more)],['It costs',cost]]]},
  second:v=>{const q=v.share/100,rush=Math.max(0,v.p3-v.p1),prem=v.kg*q*(v.p2-v.p1),one=v.kg*rush,two=v.kg*(1-q)*Math.max(0,v.p3-v.p1)+prem,save=one-two;return[q===0?'You have one seller':save>0?'The second one saves '+lakh(save):'No saving this time',q===0||save<=0,q===0?'Move the slider. Give some of your order to a second seller.':prem>0?`If the first one stops all year. In a normal year, the second one costs you ${lakh(prem)} more.`:'If the first one stops all year. And in a normal year, the second one costs you nothing extra.',[['Extra, with two',Math.max(0,two)],['Extra, with one',one]]]},
  waste:v=>{const left=v.kg*(v.p1-v.p2-v.p3),dump=v.kg*v.p0,all=left+dump;return[all>0?'Better off by '+lakh(all):'Not worth it yet',all<=0,all>0?(left>0?`Each month. ${lakh(left)} from the buyer after your costs, and ${lakh(dump)} you no longer pay to throw it away.`:'Each month. The buyer’s money does not cover your costs, but you save more by not paying to throw it away.'):'Your costs are higher than the price. Find a nearer buyer, or a job where it needs less cleaning.',[['From a buyer',Math.max(0,left)],['You pay now',dump]]]},
  paper:v=>{const more=v.kg*(v.p2-v.p1),cost=v.test+v.kg*v.clean,all=more-cost;return[all>0?'The paper earns '+lakh(all):all<0?'The paper costs you '+lakh(-all):'It pays for itself',all<=0,all>0?'For this lot, after the tests and the cleaning.':v.p2-v.p1>v.clean?`It starts to pay from about ${ind(Math.floor(v.test/(v.p2-v.p1-v.clean))+1)} kilos in one lot.`:'The better price does not cover the cleaning yet. Ask another buyer what they would pay with a report.',[['It brings',Math.max(0,more)],['It costs',cost]]]},
  check:v=>{const lose=v.kg*(v.price+v.back),per=lose?v.test/lose*100:0;return[lose>v.test?'At risk: '+lakh(lose):'A very small lot',lose<=v.test,!lose?'Type your kilos and your price.':lose>v.test?`If nobody checks and the lot fails. The test costs ₹${per<10?per.toFixed(2):ind(per)} for every ₹100 at risk.`:'Here the test costs more than the lot. Ask the maker for the report of that batch.',[['You could lose',lose],['The test',v.test]]]}};
$$('form.sum').forEach(f=>{const out=f.closest('.show'),go=()=>{const v={};[...f.elements].forEach(e=>{if(e.name)v[e.name]=Math.max(0,parseFloat(e.value)||0)});$$('output',f).forEach(o=>o.textContent=ind(v[o.htmlFor[0]]||0)+(o.dataset.u||''));const[n,loss,t,bars]=SUMS[f.dataset.sum](v),big=Math.max(1,...bars.map(b=>b[1]));
  const h=$('.bigline',out);h.textContent=n;h.classList.toggle('loss',!!loss);$('.sum-say',out).textContent=t;$$('.sum-bars>div',out).forEach((d,i)=>{const b=bars[i];d.hidden=!b;if(b){$('span',d).textContent=b[0];$('i',d).style.width=b[1]/big*62+'%';$('b',d).textContent=b[2]||lakh(b[1])}})};f.oninput=go;f.onsubmit=e=>e.preventDefault();go()});
// kiwi: an orchard of boys and girls
if($('#field')){const s=$('#plants'),go=()=>{const n=+s.value,b=Math.round(n/6);$$('#field i').forEach((e,i)=>{e.hidden=i>=n;e.classList.toggle('b',i<n&&i%6===(i/6|0)%6)});$('#plants-o').textContent=n;$('#field-say').innerHTML=`<b>${b}</b> boys, <b>${n-b}</b> girls. ${b} plants that will never give one fruit.`};s.oninput=go;go()}
// the message, in the reader's own words
if(D.msg&&$('#kmsg')){const F=$('#kmsg'),esc=s=>s.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c])),fill=f=>D.msg.replace(/\{(\w+)\|([^}]*)\}/g,(_,n,d)=>f(F.elements[n]?.value.trim(),d)),plain=()=>fill((v,d)=>v||`[${d}]`),put=()=>$('#letter').innerHTML=fill((v,d)=>v?esc(v):`<mark>${d}</mark>`);
  F.oninput=put;F.onsubmit=e=>e.preventDefault();put();$('#m-copy').onclick=()=>copy(plain());$('#m-wa').onclick=()=>window.open('https://wa.me/?text='+encodeURIComponent(plain()),'_blank','noopener')}

// Phone only: top bar, swipe, sheets from the bottom, tabs on the home page
const phone=matchMedia('(max-width:899px)');
const pull=document.createElement('dialog');pull.className='pull';pull.innerHTML='<div class="ph"><span></span><button type="button">Done</button></div><div class="pb"></div>';document.body.append(pull);
let home4=null;const shut=()=>{if(home4){home4.append(...$('.pb',pull).childNodes);home4=null}};
pull.addEventListener('close',shut);$('.ph button',pull).onclick=()=>{pull.close();shut()};addEventListener('popstate',()=>{if(pull.open){pull.close();shut()}});pull.onclick=e=>{if(e.target===pull)pull.close()};
$$('.more').forEach(d=>$('summary',d).addEventListener('click',e=>{if(!phone.matches||document.body.classList.contains('all'))return;e.preventDefault();home4=d;$('.ph span',pull).textContent=$('summary',d).textContent;$('.pb',pull).append(...[...d.childNodes].filter(n=>n.nodeName!=='SUMMARY'));pull.showModal();pull.scrollTop=0}));
if($('.step')){let x0,y0,ok;const m=$('main');
  m.addEventListener('touchstart',e=>{const t=e.touches[0];x0=t.clientX;y0=t.clientY;ok=e.touches.length===1&&x0>28&&x0<innerWidth-28&&!e.target.closest('input,#gapc,select')},{passive:true});
  m.addEventListener('touchend',e=>{if(!ok||!phone.matches||document.body.classList.contains('all'))return;const t=e.changedTouches[0],dx=t.clientX-x0,dy=t.clientY-y0;if(Math.abs(dx)>70&&Math.abs(dx)>2.2*Math.abs(dy)){if(dx<0){if(!/^#(8|end)$/.test(location.hash))$('.go-bar .next').click()}else $('.app-top .bk').click()}},{passive:true})}
if($('.tabs')){const set=(t,top=true)=>{document.body.dataset.tab=t;$$('.tabs button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===t));if(top)scrollTo(0,0)};
  $$('.tabs button').forEach(b=>b.onclick=()=>{set(b.dataset.t);history.replaceState(null,'',b.dataset.t==='numbers'?'#numbers':location.pathname)});set(location.hash==='#numbers'?'numbers':'guides',false);
  try{$$('a.poster').forEach(a=>{const n=+localStorage[a.dataset.k+'-at'];if(n>0&&phone.matches){$('.go',a).textContent=`Go on from step ${n+1}`;a.href=a.dataset.k+'/index.html#'+(n+1)}})}catch{}}
