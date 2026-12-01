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
