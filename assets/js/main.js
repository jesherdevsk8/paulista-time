// Galeria: abre a foto em tela cheia. Sem JavaScript, o link abre a imagem direto.
{
  const fotos = [...document.querySelectorAll('.galeria a')];
  const visor = document.querySelector('#visor');
  const img = visor.querySelector('img');
  const legenda = visor.querySelector('p');
  let atual = 0;

  const mostrar = i => {
    atual = (i + fotos.length) % fotos.length;
    img.src = fotos[atual].href;
    img.alt = legenda.textContent = fotos[atual].querySelector('img').alt;
  };
  fotos.forEach((a, i) => a.addEventListener('click', e => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    mostrar(i);
    visor.showModal();
  }));
  visor.addEventListener('click', e => {
    if (e.target.dataset.ir) mostrar(atual + Number(e.target.dataset.ir));
    else if (e.target !== img) visor.close();
  });
  visor.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') mostrar(atual - 1);
    if (e.key === 'ArrowRight') mostrar(atual + 1);
  });
}

// Menu do celular: abre e fecha só com HTML e CSS. Aqui, apenas fecha ao escolher uma seção, tocar fora ou apertar Esc.
{
  const chave = document.querySelector('#chave-menu');
  document.addEventListener('click', e => {
    if (e.target.closest('#menu a') || !e.target.closest('.topo')) chave.checked = false;
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') chave.checked = false; });
}
