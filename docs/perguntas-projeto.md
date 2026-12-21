# Entendimento do projeto — Natal e Fim de Ano Seguro

[← Apresentação do projeto](../README.md)

## 1. O que motivou você a fazer esse projeto?

**Resposta:**

Escolhi o tema de **prevenção de golpes digitais e segurança urbana durante o Natal e o Fim de Ano**. Essa época reúne três fatores que aumentam a exposição a riscos: um grande volume de compras pela internet, viagens que deixam imóveis vazios e eventos ou locais públicos muito movimentados.

Na correria das festas, muitas pessoas acabam tomando decisões rápidas sem conferir links, comprovantes ou dados de transferência, o que facilita golpes como falsos cupons de Natal, Pix divergente, comprovante adulterado e pedido de códigos por SMS — além de furtos de celular em rolês e eventos. A motivação nasceu da observação de que, embora existam orientações oficiais importantes (como as do Banco Central e do Ministério da Justiça, conforme as referências B1 e B3), essas informações costumam estar espalhadas em páginas longas ou difíceis de consultar rapidamente na hora do aperto.

## 2. Qual o impacto social do seu projeto?

**Resposta:**

O projeto é voltado para **qualquer pessoa** que vai fazer compras online, viajar ou participar de eventos no fim de ano — especialmente quem tem pouca familiaridade com tecnologia ou precisa de uma consulta rápida pelo celular, sem precisar criar contas ou fornecer dados pessoais.

Na prática, a solução contribui para:
- **Prevenção antes do prejuízo:** ajuda a identificar sinais de alerta e adotar cuidados simples *antes* de cair em um golpe ou deixar a casa/celular vulnerável.
- **Educação acessível e interativa:** substitui textos extensos por cenários clicáveis (*"O que você faria?"*) e um Mini-Quiz que fixam melhor a atenção.
- **Acesso rápido a canais oficiais:** reúne, a um clique, serviços públicos confiáveis (Celular Seguro, Delegacia Online RJ e orientações sobre o MED, conforme as referências B1, B2 e B3) e telefones de emergência (`190`, `192`, `193`, `180`, `100`).
- **Inclusão e privacidade:** por ser leve, gratuito e não coletar dados pessoais, pode ser acessado com facilidade mesmo em conexões mais simples.

**Como pode crescer (ideias para o futuro):** incluir links de Delegacia Online de outros estados do Brasil, ampliar os cenários do Mini-Quiz, adicionar busca por palavra-chave e ser divulgado por escolas, associações de bairro ou campanhas comunitárias de fim de ano.

**Como verificar o impacto:** por meio de métricas simples e anônimas (em versões futuras, como visitas ou conclusão do quiz) ou pesquisas opcionais de feedback para avaliar se os usuários se sentem mais preparados para reconhecer golpes comuns.

## 3. Como o seu projeto funciona?

**Resposta:**

**Percurso principal:**
1. Ao abrir a página inicial (**Simulações**), o usuário vê a chamada *"O que você faria?"* com 6 cartões de cenários típicos de fim de ano (*Cupom de Natal*, *Pix divergente*, *Comprovante falso*, *Código por SMS*, *Casa sozinha* e *Rolês e eventos*).
2. Ao clicar em qualquer cartão, um painel é exibido logo abaixo na mesma tela com duas colunas: **O que costuma acontecer** (risco) e **O que fazer na hora** (ação recomendada).
3. O usuário pode clicar em **Marcar como conferido** para acompanhar seu progresso na barra superior (`0 / 6` até `6 / 6`), ou usar o botão **Resetar**.
4. Na aba **Mini-Quiz**, o usuário testa 3 situações fictícias (*Golpe ou confiável?*) com feedback imediato explicando o porquê de cada resposta.
5. Na aba **Ajuda e Links** (também acessível pelo botão de destaque *Já caí em um golpe / Ajuda* no topo), o usuário encontra atalhos para serviços públicos oficiais e, no rodapé, telefones de emergência clicáveis no celular.

**Tecnologias utilizadas:**
- **HTML5, CSS3 e JavaScript puro:** escolhidos para manter o projeto leve, fácil de hospedar (como site estático na HostGator), responsivo em celular e computador e sem depender de instalação ou servidores complexos.
- **`localStorage` do navegador:** usado para salvar localmente o progresso do checklist sem enviar nenhum dado pessoal para servidores externos.

**Origem dos dados:**
- Os **cenários do Mini-Quiz** e os exemplos práticos são **fictícios**, criados exclusivamente para fins educativos.
- Os **links e telefones de emergência** apontam para canais públicos oficiais (referências B1, B2 e B3).

**O que já está funcionando e limitações atuais:**
- **Já entregue:** interface escura responsiva, 6 cartões interativos com painel de detalhes, barra de progresso com `localStorage`, Mini-Quiz com 3 questões e feedback imediato, links oficiais e telefones de emergência no rodapé.
- **Limitações atuais:** o site tem caráter educativo e preventivo — não analisa links suspeitos automaticamente, não recebe denúncias e não substitui atendimento policial ou de emergência. O link de Delegacia Online está direcionado atualmente ao RJ.

## 4. Faça o pitch do seu projeto

**Resposta:**

- **Vídeo de demonstração:** https://drive.google.com/file/d/1bli70lBTMhV8NC-5tckEpj4Oe4Hi6ycL/view?usp=sharing

No fim de ano, compras pela internet, viagens e festas lotadas fazem disparar os golpes digitais e os riscos no dia a dia — mas a informação de segurança quase sempre está espalhada ou longa demais para quem precisa decidir em segundos.

O **Natal e Fim de Ano Seguro** é uma aplicação web gratuita, leve e interativa que reúne, em uma única página, cenários práticos (*"O que você faria?"*), checklist de cuidados com progresso salvo apenas no navegador, um Mini-Quiz educativo com exemplos fictícios e atalhos diretos para canais e telefones oficiais de emergência (`190`, `192`, `193`, `180`, `100`). Tudo funciona direto no celular ou computador, sem cadastro e sem coletar nenhum dado pessoal.

A ideia é ajudar qualquer pessoa a prevenir prejuízos antes que eles aconteçam e saber exatamente onde buscar ajuda oficial se algo der errado.

## Bibliografia

### B1 — Celular Seguro

- **Autor ou instituição:** Ministério da Justiça e Segurança Pública (Governo Federal do Brasil)
- **Publicação:** 2023 (serviço contínuo)
- **Link ou identificação da fonte:** https://celularseguro.mj.gov.br/
- **Data de acesso:** 21/12/2026
- **Informação utilizada:** Canal oficial para bloqueio de aparelho, linha e contas vinculadas em caso de roubo ou furto.
- **Onde foi utilizada:** Perguntas 1, 2 e 3; aba *Ajuda e Links* da aplicação.

### B2 — Delegacia Online (Polícia Civil do Estado do Rio de Janeiro)

- **Autor ou instituição:** Polícia Civil do Estado do Rio de Janeiro (PCERJ)
- **Publicação:** Serviço público contínuo
- **Link ou identificação da fonte:** https://dedic.pcivil.rj.gov.br/
- **Data de acesso:** 21/12/2026
- **Informação utilizada:** Canal oficial para registro de ocorrências pela internet nos casos previstos pela Polícia Civil do RJ.
- **Onde foi utilizada:** Perguntas 2 e 3; aba *Ajuda e Links* da aplicação.

### B3 — O que é e como funciona o Mecanismo Especial de Devolução (MED)

- **Autor ou instituição:** Banco Central do Brasil
- **Publicação:** Serviço público contínuo
- **Link ou identificação da fonte:** https://www.bcb.gov.br/meubc/faqs/p/o-que-e-e-como-funciona-o-mecanismo-especial-de-devolucao-med
- **Data de acesso:** 21/12/2026
- **Informação utilizada:** Orientações oficiais sobre o funcionamento do MED em casos de golpe ou fraude envolvendo Pix.
- **Onde foi utilizada:** Perguntas 1, 2 e 3; aba *Ajuda e Links* da aplicação.
