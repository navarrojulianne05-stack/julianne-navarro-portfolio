document.documentElement.classList.add('js');
{
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,Q=s=>[...document.querySelectorAll(s)];
let lenis;if(window.Lenis&&!calm){lenis=new Lenis({lerp:.09});const f=t=>{lenis.raf(t);requestAnimationFrame(f)};requestAnimationFrame(f)}
const go=(e,now)=>{if(!lenis||now){e.scrollIntoView();if(lenis)lenis.scrollTo(scrollY,{immediate:true,force:true})}else lenis.scrollTo(e,{offset:-90})};
Q('a[href*="#"]').forEach(a=>a.addEventListener('click',ev=>{const u=new URL(a.href);if(u.pathname!==location.pathname)return;const t=document.getElementById(u.hash.slice(1));if(!t)return;ev.preventDefault();if(t.tagName==='DETAILS')t.open=true;history.replaceState(null,'',u.hash);go(t)}));
const first=location.hash&&document.getElementById(location.hash.slice(1));if(first){if(first.tagName==='DETAILS')first.open=true;addEventListener('load',()=>setTimeout(()=>go(first,true),80))}
const m=document.querySelector('.menu'),n=document.querySelector('header nav');m.onclick=()=>{const o=n.classList.toggle('open');m.setAttribute('aria-expanded',o);m.textContent=o?'Close':'Menu'};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}),{rootMargin:'0px 0px -6% 0px'});Q('.rv').forEach(e=>io.observe(e));
const sw=document.querySelector('.sw');if(sw&&!calm){const ws=sw.dataset.w.split('|');let i=0;setInterval(()=>{sw.classList.add('out');setTimeout(()=>{sw.textContent=ws[i=(i+1)%ws.length];sw.classList.remove('out')},450)},2800)}
const D=document.createElement('dialog');D.onclick=()=>D.close();document.body.append(D);Q('figure img').forEach(i=>i.onclick=()=>{D.replaceChildren(i.cloneNode());D.showModal()});
addEventListener('beforeprint',()=>Q('details').forEach(d=>d.open=true));
}
