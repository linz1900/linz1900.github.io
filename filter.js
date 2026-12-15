const items=[...document.querySelectorAll('article')],q=document.querySelector('input'),chips=[...document.querySelectorAll('.chips a')];
function update(){
const tag=location.hash.slice(1),word=q?q.value.trim().toLowerCase():'';
let count=0;
for (const [i,a] of items.entries()){
const ok=q?(a.innerText+' '+window.corpus[i]).toLowerCase().includes(word):!tag||a.dataset.tags.split(' ').includes(tag);
a.hidden=!ok;if(ok)count++}
chips.forEach(a=>a.classList.toggle('on',a.hash.slice(1)===tag));
document.querySelector('#count').textContent=document.documentElement.lang==='en'?(count?count+' result'+(count===1?'':'s'):'No matches. Try a different term.'):(count?'找到 '+count+' 条结果':'没有找到匹配内容，请换个关键词。')}
if(q)q.oninput=update;window.onhashchange=update;update()