# Natal e Fim de Ano Seguro

**Hackathon de Natal — Papo de Dev RJ · 2026**  
**Tema:** Segurança Pública  
**Participante:** Luiz Gustavo Figueira Feijó Ganhadeiro  
**Área de atuação:** Full Stack  
**Formato da entrega:** Aplicação web (site responsivo)  
**Pitch:** [Vídeo de demonstração (Google Drive)](https://drive.google.com/file/d/1bli70lBTMhV8NC-5tckEpj4Oe4Hi6ycL/view?usp=sharing)  
**Perfil para divulgação em caso de premiação:** [LinkedIn](https://www.linkedin.com/in/luiz-gustavo-figueira-993404456?utm_source=share_via&utm_content=profile&utm_medium=member_ios) · [Instagram](https://www.instagram.com/guxtazin_021/?hl=pt-br) · [GitHub](https://github.com/Guxta-devv)

## Sobre o projeto

No período de Natal e Ano Novo, o aumento das compras online, viagens e eventos lotados eleva a exposição a golpes digitais e situações de vulnerabilidade em casa ou na rua. O público-alvo são pessoas que precisam de orientação rápida e confiável no dia a dia, sem perder tempo lendo textos longos ou criando contas.

A solução entregue é uma aplicação web leve, responsiva e educativa em página única (**Natal e Fim de Ano Seguro**). Ela reúne cenários práticos clicáveis (*"O que você faria?"*), checklist com progresso salvo apenas no navegador (`localStorage`), um Mini-Quiz com exemplos fictícios e atalhos diretos para canais e telefones oficiais de emergência — tudo sem coletar dados pessoais.

## Acesso à entrega

- **Site publicado (Vercel):** [Link da aplicação na Vercel: https://projetohackathondenatal2026-fronten.vercel.app/]
- **Código-fonte:** https://github.com/Guxta-devv/Projeto_Hackathon_de_Natal_2026

## Versão entregue

**Identificação da versão:** [Link do commit no GitHub ou tag da versão, b5a44266a26a00bd588b7fbcfd56e8a1e801670f]

Esta versão corresponde ao primeiro e-mail de submissão, mantendo a aplicação e os materiais de documentação alinhados e com o repositório acessível à organização durante todo o período de avaliação (21 a 25/12/2026, inclusive).

## Funcionalidades e resultados

- **Interface moderna e responsiva:** Visual escuro com cartões translúcidos, adaptado para celular e computador, com barra de navegação superior e botão de destaque *Já caí em um golpe / Ajuda*.
- **Painel "O que você faria?" (6 cenários):** *Cupom de Natal*, *Pix divergente*, *Comprovante falso*, *Código por SMS*, *Casa sozinha* e *Rolês e eventos*. Ao clicar em qualquer cartão, um painel estruturado é exibido na mesma página com duas colunas: **O que costuma acontecer** e **O que fazer na hora**.
- **Checklist com progresso local (`localStorage`):** Permite marcar cada cuidado como conferido, atualizando a barra de progresso (`0 / 6` até `6 / 6`) diretamente no navegador, sem envio de dados a servidores, além de contar com o botão **Resetar**.
- **Mini-Quiz educativo ("Golpe ou confiável?"):** 3 cenários fictícios rápidos com feedback explicativo imediato ao selecionar a resposta.
- **Ajuda e Links Oficiais:** Atalhos diretos para *Celular Seguro (Gov.br)*, *Delegacia Online (RJ)* e orientações do *Banco Central sobre o MED (golpe do Pix)*.
- **Telefones oficiais de emergência:** Rodapé com atalhos clicáveis no celular para `190` (Polícia Militar), `192` (SAMU), `193` (Bombeiros), `180` (Central da Mulher) e `100` (Direitos Humanos).

## Tecnologias utilizadas

- **HTML5** (estrutura semântica da aplicação em página única)
- **CSS3** (layout responsivo em Grid/Flexbox, tema escuro e efeito translúcido nos cartões)
- **JavaScript (puro)** (lógica de navegação entre seções, painel dinâmico dos cenários, Mini-Quiz e persistência local via `localStorage`)

## Como executar e testar

Não há necessidade de instalar dependências ou configurar servidores.

1. Faça o download ou clone o repositório:
   ```bash
   git clone [https://github.com/Guxta-devv/Projeto_Hackathon_de_Natal_2026.git](https://github.com/Guxta-devv/Projeto_Hackathon_de_Natal_2026.git)
