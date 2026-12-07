(function(){
  var f=document.getElementById('quote-form'),ok=document.getElementById('quote-ok');
  if(!f)return;
  function err(id,msg){var el=document.getElementById(id+'-err');el.textContent=msg;document.getElementById(id).setAttribute('aria-invalid',msg?'true':'false');return !msg;}
  f.addEventListener('submit',function(e){
    e.preventDefault();
    var n=f.name.value.trim(),p=f.phone.value.replace(/\D/g,''),z=f.zip.value.trim(),s=f.service.value;
    var a=err('name',n?'':'Please enter your name.');
    var b=err('phone',p.length>=10&&p.length<=15?'':'Please enter a valid phone number.');
    var c=err('zip',/^\d{5}$/.test(z)?'':'Please enter a 5-digit ZIP code.');
    var d=err('service',s?'':'Please choose a service.');
    if(a&&b&&c&&d){f.hidden=true;ok.hidden=false;ok.focus();}
  });
  document.getElementById('reset-form').addEventListener('click',function(){f.reset();f.hidden=false;ok.hidden=true;f.name.focus();});
})();
