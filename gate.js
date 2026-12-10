/* بوابة الموقع: تحوّل أي زائر غير مسجّل إلى صفحة الدخول */
(function(){
  var KEY='lughati_ok_v1';
  var OK=["612d8026dde179b4122a5bb6a2c452156e363d29d0029eb444d67e5d339fd7c4","e0bc60c82713f64ef8a57c0c40d02ce24fd0141d5cc3086259c19b1e62a62bea"];
  try{ var v=localStorage.getItem(KEY); if(v&&OK.indexOf(v)>-1){return;} }catch(e){}
  var p=location.pathname;
  if(/\/login\.html$/.test(p)){return;}
  var next=p+location.search+location.hash;
  location.replace('/lughati-games/login.html?next='+encodeURIComponent(next));
})();
