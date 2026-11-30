# Site da Quadrilha B13

Site de uma página só da Quadrilha B13, com tema da temporada, história, agenda, fotos, marcação, inscrição e sorteios.
Não tem banco de dados nem painel. Todo o conteúdo fica em **um arquivo só: [`js/dados.js`](js/dados.js)**.

## Como ver o site no seu computador

O site usa módulos JavaScript. Por isso, **dar dois cliques no `index.html` não funciona**: o navegador bloqueia os arquivos e a página fica sem agenda e sem fotos.

**Jeito mais fácil (VS Code):**
1. No VS Code, abra a aba de extensões (Ctrl+Shift+X).
2. Instale a extensão **Live Server**.
3. Clique com o botão direito no `index.html` e escolha *Open with Live Server*.

O site abre no navegador e recarrega sozinho sempre que você salva o `dados.js`.

**Pelo terminal (precisa do Python):**
1. No Explorador de Arquivos, abra a pasta do projeto.
2. Clique na barra de endereço, digite `cmd` e aperte Enter.
3. Rode o comando abaixo e abra http://localhost:8013 no navegador:

```
py -m http.server 8013
```

Para parar, use Ctrl+C. Se o Windows disser que `py` não existe, instale o Python em https://www.python.org/downloads/ e marque a opção "Add python.exe to PATH".

### A página ficou vazia depois que editei?

Quase sempre é uma vírgula ou aspas faltando no `dados.js`. Para achar o erro:
1. Aperte F12 no navegador.
2. Abra a aba **Console**. A linha vermelha mostra o arquivo e o número da linha com o problema.

O Console também lista os eventos com data ou hora escritas fora do formato. Esses eventos não aparecem no site até serem corrigidos.

## O que editar em `js/dados.js`

Regras que valem para tudo:
- Texto fica entre aspas: `"assim"`. Não apague as vírgulas do fim das linhas.
- Datas são escritas `"AAAA-MM-DD"`, por exemplo `"2027-06-12"`. Horas são escritas `"20:30"`.
- Tudo que ainda estiver como `"[[A PREENCHER]]"` **não aparece no site**. Pode publicar sem medo.
- Para ver a lista do que falta preencher, abra o site, aperte F12 e olhe a aba **Console**.

### Adicionar um evento na agenda

Copie esta linha para dentro de `AGENDA = [ ... ]` e troque os dados:

```js
{ data: "2027-06-12", hora: "20:00", titulo: "Arraiá do bairro", local: "Praça tal", cidade: "Campos dos Goytacazes", mapa: "" },
```

- A ordem das linhas não importa: o site organiza os eventos pela data.
- Um evento que já passou continua aparecendo, mas apagadinho e marcado "Já aconteceu".
- No dia do evento, o cartão mostra "É hoje!".
- `mapa` é opcional. Se você colar um link do Google Maps, aparece "Ver no mapa".
- Sem nenhum evento futuro, o site entende que a temporada acabou e mostra o ingresso carimbado "Temporada encerrada", com o tema e o prêmio do ano. O texto de agradecimento fica em `ENCERRAMENTO`. Quando você colocar o primeiro evento novo, a agenda volta sozinha.

### Sorteios

Dentro de `SORTEIOS = [ ... ]`, uma linha por sorteio:

```js
{ titulo: "Rifa do arraiá", premio: "Cesta junina", encerra: "2027-06-20", regras: "R$ 5 o número.", link: "https://forms.gle/..." },
```

- O sorteio aparece até o fim do dia `encerra` e depois some sozinho.
- Sem sorteio ativo, o site mostra "Nenhum sorteio no momento".

### Inscrição e WhatsApp

Em `LINKS`:
- Em `inscricao`, cole o link do Google Forms. Enquanto ele não existir, o botão some e aparece "Inscrições abrem em breve".
- Em `whatsapp`, cole um link no formato `https://wa.me/55DDDNUMERO`.

### Tema da temporada (todo ano)

O bloco `TEMA` muda o site inteiro: o céu, os botões, os cartões, as bandeirinhas, o enfeite do horizonte e a seção do tema.

1. Coloque o cartaz novo na pasta `img/`, por exemplo `img/tema-2027-nome.png`, e escreva o nome do arquivo em `cartaz`.
2. Troque `ano`, `nome`, `complemento`, `chamada`, `texto` e `itens`.
3. Troque as cores:
   - `a1` a `a4` formam o degradê de destaque, da cor mais clara até a de contraste.
   - `c1` a `c5` são o céu, de cima para baixo. Use tons escuros.
   - `brilho` e `cartao` são cores escritas como `"R,G,B"`.
4. Em `ornamento`, use `"mandacaru"` ou `""` para nenhum. Novos enfeites, como palhoça, fogueira ou lua, precisam ser desenhados no `index.html`.
5. Em `fonte`, você pode trocar a letra do título do tema por qualquer fonte do [Google Fonts](https://fonts.google.com). O valor de `nome` é o nome da fonte; `google` é o mesmo nome com `+` no lugar dos espaços, mais `:wght@700`.

Depois, acrescente o tema do ano que terminou em `HISTORIA`.

### História e números

- `HISTORIA` é a linha do tempo, uma temporada por item.
- `NUMEROS` são os destaques, como anos, apresentações e títulos.
- Só aparecem os itens preenchidos.

### Fotos

Coloque as fotos na pasta `img/` e adicione em `GALERIA`:

```js
{ src: "img/minha-foto.jpg", alt: "O que aparece na foto, em poucas palavras" },
```

Para o site não ficar pesado, use fotos de no máximo 1600px de largura e até 400KB cada.

## Testes

A lógica de datas tem testes automáticos: o que já passou, o que é hoje, a contagem de dias e os sorteios vencidos. Precisa do Node instalado.

```
npm test
```

## Publicar (GitHub Pages)

Antes de tudo, você precisa de:
- **Git** e **GitHub CLI** instalados. Baixe em https://git-scm.com e https://cli.github.com.
- O comando `gh auth login` rodado uma vez, para entrar na sua conta do GitHub.

O GitHub Pages publica a branch `main`. Por isso, confira se o trabalho está nela antes de publicar. O comando `git branch` mostra a branch atual com `*`.

Uma vez só:

```
gh repo create quadrilhab13/quadrilhab13.github.io --public --source . --push
gh api -X POST repos/quadrilhab13/quadrilhab13.github.io/pages -f "source[branch]=main" -f "source[path]=/"
```

Observação: as pastas `mockups/` e `docs/` também vão junto e ficam acessíveis pelo link. Isso não faz mal ao site.

O site fica em `https://quadrilhab13.github.io` (repositório quadrilhab13/quadrilhab13.github.io). Coloque esse link na bio do Instagram.

Para atualizar depois:

```
git add -A
git commit -m "agenda: arraiá do dia 12"
git push
```

Em 1 ou 2 minutos o site publicado mostra as mudanças.
