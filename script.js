(function(){
  if(document.getElementById('lp-box')) return;

  const box = document.createElement('div');
  box.id = 'lp-box';
  box.style.position = 'fixed';
  box.style.bottom = '20px';
  box.style.right = '20px';
  box.style.background = '#1a1a2e';
  box.style.color = 'white';
  box.style.padding = '15px';
  box.style.borderRadius = '12px';
  box.style.zIndex = '999999';
  box.style.fontFamily = 'Arial';
  box.innerHTML = '<b>🌙 Painel carregado!</b><br>Funcionou nesta página.';

  document.body.appendChild(box);
})();
