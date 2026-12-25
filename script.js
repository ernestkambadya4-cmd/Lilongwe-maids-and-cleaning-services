
const $=i=>document.getElementById(i);
function upd(){const m=`Hello Lilongwe Maids and Cleaning Services, I would like a quote.\nName: ${$('n').value}\nPhone: ${$('p').value}\nServices: ${[...document.querySelectorAll('[name=s]:checked')].map(c=>c.value).join(', ')}\nArea: ${$('a').value}\nDetails: ${$('d').value}`;$('go').href='https://wa.me/265889511322?text='+encodeURIComponent(m)}
$('f').addEventListener('input',upd);$('f').addEventListener('submit',e=>e.preventDefault());
document.querySelectorAll('[data-s]').forEach(a=>a.addEventListener('click',()=>{document.querySelector(`[name=s][value="${a.dataset.s}"]`).checked=true;upd()}));
upd();
$('go').addEventListener('click',e=>{let bad=null;['n','p'].forEach(i=>{const ok=i==='p'?$(i).value.replace(/\D/g,'').length>=9:$(i).value.trim()!=='';$(i).setAttribute('aria-invalid',!ok);if(!ok&&!bad)bad=$(i)});$('err').hidden=!bad;if(bad){e.preventDefault();$('err').textContent='Please enter your name and a phone number with at least 9 digits.';bad.focus()}});
const menu=document.querySelector('header details');menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>menu.open=false));
if('IntersectionObserver'in window){const o=new IntersectionObserver(es=>es.filter(e=>e.isIntersecting).forEach((e,k)=>{e.target.style.animationDelay=k*.1+'s';e.target.classList.add('in');o.unobserve(e.target)}),{threshold:.1});
document.querySelectorAll('main h2,.svc li,.steps>div,.cols>div,.pills>div,.faq details,form').forEach(el=>{if(el.getBoundingClientRect().top>innerHeight)o.observe(el)})}
const fog=$('fog'),x=fog.getContext('2d');let done=false,last=null;
function paint(){if(done)return;fog.width=fog.clientWidth;fog.height=fog.clientHeight;const g=x.createLinearGradient(0,0,fog.width,fog.height);g.addColorStop(0,'#8b96a8');g.addColorStop(1,'#66728a');x.fillStyle=g;x.fillRect(0,0,fog.width,fog.height);
for(let i=0;i<60;i++){x.fillStyle='rgba(70,60,45,.18)';x.beginPath();x.arc(Math.random()*fog.width,Math.random()*fog.height,4+Math.random()*26,0,7);x.fill()}
x.fillStyle='#fff';x.font='800 20px sans-serif';x.textAlign='center';x.fillText('Swipe here to clean',fog.width/2,fog.height/2)}
function clean(){done=true;fog.style.opacity=0;fog.style.pointerEvents='none'}
function rub(e){const r=fog.getBoundingClientRect(),p=[e.clientX-r.left,e.clientY-r.top];x.globalCompositeOperation='destination-out';x.lineWidth=60;x.lineCap='round';x.beginPath();x.moveTo(...(last||p));x.lineTo(p[0]+.1,p[1]);x.stroke();x.globalCompositeOperation='source-over';last=p}
fog.addEventListener('pointerdown',rub);fog.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||e.buttons)rub(e)});
['pointerup','pointercancel','pointerleave'].forEach(n=>fog.addEventListener(n,()=>{last=null;const d=x.getImageData(0,0,fog.width,fog.height).data;let c=0,a=0;for(let i=3;i<d.length;i+=64){a++;if(!d[i])c++}if(c/a>.55)clean()}));
$('clear').addEventListener('click',clean);let pw=0;addEventListener('resize',()=>{if(fog.clientWidth!==pw){pw=fog.clientWidth;paint()}});pw=fog.clientWidth;paint();
