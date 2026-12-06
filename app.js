(function(){
var SECS=[{"slug": "office-furniture", "ar": "الأثاث المكتبي", "en": "Office Furniture"}, {"slug": "sofas-home-furniture", "ar": "الكنب والأثاث المنزلي", "en": "Sofas & Home Furniture"}, {"slug": "dressing-rooms", "ar": "غرف الملابس", "en": "Dressing Rooms"}, {"slug": "carpet-tiles", "ar": "بلاط الموكيت", "en": "Carpet Tiles"}, {"slug": "wall-to-wall-carpet", "ar": "الموكيت", "en": "Wall-to-Wall Carpet"}, {"slug": "rugs-carpets", "ar": "السجاد بجميع أنواعه", "en": "Rugs & Carpets of All Types"}, {"slug": "cut-to-size-carpet", "ar": "سجاد القطع", "en": "Cut-to-Size Carpet"}, {"slug": "vinyl-flooring", "ar": "الفينيل العادي", "en": "Vinyl Flooring"}, {"slug": "medical-vinyl", "ar": "الفينيل الطبي", "en": "Medical Vinyl"}, {"slug": "sports-vinyl", "ar": "الفينيل الرياضي", "en": "Sports Vinyl"}, {"slug": "parquet", "ar": "الباركيه", "en": "Parquet"}, {"slug": "artificial-grass", "ar": "العشب الصناعي", "en": "Artificial Grass"}, {"slug": "wallpaper", "ar": "ورق الجدران", "en": "Wallpaper"}, {"slug": "wall-fabrics", "ar": "الأقمشة الجدارية", "en": "Wall Fabrics"}, {"slug": "wpc-doors", "ar": "أبواب WPC", "en": "WPC Doors"}, {"slug": "interior-decoration", "ar": "الديكورات والتشطيبات الداخلية", "en": "Interior Decoration & Finishing"}, {"slug": "curtains", "ar": "الستائر وتركيبها", "en": "Curtains & Installation"}],PHONE='966544598981',MAIL='wahjspaces@gmail.com';
var lang='ar';try{lang=localStorage.getItem('wl')||'ar'}catch(e){}
var T={ar:{need:'يرجى تعبئة الحقول المطلوبة بشكل صحيح.',wa:'فتحنا واتساب ومعه رسالة جاهزة بطلبك. لم يُرسل الطلب بعد، اضغط إرسال داخل واتساب لإكماله.',mail:'فتحنا تطبيق البريد برسالة جاهزة. لم يُرسل الطلب بعد، اضغط إرسال داخل تطبيق البريد.',
 h:'السلام عليكم، أرغب في طلب عرض سعر:',n:'الاسم',p:'الجوال',e:'البريد',c:'المدينة',s:'المنتج/الخدمة',t:'نوع المشروع',a:'المساحة التقريبية',d:'التفاصيل',sub:'طلب عرض سعر - وهج المساحات'},
 en:{need:'Please fill in the required fields correctly.',wa:'WhatsApp opened with your request ready. It has not been sent yet: press send inside WhatsApp to complete it.',mail:'Your email app opened with a ready message. It has not been sent yet: press send inside the email app.',
 h:'Hello, I would like to request a quote:',n:'Name',p:'Mobile',e:'Email',c:'City',s:'Product/Service',t:'Project type',a:'Approx. area',d:'Details',sub:'Quote request - Wahj Spaces'}};
function $(s,r){return (r||document).querySelector(s)}function $$(s,r){return [].slice.call((r||document).querySelectorAll(s))}
function wa(m){return 'https://wa.me/'+PHONE+'?text='+encodeURIComponent(m)}
function apply(l){
 lang=l;try{localStorage.setItem('wl',l)}catch(e){}
 var h=document.documentElement;h.lang=l;h.dir=l==='ar'?'rtl':'ltr';
 $$('[data-en]').forEach(function(e){
  if(e.__ar===undefined)e.__ar=e.tagName==='OPTION'||e.tagName==='TITLE'||true?e.textContent:'';
  e.textContent=l==='ar'?e.__ar:e.getAttribute('data-en');});
 $$('[data-en-alt]').forEach(function(e){if(e.__a===undefined)e.__a=e.alt;e.alt=l==='ar'?e.__a:e.getAttribute('data-en-alt')});
 $$('[data-wa]').forEach(function(a){var p=a.getAttribute('data-wa').split('|');a.href=wa(l==='ar'?p[0]:p[1])});
 $('#lang').textContent=l==='ar'?'EN':'العربية';
 document.body.classList.toggle('en',l==='en');
}
$('#lang').addEventListener('click',function(){apply(lang==='ar'?'en':'ar')});
var b=$('#burger'),nav=$('#nav');
b.addEventListener('click',function(){var o=nav.classList.toggle('open');b.setAttribute('aria-expanded',o)});
$$('#nav a').forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('open');b.setAttribute('aria-expanded',false)})});
// quote buttons preselect product
$$('[data-q]').forEach(function(a){a.addEventListener('click',function(){var s=$('#qf select[name=product]');if(s)s.value=a.getAttribute('data-sec')})});
var f=$('#qf');
function val(){
 var ok=true;var d=f.elements;
 ['name','phone','city','product'].forEach(function(k){d[k].classList.remove('bad')});
 function bad(k){d[k].classList.add('bad');ok=false}
 if(d.name.value.trim().length<2)bad('name');
 var ph=d.phone.value.replace(/[\s\-+()]/g,'').replace(/[\u0660-\u0669]/g,function(c){return c.charCodeAt(0)-1632});
 if(!/^\d{9,14}$/.test(ph))bad('phone');
 if(d.city.value.trim().length<2)bad('city');
 if(!d.product.value)bad('product');
 if(d.email.value&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(d.email.value)){d.email.classList.add('bad');ok=false}
 return ok}
function msg(){
 var t=T[lang],d=f.elements;var po=d.product.selectedOptions[0],pt=d.ptype.selectedOptions[0];
 var prod=lang==='en'?(po.getAttribute('data-en')||po.text):(po.__ar||po.text);
 var ptype=d.ptype.value?(lang==='en'?(pt.getAttribute('data-en')||pt.text):pt.text):'';
 var L=[t.h,'',t.n+': '+d.name.value.trim(),t.p+': '+d.phone.value.trim()];
 if(d.email.value.trim())L.push(t.e+': '+d.email.value.trim());
 L.push(t.c+': '+d.city.value.trim(),t.s+': '+prod);
 if(ptype)L.push(t.t+': '+ptype);
 if(d.area.value.trim())L.push(t.a+': '+d.area.value.trim()+' m2');
 if(d.details.value.trim())L.push(t.d+': '+d.details.value.trim());
 return L.join('\n')}
function status(k,ok){var s=$('#qs');s.textContent=T[lang][k];s.style.color=ok?'#1f5d3a':'#b3261e'}
if(f){
 // keep Arabic text of options for message in Arabic
 $$('option',f).forEach(function(o){o.__ar=o.textContent});
 f.addEventListener('submit',function(e){e.preventDefault();if(!val()){status('need',false);return}
  window.open(wa(msg()),'_blank','noopener');status('wa',true)});
 $('#qmail').addEventListener('click',function(){if(!val()){status('need',false);return}
  location.href='mailto:'+MAIL+'?subject='+encodeURIComponent(T[lang].sub)+'&body='+encodeURIComponent(msg());status('mail',true)});
}
// projects (data driven, shows only real entries from projects.json)
var pg=$('#pgrid');
if(pg){fetch('projects.json').then(function(r){return r.json()}).then(function(a){
 if(!Array.isArray(a)||!a.length)return;$('#pempty').style.display='none';
 a.forEach(function(p){var c=document.createElement('article');c.className='pcard';
  var im=document.createElement('img');im.src=p.image;im.alt=p.name||'';im.loading='lazy';c.appendChild(im);
  var d=document.createElement('div'),h=document.createElement('h3');h.textContent=p.name||'';d.appendChild(h);
  var q=document.createElement('p');q.textContent=[p.service,p.location].filter(Boolean).join(' · ');d.appendChild(q);
  if(p.description){var z=document.createElement('p');z.textContent=p.description;d.appendChild(z)}
  c.appendChild(d);pg.appendChild(c)})}).catch(function(){})}
if(location.search.indexOf('nr')>=0)$$('img[loading=lazy]').forEach(function(i){i.loading='eager'});
if(location.search.indexOf('nr')>=0){document.documentElement.classList.add('nr');setTimeout(function(){document.documentElement.setAttribute('data-sw',document.documentElement.scrollWidth+'/'+innerWidth)},1500)}
// reveal
if('IntersectionObserver' in window&&location.search.indexOf('nr')<0){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});
 var rvs=$$('.sec,.whyg li,.secg li,.steps4 li,.steps5 li,.cc,.pempty');rvs.forEach(function(e){e.classList.add('rv');io.observe(e)});setTimeout(function(){rvs.forEach(function(e){e.classList.add('in')})},4000)}
if(lang==='en'||location.search.indexOf('en')>=0)apply('en');
})();
