(function(){
'use strict';
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
var header=$('#header'),progress=$('#scroll-progress'),nav=$('#site-nav'),toggle=$('#nav-toggle');

/* ---------- toast ---------- */
var toast=document.createElement('div');toast.className='toast';toast.setAttribute('role','status');document.body.appendChild(toast);
var tt;function say(m){toast.textContent=m;toast.classList.add('show');clearTimeout(tt);tt=setTimeout(function(){toast.classList.remove('show')},2000)}

/* ---------- back to top ---------- */
var top=document.createElement('button');top.className='to-top';top.type='button';top.setAttribute('aria-label','Up');top.textContent='↑';
top.onclick=function(){window.scrollTo({top:0,behavior:'smooth'})};document.body.appendChild(top);

/* ---------- scroll: header, progress, top button ---------- */
function onScroll(){var y=window.scrollY||0,h=document.documentElement.scrollHeight-window.innerHeight;
 if(header)header.classList.toggle('scrolled',y>20);
 if(progress)progress.style.width=(h>0?y/h*100:0)+'%';
 top.classList.toggle('show',y>600)}
window.addEventListener('scroll',onScroll,{passive:true});onScroll();

/* ---------- mobile nav ---------- */
if(toggle&&nav){toggle.setAttribute('aria-expanded','false');
 toggle.onclick=function(){toggle.setAttribute('aria-expanded',String(nav.classList.toggle('open')))};
 $$('a',nav).forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false')})})}

/* ---------- reveal + scrollspy ---------- */
if('IntersectionObserver' in window){
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.08});
 $$('.soft-fade').forEach(function(el){io.observe(el)});
 var spy=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){
  $$('.site-nav a').forEach(function(a){a.classList.toggle('active',a.getAttribute('href')==='#'+e.target.id)})}})},{rootMargin:'-40% 0px -55% 0px'});
 $$('article[id]').forEach(function(a){spy.observe(a)});
}else $$('.soft-fade').forEach(function(el){el.classList.add('in')});

/* ---------- count-up for hero facts ---------- */
$$('.hero-facts dt').forEach(function(el){var m=el.textContent.match(/^(\D*)(\d+)(\D*)$/);if(!m)return;
 var n=+m[2],t0=null,fin=el.textContent;
 function step(ts){t0=t0||ts;var p=Math.min((ts-t0)/1400,1),e=1-Math.pow(1-p,3);el.textContent=m[1]+Math.round(n*e)+m[3];if(p<1)requestAnimationFrame(step);else el.textContent=fin}
 setTimeout(function(){requestAnimationFrame(step)},500)});

/* ---------- copy buttons on contact cards ---------- */
var copyWord={kk:['Көшіру','Көшірілді'],ru:['Копировать','Скопировано'],en:['Copy','Copied'],tr:['Kopyala','Kopyalandı']};
$$('.contact-card').forEach(function(c,i){if(i===3)return;var b=document.createElement('button');b.type='button';b.className='copy-btn';c.appendChild(b);
 b.onclick=function(){var txt=$('p',c).innerText.replace(/\n/g,', ');
  (navigator.clipboard?navigator.clipboard.writeText(txt):Promise.reject()).then(function(){say(copyWord[lang][1])},function(){say(txt)})}});

/* ---------- 3D embed: click to activate so page scroll isn't hijacked ---------- */
var embed=$('.embed-3d');if(embed){var cv=document.createElement('button');cv.type='button';cv.className='embed-cover';cv.innerHTML='<span></span>';
 cv.onclick=function(){cv.classList.add('gone')};embed.appendChild(cv)}

/* ---------- languages (Kazakh text is read from the page itself) ---------- */
var T=[
['.site-nav a',0,{ru:'О лицее',en:'About',tr:'Hakkında'}],['.site-nav a',1,{ru:'История',en:'History',tr:'Tarihçe'}],
['.site-nav a',2,{ru:'Поступление',en:'Admission',tr:'Kabul'}],['.site-nav a',3,{ru:'Кампус',en:'Campus',tr:'Kampüs'}],
['.site-nav a',5,{ru:'Карта',en:'Map',tr:'Harita'}],
['.eyebrow',0,{ru:'КГУ · Костанайская область',en:'Public school · Qostanay region',tr:'Devlet okulu · Kostanay bölgesi'}],
['.hero h1',0,{ru:'Лицей-интернат<br /><em>Білім-Инновация</em><br />для одарённых детей',en:'Boarding lyceum for gifted children<br /><em>Bilim-Innovation</em>',tr:'Üstün yetenekli çocuklar için<br /><em>Bilim-İnovasyon</em><br />yatılı lisesi'},1],
['.lead',0,{ru:'Государственный лицей-интернат. STEM, четыре языка, олимпиады и пансион.',en:'A state boarding lyceum with STEM, four languages, olympiad training and on-site housing.',tr:'Devlet yatılı lisesi: STEM, dört dil, olimpiyat hazırlığı ve yurt.'}],
['.hero-actions .btn',0,{ru:'Поступление',en:'Admission',tr:'Kabul'}],['.hero-actions .btn',1,{ru:'Карта',en:'Map',tr:'Harita'}],['.hero-actions .btn',2,{ru:'3D кампус',en:'3D campus',tr:'3D kampüs'}],
['.hero-facts dd',0,{ru:'год',en:'founded',tr:'kuruluş'}],['.hero-facts dd',1,{ru:'языка',en:'languages',tr:'dil'}],['.hero-facts dd',2,{ru:'мест',en:'places',tr:'kontenjan'}],['.hero-facts dd',3,{ru:'вуз',en:'university',tr:'üniversite'}],
['.toc h2',0,{ru:'Содержание',en:'Contents',tr:'İçindekiler'}],
['.toc a',0,{ru:'1 Общие сведения',en:'1 Overview',tr:'1 Genel bilgi'}],['.toc a',1,{ru:'2 История',en:'2 History',tr:'2 Tarihçe'}],['.toc a',2,{ru:'3 Поступление',en:'3 Admission',tr:'3 Kabul'}],['.toc a',3,{ru:'4 Кампус / 3D',en:'4 Campus / 3D',tr:'4 Kampüs / 3D'}],['.toc a',4,{ru:'5 Контакты и карта',en:'5 Contact and map',tr:'5 İletişim ve harita'}],
['#about h2',0,{ru:'1. Общие сведения',en:'1. Overview',tr:'1. Genel bilgi'}],['#history h2',0,{ru:'2. История',en:'2. History',tr:'2. Tarihçe'}],['#admission h2',0,{ru:'3. Поступление',en:'3. Admission',tr:'3. Kabul'}],['#campus h2',0,{ru:'4. Кампус и 3D',en:'4. Campus and 3D',tr:'4. Kampüs ve 3D'}],['#contacts h2',0,{ru:'5. Контакты и карта',en:'5. Contact and map',tr:'5. İletişim ve harita'}],
['#admission .btn',0,{ru:'Зарегистрироваться',en:'Register',tr:'Kayıt ol'}],['.campus-cta .btn',0,{ru:'3D кампус',en:'3D campus',tr:'3D kampüs'}],['.campus-cta .btn',1,{ru:'Карта',en:'Map',tr:'Harita'}],
['.contact-card strong',0,{ru:'Адрес',en:'Address',tr:'Adres'}],['.contact-card strong',1,{ru:'Телефон',en:'Phone',tr:'Telefon'}],['.contact-card strong',2,{ru:'Email',en:'Email',tr:'E-posta'},0,1],['.contact-card strong',3,{ru:'Директор',en:'Director',tr:'Müdür'}],
['.embed-note',0,{ru:'Полное управление — в «3D кампус».',en:'Full controls are in “3D campus”.',tr:'Tüm kontroller “3D kampüs” sayfasında.'}],
['.embed-cover span',0,{kk:'3D көру үшін басыңыз',ru:'Нажмите, чтобы управлять 3D',en:'Click to explore in 3D',tr:'3D’yi keşfetmek için tıklayın'}]
];
var lang='kk';
T.forEach(function(t){var el=$$(t[0])[t[1]];t.el=el;if(el&&!t[2].kk)t[2].kk=el.innerHTML});
var brand={kk:['Қостанай БИЛ','Білім-Инновация'],ru:['Костанай БИЛ','Білім-Инновация'],en:['Qostanay BIL','Bilim-Innovation'],tr:['Kostanay BİL','Bilim-İnovasyon']};
var titles={kk:'Қостанай БИЛ | Білім-Инновация',ru:'Костанай БИЛ | Білім-Инновация',en:'Qostanay BIL | Bilim-Innovation',tr:'Kostanay BİL | Bilim-İnovasyon'};
function setLang(l){lang=l;document.documentElement.lang=l;document.title=titles[l];
 T.forEach(function(t){if(t.el)t.el.innerHTML=t[2][l]||t[2].kk});
 var b=$('.brand strong'),s=$('.brand small');if(b)b.textContent=brand[l][0];if(s)s.textContent=brand[l][1];
 $$('.copy-btn').forEach(function(x){x.textContent=copyWord[l][0]});
 $$('.lang').forEach(function(x){x.classList.toggle('active',x.getAttribute('data-lang')===l)});
 try{localStorage.setItem('bil-lang',l)}catch(e){}}
$$('.lang').forEach(function(b){b.addEventListener('click',function(){setLang(b.getAttribute('data-lang'))})});
var saved;try{saved=localStorage.getItem('bil-lang')}catch(e){}
setLang(saved&&titles[saved]?saved:'kk');
})();
