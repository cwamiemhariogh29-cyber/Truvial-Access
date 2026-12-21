// Fills any [data-key] element from content/site.json. The HTML text is the fallback.
fetch('content/site.json').then(r=>r.json()).then(d=>{
  document.querySelectorAll('[data-key]').forEach(el=>{
    const v=d[el.dataset.key]; if(v!==undefined) el.textContent=v;
  });
}).catch(()=>{});
