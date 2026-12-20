# 🎄 Natal e Fim de Ano Seguro

Guia interativo e educativo em página única para ajudar pessoas a identificarem riscos comuns e adotarem medidas rápidas de prevenção durante as festas de fim de ano.

> **Evento:** Hackathon de Natal — Papo de Dev RJ\
> **Tema:** Segurança Pública\
> **Status:** Protótipo funcional em arquivo único (`index.html`)

---

## 🎯 Problema e Solução

* **Problema:** No período de fim de ano, aumentam as compras online, viagens e eventos, e muitas pessoas ficam em dúvida sobre cuidados básicos de prevenção ou não têm os canais oficiais de emergência reunidos em um único lugar.
* **Solução:** Uma aplicação web leve, responsiva e com interface escura de alto contraste que reúne:
  * Cenários interativos de fim de ano com explicação do risco e ação recomendada;
  * Checklist de prevenção com barra de progresso salva localmente no navegador;
  * Mini-quiz educativo com exemplos fictícios;
  * Atalhos diretos para serviços e telefones oficiais de emergência.

---

## ✅ Funcionalidades entregues nesta versão

### 1. Simulações interativas ("O que você faria?")

* Grade com **6 cartões clicáveis** em tema escuro com efeito translúcido:
  * **Cupom de Natal** (ofertas relâmpago e QR);
  * **Pix divergente** (conferência de nome e destino);
  * **Comprovante falso** (vendas e entregas);
  * **Código por SMS** (alerta de acesso);
  * **Casa sozinha** (viagem de fim de ano);
  * **Rolês e eventos** (celular, transporte por app e ponto de encontro).
* Ao clicar em qualquer cartão, um **painel de detalhes estruturado** é exibido na mesma página com:
  * **O que costuma acontecer:** descrição do risco comum;
  * **O que fazer na hora:** orientação prática de prevenção/reação;
  * **Botão de marcação:** alterna o item como conferido.

### 2. Progresso e Persistência Local

* Barra de progresso em tempo real exibindo quantos cuidados foram conferidos (ex.: `0 / 6` até `6 / 6`).
* Salvamento automático no navegador via `localStorage` (as marcações permanecem mesmo após atualizar a página).
* Botão **Resetar** para limpar todas as marcações quando o usuário quiser recomeçar.

### 3. Mini-Quiz Educativo ("Golpe ou confiável?")

* 3 cenários **fictícios** de fim de ano (SMS de taxa de entrega, cartão virtual em loja conhecida e falso amigo pedindo Pix).
* Feedback imediato após a escolha, explicando o porquê de cada resposta.

### 4. Ajuda, Links Oficiais e Emergência

* Botão de destaque no topo (**Já caí em um golpe / Ajuda**) que leva diretamente à seção de ação rápida.
* Cartões com links diretos para canais oficiais:
  * **Celular Seguro** (Gov.br);
  * **Delegacia Online (RJ)**;
  * **Mecanismo Especial de Devolução — MED** (Banco Central).
* Rodapé com telefones oficiais de emergência clicáveis no celular (`tel:`):
  * `190` • Polícia Militar
  * `192` • SAMU
  * `193` • Bombeiros
  * `180` • Central de Atendimento à Mulher
  * `100` • Direitos Humanos

---

## 🔒 Privacidade e Uso de Dados

* Este projeto **não coleta, não solicita e não envia dados pessoais** para servidores.
* O progresso do checklist é salvo exclusivamente no navegador do próprio usuário (`localStorage`).
* Todos os exemplos exibidos no Mini-Quiz e nos cartões são **fictícios** e não representam pessoas, empresas ou ocorrências reais.
* O conteúdo tem caráter exclusivamente **educativo e preventivo**, não substituindo canais oficiais de denúncia ou atendimento de emergência.

---

## 🛠️ Tecnologias utilizadas

* **HTML5** (estrutura em arquivo único `index.html`)
* **CSS3** (layout responsivo com Grid/Flexbox, tema escuro e efeito translúcido/`backdrop-filter`)
* **JavaScript (ES6 puro)** (navegação entre seções, renderização dinâmica dos cartões, mini-quiz e `localStorage`)

---

## 📂 Estrutura de Arquivos

```text
/
├── index.html   # criação dos elementos visuais HTML
├──app.js      # construção da interção da pagina estatica
├──style.css   # estilização da pagina
└── README.md    # Documentação do projeto
```

---

## ▶️ Como executar e publicar

### Localmente

1. Baixe ou clone este repositório.
2. Abra o arquivo `index.html` diretamente no navegador (ou utilize a extensão **Live Server** no VS Code).

### Online (HostGator)

* Suba o arquivo `index.html` para a pasta pública (`public_html/` ou uma subpasta como `public_html/natal-seguro/`) no Gerenciador de Arquivos do cPanel da HostGator.
* **URL publicada:** `[INSIRA AQUI O LINK DO SEU SITE NA HOSTGATOR]`

---

## 🚧 Próximos passos (fora desta versão)

* Expandir o banco de cenários fictícios do Mini-Quiz.
* Adicionar filtro ou busca rápida por palavra-chave nos cenários.
* Incluir registro de fontes oficiais consultadas e data da última revisão diretamente na interface.
