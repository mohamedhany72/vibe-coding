(function(){
var d=document.documentElement,$=function(q){return [].slice.call(document.querySelectorAll(q))};
var RAW='https://raw.githubusercontent.com/anthropics/skills/main/skills/frontend-design/SKILL.md';
function get(k){try{return localStorage.getItem('vc-'+k)}catch(e){return null}}
function set(k,v){try{localStorage.setItem('vc-'+k,v)}catch(e){}}
function say(e,a){var t=document.querySelector('.toast'),l=d.dataset.lang;t.textContent=l==='en'?e:l==='ar'?a:e+' / '+a;t.classList.add('on');clearTimeout(say.t);say.t=setTimeout(function(){t.classList.remove('on')},2600)}
function copy(t,e,a){
 function ok(){say(e||'Copied',a||'اتنسخ')}
 function old(){var x=document.createElement('textarea');x.value=t;x.style.cssText='position:fixed;top:0;opacity:0';document.body.appendChild(x);x.select();var r=false;try{r=document.execCommand('copy')}catch(_){}x.remove();r?ok():say('Copy didn’t work. Select the text and copy it.','النسخ ما نفعش. حدد النص وانسخه.')}
 if(navigator.clipboard&&window.isSecureContext)navigator.clipboard.writeText(t).then(ok,old);else old()}
function lang(l){d.dataset.lang=l;d.lang=l==='ar'?'ar':'en';d.dir=l==='ar'?'rtl':'ltr';$('[data-setlang]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.setlang===l)});document.title=l==='ar'?d.dataset.titleAr:d.dataset.title}
function theme(t){d.dataset.theme=t;document.querySelector('meta[name=theme-color]').content=t==='dark'?'#001633':'#ffffff'}
function role(r){if(r)d.dataset.role=r;$('[data-role]').forEach(function(b){if(b.tagName==='BUTTON')b.setAttribute('aria-pressed',b.dataset.role===r)})}
function prog(){if(!document.querySelector('.prog'))return;var c=$('.done input'),n=c.filter(function(i){var k=i.checked;i.closest('.step').classList.toggle('ok',k);return k}).length;$('.count .n').forEach(function(x){x.textContent=n});var p=document.querySelector('.prog');p.setAttribute('aria-valuenow',n);p.firstElementChild.style.width=n/c.length*100+'%'}
$('[data-setlang]').forEach(function(b){b.onclick=function(){lang(b.dataset.setlang);set('lang',b.dataset.setlang)}});
document.querySelector('.theme').onclick=function(){var t=d.dataset.theme==='dark'?'light':'dark';theme(t);set('theme',t)};
$('button[data-role]').forEach(function(b){b.onclick=function(){role(b.dataset.role);set('role',b.dataset.role)}});
$('[data-save]').forEach(function(i){i.checked=get(i.dataset.save)==='1';i.onchange=function(){set(i.dataset.save,i.checked?'1':'0');prog()}});
function ptext(p){return [].map.call(p.childNodes,function(n){return n.nodeType===1&&getComputedStyle(n).display==='none'?'':n.textContent}).join('').trim()}
$('.copy').forEach(function(b){b.onclick=function(){copy(ptext(b.parentNode.querySelector('.txt')),'Prompt copied','الطلب اتنسخ')}});
$('.copyurl').forEach(function(b){b.onclick=function(){copy(b.dataset.copy)}});
$('.copyrules').forEach(function(b){b.onclick=function(){copy(document.getElementById(b.dataset.for).value,'Rules copied','القواعد اتنسخت')}});
var skill=null,cb=document.querySelector('.combo'),box=cb&&cb.closest('details');
function load(){return skill?Promise.resolve(skill):fetch(RAW).then(function(r){if(!r.ok)throw 0;return r.text()}).then(function(t){return skill=t.replace(/^---[\s\S]*?---\s*/,'')})}
if(box)box.addEventListener('toggle',function(){if(box.open)load().catch(function(){})});
$('.combo').forEach(function(b){b.onclick=function(){var p=document.querySelector('#cafe .'+(b.dataset.l==='en'?'e':'a')+' .txt').lastChild.textContent;
 function go(t){copy('Follow these design instructions:\n\n'+t.trim()+'\n\n---\n\nNow do this task:\n\n'+p,'Skill and prompt copied','المهارة والطلب اتنسخوا')}
 if(skill)go(skill);else load().then(go,function(){say('The skill text didn’t load. Check your internet and try again.','نص المهارة ما اتحمّلش. راجع النت وجرّب تاني.')})}});
lang(d.dataset.lang);theme(d.dataset.theme);role(d.dataset.role);prog();
})();
