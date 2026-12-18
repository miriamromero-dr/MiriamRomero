const ui=document.querySelector('[data-filters]');
if(ui){
  const search=document.querySelector('#buscar'), filter=document.querySelector('#tema'), count=document.querySelector('#cantidad');
  const list=[...document.querySelectorAll('.paper')];
  const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
  function update(){
    const terms=norm(search.value).split(/\s+/).filter(Boolean);
    let shown=0;
    for(const el of list){
      const match=(!filter.value||el.dataset.topic===filter.value)&&terms.every(t=>norm(el.textContent+' '+el.dataset.topic).includes(t));
      el.hidden=!match;if(match)shown++;
    }
    count.textContent=shown ? (shown===1?'1 resultado':shown+' resultados'):'Sin resultados. Prueba otro término o tema.';
  }
  search.addEventListener('input',update);filter.addEventListener('change',update);ui.hidden=false;update();
}
document.querySelector('[data-print]')?.addEventListener('click',()=>window.print());
