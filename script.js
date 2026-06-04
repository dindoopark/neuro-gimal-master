function toggleAll(open){document.querySelectorAll('.quiz details').forEach(d=>d.open=open);}
document.addEventListener('DOMContentLoaded',function(){
  var search=document.getElementById('search');
  if(!search) return;
  search.addEventListener('input',function(){
    var q=search.value.trim().toLowerCase();
    document.querySelectorAll('section[data-search]').forEach(function(sec){
      var hit=!q||sec.textContent.toLowerCase().includes(q);
      sec.classList.toggle('hidden',!hit);
    });
    if(q) document.querySelectorAll('.quiz details').forEach(function(d){
      d.open=d.textContent.toLowerCase().includes(q);
    });
  });
});
