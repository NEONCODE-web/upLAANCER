(function(){
  var tog=document.querySelector('.tog'),menu=document.getElementById('menu');
  if(tog&&menu){
    var set=function(o){menu.classList.toggle('open',o);tog.setAttribute('aria-expanded',o);};
    tog.addEventListener('click',function(){set(!menu.classList.contains('open'));});
    menu.addEventListener('click',function(e){if(e.target.tagName==='A')set(false);});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'){set(false);tog.focus();}});
  }
  var y=document.getElementById('year');if(y)y.textContent=new Date().getFullYear();
  var f=document.getElementById('enquiry');
  if(f){
    var s=document.getElementById('status');
    var pre=new URLSearchParams(location.search).get('service');
    if(pre){var sel=f.elements['service'];for(var i=0;i<sel.options.length;i++){if(sel.options[i].value===pre)sel.selectedIndex=i;}}
    f.addEventListener('submit',function(e){
      e.preventDefault();
      if(!f.checkValidity()){f.reportValidity();return;}
      var d=new FormData(f),to=f.dataset.email;
      var body='Name: '+d.get('name')+'\nBusiness: '+(d.get('business')||'-')+'\nEmail: '+d.get('email')+'\nService: '+d.get('service')+'\n\nProject details:\n'+d.get('message');
      var url='mailto:'+to+'?subject='+encodeURIComponent('Project enquiry: '+d.get('service'))+'&body='+encodeURIComponent(body);
      s.textContent='Opening your email app with the enquiry filled in. Press send there to deliver it.';
      location.href=url;
    });
  }
})();
