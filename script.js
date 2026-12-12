document.getElementById('yr').textContent = new Date().getFullYear();
const links = document.querySelectorAll('nav ul a');
const secs = [...links].map(a => document.querySelector(a.getAttribute('href')));
function setActive(){
  let cur = -1;
  secs.forEach((s,i)=>{ if(window.scrollY >= s.offsetTop - 140) cur = i; });
  links.forEach((a,i)=>a.classList.toggle('active', i===cur));
}
addEventListener('scroll', setActive, {passive:true}); setActive();
