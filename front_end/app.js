
  const scenarios = [
    {
      id: 'cupom',
      icon: '🎁',
      title: 'Cupom de Natal',
      sub: 'Ofertas relâmpago e QR',
      risk: 'Anúncios ou QR Codes com descontos exagerados de fim de ano podem levar a páginas falsas que imitam marcas conhecidas.',
      action: 'Digite o endereço oficial da loja no navegador, desconfie de links encurtados e prefira usar cartão virtual com limite controlado.'
    },
    {
      id: 'pix',
      icon: '💸',
      title: 'Pix divergente',
      sub: 'Confira nome e destino',
      risk: 'Ao pagar um pedido ou presente, o nome do recebedor ou a conta de destino pode não corresponder à loja ou pessoa combinada.',
      action: 'Pare antes de confirmar a transferência, confira o nome completo e a instituição e fale por um canal oficial já conhecido.'
    },
    {
      id: 'comprovante',
      icon: '🧾',
      title: 'Comprovante falso',
      sub: 'Vendas e entregas',
      risk: 'Em vendas ou trocas de fim de ano, alguém pode enviar uma imagem ou PDF adulterado fingindo que o pagamento já foi feito.',
      action: 'Nunca libere produto ou serviço só por foto de comprovante: confira o saldo e o extrato diretamente no aplicativo do seu banco.'
    },
    {
      id: 'sms',
      icon: '📩',
      title: 'Código por SMS',
      sub: 'Alerta de acesso',
      risk: 'Golpistas tentam convencer você a repassar códigos recebidos por SMS ou WhatsApp para invadir contas ou aprovar ações.',
      action: 'Não informe códigos de verificação a ninguém, mesmo que a pessoa diga ser de suporte, banco ou transportadora.'
    },
    {
      id: 'viagem',
      icon: '🏠',
      title: 'Casa sozinha',
      sub: 'Viagem de fim de ano',
      risk: 'Postar em tempo real que você viajou ou deixar correspondências acumuladas pode indicar que o imóvel está vazio.',
      action: 'Guarde fotos para postar depois, peça a alguém de confiança para recolher correspondências e revise trancas, janelas e tomadas.'
    },
    {
      id: 'roles',
      icon: '🎉',
      title: 'Rolês e eventos',
      sub: 'Celular, app e encontro',
      risk: 'Em festas, shows e ruas cheias, o sinal de rede pode falhar, o celular pode ser furtado ou alguém pode errar o carro de aplicativo.',
      action: 'Combine um ponto de encontro com o grupo, confira placa, modelo e motorista antes de entrar e mantenha o bloqueio do celular ativo.'
    }
  ];

  let selectedId = null;
  const gridEl = document.getElementById('scenarios-grid');
  const detailBox = document.getElementById('detail-box');
  const detailTitle = document.getElementById('detail-title');
  const detailRisk = document.getElementById('detail-risk');
  const detailAction = document.getElementById('detail-action');
  const detailCheckBtn = document.getElementById('detail-check-btn');

  function isDone(id) {
    return localStorage.getItem('natal_card_' + id) === 'true';
  }

  function setDone(id, val) {
    localStorage.setItem('natal_card_' + id, String(val));
    renderScenarios();
    updateProgress();
    if (selectedId === id) renderDetail();
  }

  function updateProgress() {
    const doneCount = scenarios.filter(s => isDone(s.id)).length;
    document.getElementById('progress-label').textContent = `${doneCount} / ${scenarios.length}`;
    document.getElementById('progress-bar').style.width = `${(doneCount / scenarios.length) * 100}%`;
  }

  function resetProgress() {
    scenarios.forEach(s => localStorage.removeItem('natal_card_' + s.id));
    renderScenarios();
    updateProgress();
    if (selectedId) renderDetail();
  }

  function renderDetail() {
    const item = scenarios.find(s => s.id === selectedId);
    if (!item) return;
    const done = isDone(item.id);
    detailBox.classList.add('open');
    detailTitle.textContent = `${item.icon} ${item.title}`;
    detailRisk.textContent = item.risk;
    detailAction.textContent = item.action;
    detailCheckBtn.textContent = done ? '✓ Marcado como conferido' : 'Marcar como conferido';
    detailCheckBtn.onclick = () => setDone(item.id, !done);
  }

  function renderScenarios() {
    gridEl.innerHTML = '';
    scenarios.forEach(s => {
      const done = isDone(s.id);
      const selected = selectedId === s.id;
      const btn = document.createElement('button');
      btn.className = 'scenario-card' + (done ? ' done' : '') + (selected ? ' selected' : '');
      btn.innerHTML = `
        <div>
          <span class="scenario-icon">${s.icon}</span>
          <span class="scenario-title">${s.title}</span>
          <span class="scenario-sub">${s.sub}</span>
        </div>
        <span class="scenario-arrow">${done ? '✓' : '↗'}</span>
      `;
      btn.onclick = () => {
        selectedId = s.id;
        renderScenarios();
        renderDetail();
      };
      gridEl.appendChild(btn);
    });
  }

  function showView(viewId, btn) {
    document.querySelectorAll('.section-view').forEach(v => v.classList.remove('active'));
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    document.getElementById(viewId).classList.add('active');
    if (btn && btn.classList.contains('nav-btn')) btn.classList.add('active');
  }

  function checkQuiz(btn, isCorrect, message) {
    const card = btn.closest('.info-card');
    const resultEl = card.querySelector('.quiz-result');
    resultEl.textContent = (isCorrect ? '✅ ' : '💡 ') + message;
  }

  renderScenarios();
  updateProgress();