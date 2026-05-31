(function () {
  'use strict';

  if (window.top !== window.self) return;
  if (document.getElementById('lp-box')) return;

  let auto = false;
  let rodando = false;
  let segundos = 0;
  let timer = null;

  const style = document.createElement('style');
  style.textContent = `
    #lp-box{
      position:fixed;
      bottom:20px;
      right:20px;
      background:#1a1a2e;
      color:#fff;
      font-family:Segoe UI,Arial,sans-serif;
      padding:14px;
      border-radius:14px;
      box-shadow:0 8px 24px rgba(0,0,0,.6);
      z-index:999999;
      width:240px;
      border:1px solid #3d2a6e;
    }
    #lp-header{
      display:flex;
      justify-content:space-between;
      align-items:center;
      margin-bottom:10px;
      cursor:move;
    }
    #lp-title{
      font-size:13px;
      font-weight:700;
      color:#d4baff;
      line-height:1.3;
    }
    #lp-title span{
      display:block;
      font-size:10px;
      font-weight:400;
      color:#9b7eea;
    }
    #lp-btns{
      display:grid;
      grid-template-columns:1fr 1fr;
      gap:6px;
      margin-bottom:8px;
    }
    #lp-btns button{
      padding:8px 4px;
      font-size:12px;
      font-weight:600;
      border:none;
      border-radius:8px;
      cursor:pointer;
      color:#fff;
    }
    #lp-start{background:#10b981;}
    #lp-stop{background:#f59e0b;}
    #lp-next{background:#3b82f6;}
    #lp-close{background:#6b7280;}
    #lp-status{
      background:rgba(255,255,255,.08);
      border-radius:8px;
      padding:8px;
      font-size:12px;
      color:#eee;
      text-align:center;
      min-height:36px;
      line-height:1.4;
    }
  `;

  document.head.appendChild(style);

  const box = document.createElement('div');
  box.id = 'lp-box';
  box.innerHTML = `
    <div id="lp-header">
      <div id="lp-title">
        🌙 Painel de Leitura
        <span>BY: Renan</span>
      </div>
    </div>

    <div id="lp-btns">
      <button id="lp-start">▶ Iniciar</button>
      <button id="lp-stop">⏹ Parar</button>
      <button id="lp-next">➡ Página</button>
      <button id="lp-close">✕ Fechar</button>
    </div>

    <div id="lp-status">Pronto para iniciar.</div>
  `;

  document.body.appendChild(box);

  const header = document.getElementById('lp-header');
  const btnStart = document.getElementById('lp-start');
  const btnStop = document.getElementById('lp-stop');
  const btnNext = document.getElementById('lp-next');
  const btnClose = document.getElementById('lp-close');
  const status = document.getElementById('lp-status');

  function st(msg) {
    status.textContent = msg;
  }

  function formatarTempo(s) {
    const min = Math.floor(s / 60);
    const sec = s % 60;
    return `${min}m ${sec}s`;
  }

  function iniciarTimer() {
    if (timer) return;

    timer = setInterval(() => {
      segundos++;
      st(`⏱ Tempo de leitura: ${formatarTempo(segundos)}`);
    }, 1000);
  }

  function pararTimer() {
    clearInterval(timer);
    timer = null;
    st(`Pausado em ${formatarTempo(segundos)}.`);
  }

  function avancarPagina() {
    const botoesPossiveis = [
      'button#right-page-btn',
      '[aria-label="Próxima página"]',
      '[aria-label="Next page"]',
      '.right-page-btn'
    ];

    for (const seletor of botoesPossiveis) {
      const botao = document.querySelector(seletor);

      if (botao && !botao.disabled) {
        botao.click();
        st('📄 Página avançada.');
        return;
      }
    }

    const setaDireita = document.querySelector('button[aria-label*="próxima" i], button[aria-label*="next" i]');

    if (setaDireita && !setaDireita.disabled) {
      setaDireita.click();
      st('📄 Página avançada.');
      return;
    }

    st('⚠️ Não encontrei o botão de próxima página.');
  }

  btnStart.onclick = () => {
    auto = true;
    rodando = true;
    iniciarTimer();
    st('Leitura iniciada.');
  };

  btnStop.onclick = () => {
    auto = false;
    rodando = false;
    pararTimer();
  };

  btnNext.onclick = () => {
    avancarPagina();
  };

  btnClose.onclick = () => {
    auto = false;
    rodando = false;
    clearInterval(timer);
    box.remove();
    style.remove();
  };

  let dragging = false;
  let ox = 0;
  let oy = 0;

  header.addEventListener('mousedown', (e) => {
    dragging = true;
    ox = e.clientX - box.getBoundingClientRect().left;
    oy = e.clientY - box.getBoundingClientRect().top;
  });

  document.addEventListener('mousemove', (e) => {
    if (!dragging) return;

    box.style.left = `${e.clientX - ox}px`;
    box.style.top = `${e.clientY - oy}px`;
    box.style.right = 'auto';
    box.style.bottom = 'auto';
  });

  document.addEventListener('mouseup', () => {
    dragging = false;
  });
})();
