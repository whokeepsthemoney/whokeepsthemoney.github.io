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
const st=$$('.step'),cover=$('.cover'),N=st.length,bar=$('.go-bar'),dlg=$('.steps-all'),FAC=D.fac;
let at=-1;const names=st.map(s=>s.dataset.name);
const store=(k,v)=>{try{if(v===undefined)return localStorage['pepper-'+k];localStorage['pepper-'+k]=v}catch{}};
const show=(n,push=true)=>{at=Math.max(-1,Math.min(N-1,n));document.body.classList.remove('all');
  cover.hidden=at>=0;$('.end').hidden=true;bar.hidden=at<0;st.forEach((s,i)=>s.classList.toggle('on',i===at));
  $$('.prog i').forEach((e,i)=>e.classList.toggle('d',i<=at));$('.list',bar).textContent=`${at+1} of ${N}`;
  $('.next',bar).innerHTML=at<N-1?`<small>Next</small>${names[at+1]}`:'Finish';
  $$('.s',dlg).forEach((b,i)=>b.toggleAttribute('aria-current',i===at)||(i===at&&b.setAttribute('aria-current','step')));
  if(push)history.pushState({n:at},'',at<0?location.pathname:'#'+(at+1));
  scrollTo({top:0,behavior:'instant'});if(at>=0){$('h2',st[at]).focus({preventScroll:true});store('at',at);draw()}};
const end=()=>{$('.end').hidden=false;$('.end').scrollIntoView({behavior:'smooth'})};
$('.next',bar).onclick=()=>at<N-1?show(at+1):end();$('.back',bar).onclick=()=>show(at-1);
$('.list',bar).onclick=()=>dlg.showModal();$('.close',dlg).onclick=()=>dlg.close();dlg.onclick=e=>{if(e.target===dlg)dlg.close()};
$$('.s',dlg).forEach((b,i)=>b.onclick=()=>{dlg.close();show(i)});
$('.onepage',dlg).onclick=()=>{dlg.close();document.body.classList.add('all');cover.hidden=false;bar.hidden=true;$('.end').hidden=false;history.pushState({n:'all'},'','#all');scrollTo(0,0);draw()};
$$('[data-start]').forEach(b=>b.onclick=()=>show(+b.dataset.start));
addEventListener('popstate',()=>fromHash());
addEventListener('keydown',e=>{if(at<0||dlg.open||/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))return;if(e.key==='ArrowRight'&&at<N-1)show(at+1);if(e.key==='ArrowLeft')show(at-1)});
const fromHash=()=>{const h=location.hash.slice(1);if(h==='all')return $('.onepage',dlg).click();show(h?(parseInt(h)||0)-1:-1,false)};
const last=+store('at');if(last>0&&last<N){const b=$('.resume');b.hidden=false;b.textContent=`Go on from step ${last+1}`;b.onclick=()=>show(last)}

// 1. the gap: two lines, and the space between them
const Y=D.years;let yi=Y.length-1;
const draw=()=>{const box=$('#gapc');if(!box||!box.offsetWidth)return;const W=box.offsetWidth,H=Math.min(400,Math.max(280,W*.72)),L=8,R=8,T=34,B=26,max=50000;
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
  <text x="${x(yi)}" y="${y(d[1])-14}" text-anchor="middle" font-size="17" fill="#1E2A22" stroke="#F7F2E6" stroke-width="5" paint-order="stroke" stroke-linejoin="round">${ind(d[1])}</text><text x="${x(yi)}" y="${y(d[2])+25}" text-anchor="middle" font-size="17" fill="#1E2A22" stroke="#F7F2E6" stroke-width="5" paint-order="stroke" stroke-linejoin="round">${ind(d[2])}</text></svg>`;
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

fromHash();
}
