(function(){
  var f=document.getElementById('cake-form'),ok=document.getElementById('cake-ok');
  if(!f)return;
  function err(id,msg){document.getElementById(id+'-err').textContent=msg;document.getElementById(id).setAttribute('aria-invalid',msg?'true':'false');return !msg;}
  f.addEventListener('submit',function(e){
    e.preventDefault();
    var p=f.phone.value.replace(/\D/g,'');
    var a=err('name',f.name.value.trim()?'':'Please enter your name.');
    var b=err('phone',p.length>=10&&p.length<=15?'':'Please enter a valid phone number.');
    var c=err('date',f.date.value?'':'Please choose the date you need it.');
    var d=err('flavor',f.flavor.value?'':'Please choose a cake.');
    if(a&&b&&c&&d){
      document.getElementById('sum').textContent=f.flavor.value+' for '+f.date.value+(f.servings.value?' ('+f.servings.value+' servings)':'');
      f.hidden=true;ok.hidden=false;ok.focus();
    }
  });
  document.getElementById('reset-form').addEventListener('click',function(){f.reset();f.hidden=false;ok.hidden=true;f.name.focus();});
})();
