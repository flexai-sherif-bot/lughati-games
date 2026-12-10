/* بوابة الموقع: تحوّل أي زائر غير مسجّل إلى صفحة الدخول */
(function(){
  var KEY='lughati_ok_v1';
  try{ if(localStorage.getItem(KEY)==='99a7e0c28653f73f9ed3f2ddcbdffd4ec38bd99bb92fd06b45c78014bac52f9f'){return;} }catch(e){}
  var p=location.pathname;
  if(/\/login\.html$/.test(p)){return;}
  var next=p+location.search+location.hash;
  location.replace('/lughati-games/login.html?next='+encodeURIComponent(next));
})();
