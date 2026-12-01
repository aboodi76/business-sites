(function(){
 var html=document.documentElement,langs=(html.getAttribute('data-langs')||'ar').split(',');
 function setLang(l){html.lang=l;html.dir=l==='ar'?'rtl':'ltr';try{localStorage.setItem('lang',l)}catch(e){}
  var b=document.getElementById('langBtn');if(b)b.textContent=l==='ar'?'EN':'عربي';
  var t=document.querySelector('[data-title-'+l+']');if(t)document.title=t.getAttribute('data-title-'+l)}
 var start=html.getAttribute('data-default')||langs[0];
 try{var s=localStorage.getItem('lang');if(s&&langs.indexOf(s)>-1)start=s}catch(e){}
 setLang(start);
 var lb=document.getElementById('langBtn');
 if(lb)lb.addEventListener('click',function(){setLang(html.lang==='ar'?'en':'ar')});
 var bg=document.getElementById('burger'),m=document.getElementById('menu');
 if(bg&&m)bg.addEventListener('click',function(){m.classList.toggle('open')});
 if(m)m.addEventListener('click',function(e){if(e.target.tagName==='A')m.classList.remove('open')});
})();
(function(){
 var el=document.getElementById('leafMap');if(!el)return;
 var lat=parseFloat(el.getAttribute('data-lat')),lon=parseFloat(el.getAttribute('data-lon'));
 if(isNaN(lat)||isNaN(lon))return;
 function css(u){var l=document.createElement('link');l.rel='stylesheet';l.href=u;document.head.appendChild(l)}
 function init(){
  var L=window.L;if(!L)return;
  var map=L.map(el,{scrollWheelZoom:false,tap:false}).setView([lat,lon],16);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>'}).addTo(map);
  var icon=L.divIcon({className:'pin-wrap',html:'<span class="pin"></span>',iconSize:[34,44],iconAnchor:[17,42],popupAnchor:[0,-40]});
  var m=L.marker([lat,lon],{icon:icon,title:el.getAttribute('data-label')||''}).addTo(map);
  var lb=el.getAttribute('data-label');if(lb){var d=document.createElement('div');d.textContent=lb;m.bindPopup(d)}
  setTimeout(function(){map.invalidateSize()},200);
  el.setAttribute('data-ready','1');
 }
 css('https://unpkg.com/leaflet@1.9.4/dist/leaflet.css');
 var sc=document.createElement('script');sc.src='https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
 sc.onload=init;sc.onerror=function(){el.setAttribute('data-failed','1')};
 document.head.appendChild(sc);
})();
