# Site da Quadrilha B13 — Design

## Context
A Quadrilha B13 (grupo de dança junina) tem hoje um site simples no Canva (quadrilhab13.my.canva.site) linkado na bio do Instagram (@quadrilha.b13). Quer um site com cara profissional, no estilo do exemplo FORGE (claudecms.com/uploads/examples/03-fitness.html): títulos grandes, seções bem marcadas, contadores, faixa rolante, revelação ao rolar.
Objetivo principal de quem chega pela bio: **conhecer o grupo (história/conquistas) e ver a agenda**. CTA principal: "Ver agenda".

## Decisões (do Alan)
- Inscrição de membros e sorteios: **Google Forms** (botão + formulário embutido/linkado; respostas em planilha). Site não guarda dados pessoais.
- Atualização: **Alan edita o código** (agenda e sorteios num bloco de dados JS bem marcado no topo do arquivo).
- Construção: **HTML único** (index.html com CSS/JS inline + pasta `img/`), sem framework, como o exemplo.
- Visual: **decidir vendo mockups** (passo 1).
- Remover a seção do mascote Firula.
- **Visual escolhido (30/11/2026): mockup C "Arraiá vivo"**, em tons escuros: céu que escurece com a rolagem, varal de bandeirinhas com física, fagulhas, contagem regressiva, agenda em carrossel, varal de fotos com tela cheia e seção "Faz a marcação" (Anarriê, Balancê, Olha a chuva, Olha a cobra, É mentira).
- **Tema da temporada:** o site acompanha o tema do ano. Um bloco TEMA (nome, ano, cartaz, texto, cores, bandeirinhas, ornamento) reveste o site inteiro e alimenta a seção "Tema da temporada". Tema atual: Maria Bonita e os Encantos do Sertão (2026).

## Abordagens consideradas
1. **HTML único (escolhida)** — zero build, hospedagem grátis, fácil de editar.
2. Astro — dados separados, mas exige Node/build; complexidade sem ganho para 1 página.
3. Construtor visual (Wix/Canva Pro) — é o caminho atual que se quer superar.

## Escopo
Seções (proposta, ajustável): Nav fixa → Hero (logo, frase, foto, CTAs "Ver agenda"/"Quero dançar") → Números (anos, apresentações, títulos) → Nossa história (linha do tempo) → Agenda (cards data/local/hora; eventos passados esmaecidos; filtro por mês opcional) → Galeria → Faça parte (Google Forms) → Sorteios (sorteio ativo + regras + link do Forms; estado "nenhum sorteio no momento") → Rodapé (Instagram, WhatsApp, contato).
Não-objetivos: login, painel admin, banco de dados, loja/pagamento, mascote.
Anti-objetivos: parecer template de academia; quebrar no celular (público vem do Instagram → mobile first); ficar pesado (fotos otimizadas).

## Passos
1. **Mockups (descartáveis)**: duas versões só do hero + agenda — (A) escuro com cores da logo, (B) claro e festivo — mostradas no navegador para o Alan escolher.
2. Projeto em pasta própria, fora do repo ALEXA: `C:\Users\Alan\Documents\quadrilha-b13\` com git próprio (`index.html`, `img/`, `README.md` explicando como editar agenda/sorteios e publicar).
3. Construir o site completo no visual escolhido; bloco `const AGENDA = [...]`, `const SORTEIOS = [...]`, `const LINKS = {...}` no topo, renderizados por JS; conteúdo de texto com placeholders `[[A PREENCHER]]` onde faltar informação.
4. Publicar no GitHub Pages (ou Netlify) e trocar o link da bio quando aprovado.

## Pendências do Alan (conteúdo)
Não foi possível ler o Canva (renderizado por JS) nem o Instagram (exige login — não usaremos a conta pessoal). Enviar: logo (PNG/SVG), 8–15 fotos, texto da história e ano de fundação, conquistas/títulos, agenda 2027, links dos Google Forms (inscrição e sorteio), WhatsApp/contatos.

## Deixado ao construtor
Tipografia (fonte display condensada via Google Fonts), elementos juninos (bandeirinhas em SVG), animações, detalhes de layout.

## Verificação
- Abrir `index.html` no navegador; checar em largura de celular (375px) e desktop.
- Editar um item do bloco AGENDA e confirmar que aparece/ordena corretamente; evento com data passada fica esmaecido.
- Sem sorteio ativo → mensagem de estado vazio.
- Links do Forms/Instagram/WhatsApp abrem corretamente; Lighthouse (desempenho/acessibilidade) ≥ 90.
