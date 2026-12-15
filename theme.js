function setDark(v){document.documentElement.classList.toggle('dark',v);try{localStorage.setItem('linz-theme',v?'dark':'light')}catch{}}
try{document.documentElement.classList.toggle('dark',localStorage.getItem('linz-theme')==='dark')}catch{}
document.addEventListener('DOMContentLoaded',()=>{const b=document.querySelector('.theme');if(!b)return;
const label=()=>{let dark=document.documentElement.classList.contains('dark');b.textContent=dark?'☀':'☾';b.setAttribute('aria-pressed',dark)};label();b.onclick=()=>{setDark(!document.documentElement.classList.contains('dark'));label()}})