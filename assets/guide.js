// Small tools for the guides. Nothing typed here leaves the reader's phone.
const $=(q,r=document)=>r.querySelector(q),$$=(q,r=document)=>[...r.querySelectorAll(q)];
const ind=n=>Math.round(n).toLocaleString('en-IN');
const lakh=n=>{const a=Math.abs(n);return a>=1e7?'₹'+(a/1e7).toFixed(2)+' crore':a>=1e5?'₹'+(a/1e5).toFixed(1)+' lakh':'₹'+ind(a)};
const D=JSON.parse($('#data')?.textContent||'{}');
const toast=t=>{let e=$('.toast');if(!e){e=document.createElement('div');e.className='toast';e.setAttribute('role','status');document.body.append(e)}e.textContent=t;requestAnimationFrame(()=>e.classList.add('on'));clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),2200)};
const copy=async t=>{try{await navigator.clipboard.writeText(t);toast('Copied')}catch{toast('Press and hold the text to copy it')}};
// home: bought and sold, by year
if(D.spices){
  const max=Math.max(...D.spices.flatMap(s=>Object.values(s.y).flatMap(v=>[v[0],v[2]||0])));
  const draw=y=>{$$('.years button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.y===y));
    D.spices.forEach((s,i)=>{const r=$$('.wing')[i],[a,at,b,bt]=s.y[y];
      $('.m i',r).style.width=a/max*100+'%';$('.m em',r).textContent='₹'+ind(a)+' cr';
      $('.x i',r).style.width=(b||0)/max*100+'%';$('.x em',r).textContent=b==null?'not listed':'₹'+ind(b)+' cr';
      $('.d',r).textContent=`Bought ${ind(at)} tonnes, about ₹${ind(a*1e4/at)} a kilo.`+(b==null?'':` Sold ${ind(bt)} tonnes, about ₹${ind(b*1e4/bt)} a kilo.`)})};
  $$('.years button').forEach(b=>b.onclick=()=>draw(b.dataset.y));
  $$('.wing').forEach(r=>r.onclick=()=>r.setAttribute('aria-expanded',r.getAttribute('aria-expanded')!=='true'));
}
// guide: compare two buyers
if($('.rung')){
  let pick=['UAE','Germany'];const the=c=>/^(UAE|United|Neth)/.test(c)?'the '+c:c;const P=D.buyers;
  const draw=()=>{$$('.rung').forEach(r=>r.setAttribute('aria-pressed',pick.includes(r.dataset.c)));
    const [lo,hi]=[...pick].sort((a,b)=>P[a]-P[b]);
    $('#gap').textContent=lakh((P[hi]-P[lo])*D.rate*1e4);
    $('#gapt').textContent=`more from ${the(hi)} than from ${the(lo)}, on 10,000 kilos at each country's average price.`};
  $$('.rung').forEach(r=>r.onclick=()=>{const c=r.dataset.c;if(!pick.includes(c))pick=[pick[1],c];draw()});
}
// guide: will this order make money?
const O=$('#order');
if(O){
  const v=n=>Math.max(0,parseFloat(O.elements[n].value)||0);
  const run=()=>{const kg=v('kg'),sale=v('sell')*kg,buy=v('buy')*kg,work=v('work')*kg,ship=v('ship'),cost=buy+work+ship,f=O.elements.fail.checked,left=(f?0:sale)-cost,B=$('.bill');
    B.classList.toggle('loss',left<0);
    $('#b-t').textContent=left<0?'You lose':'You keep';$('#b-n').textContent=lakh(left);
    $('#b-s').textContent=lakh(f?0:sale);$('#b-c').textContent=lakh(cost);$('#b-k').textContent=kg?(left<0?'−':'')+'₹'+ind(Math.abs(left)/kg):'₹0';
    const most=kg?v('sell')-v('work')-ship/kg:0;
    $('#b-m').textContent=!kg?'Type how many kilos you want to sell.':f?'The worst case: the load is destroyed, nobody pays you, and you have no insurance. This is why the lab test comes before the ship.'
      :most>0?`To lose nothing on this order, pay at most ₹${ind(most)} a kilo for the pepper.`:'At this selling price, the other costs alone are more than the sale.'};
  O.elements.buyer.onchange=e=>{const p=D.buyers[e.target.value];if(p)O.elements.sell.value=Math.round(p*D.rate);run()};
  O.addEventListener('input',e=>{if(e.target.name==='sell')O.elements.buyer.value='';run()});O.onsubmit=e=>e.preventDefault();run();
}
// guide: read a sample
$$('.read input').forEach(i=>i.addEventListener('input',()=>{const r=i.closest('.read').querySelector('.res'),x=parseFloat(i.value),k=i.name;
  if(isNaN(x)){r.textContent='';r.className='res';return}
  const say={density:x<500?['no','✕ Light. Under the usual 500 to 600.']:x<=600?['ok','✓ Inside the usual 500 to 600.']:['ok','✓ Heavier than the usual range. Ask to see it weighed.'],
    moist:x>12?['no','✕ Too wet. The usual limit is 12%.']:x<7?['ok','✓ Under 12%. Lower than the common 7 to 11, so check the meter.']:['ok','✓ Under the usual limit of 12%.'],
    dust:x>10?['no','✕ Too much. The usual limit is 10 g in a kilo.']:['ok','✓ Within the usual 10 g in a kilo.'],
    light:x>2?['no','✕ Over 2%, the usual first-class limit.']:['ok','✓ Within 2%, the usual first-class limit.']}[k];
  r.className='res '+say[0];r.textContent=say[1]}));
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
// section bar follows the reader
const L=$$('.bar a');
if(L.length){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)L.forEach(a=>{const on=a.hash==='#'+e.target.id;a.classList.toggle('on',on);if(on){a.setAttribute('aria-current','true');a.parentElement.scrollTo({left:a.offsetLeft-22,behavior:'smooth'})}else a.removeAttribute('aria-current')})}),{rootMargin:'-30% 0px -65%'});L.forEach(a=>{const s=$(a.hash);s&&io.observe(s)})}
