// =====================================================================
//  DADOS DO SITE DA QUADRILHA B13
//  Este é o único arquivo que você precisa editar no dia a dia.
//  Regras rápidas:
//   - Texto fica entre aspas: "assim". Não apague as vírgulas no fim das linhas.
//   - Datas sempre no formato "AAAA-MM-DD" (ex.: "2027-06-12"). Hora "20:30".
//   - O que ainda estiver como "[[A PREENCHER]]" NÃO aparece no site.
//  Depois de salvar, recarregue a página para ver.
// =====================================================================

// ---------- Links ----------
// inscricao/sorteio: link do Google Forms. Enquanto estiver vazio ou com [[ ]],
// o botão some e aparece "Inscrições abrem em breve".
export const LINKS = {
  inscricao: "[[LINK DO FORMS DE INSCRIÇÃO]]",
  instagram: "https://www.instagram.com/quadrilha.b13/",
  // WhatsApp de contato: o texto depois de ?text= já vem escrito na conversa
  whatsapp: "https://wa.me/5522998325426?text=Ol%C3%A1%2C%20Quadrilha%20B13!%20Vim%20pelo%20site.",
  // Botão "Contratar": abre o WhatsApp com o pedido de orçamento já escrito
  contratar: "https://wa.me/5522998325426?text=Ol%C3%A1%2C%20Quadrilha%20B13!%20Quero%20contratar%20uma%20apresenta%C3%A7%C3%A3o.%0AData%20e%20hor%C3%A1rio%3A%20%0ALocal%3A%20%0ATipo%20de%20festa%3A%20",
};

// ---------- Topo do site ----------
export const SITE = {
  titulo: "Cinco anos levando a roça pro arraiá",
  intro: "Somos a Quadrilha B13, da categoria roça, de Campos dos Goytacazes. Três vezes eleita a melhor quadrilha da categoria no município.",
};

// ---------- Tema da temporada ----------
// Todo ano troque este bloco: o site inteiro muda de cor junto.
//  cartaz:     imagem na pasta img/
//  cores:      a1..a4 = degradê de destaque (do mais claro ao contraste)
//              c1..c5 = céu de cima para baixo; n1,n2 = céu de noite
//              brilho/brilho2 = luz no horizonte, em "R,G,B"; cartao = fundo dos cartões em "R,G,B"
//  bandeiras:  cores das bandeirinhas do varal
//  ornamento:  "mandacaru" (silhuetas no horizonte do topo) ou "" para nenhum
//  fonte:      letra do título do tema (Google Fonts). Troque nome e familia juntos.
export const TEMA = {
  ano: 2026,
  nome: "Maria Bonita",
  complemento: "e os Encantos do Sertão",
  cartaz: "img/tema-2026-maria-bonita.png",
  cartazAlt: "Cartaz do tema: Maria Bonita sorridente, de chapéu de couro com corações, sentada num caixote entre mandacarus",
  chamada: "Ela não pediu licença ao sertão para ser livre. Em 2026, essa coragem deu à B13 o prêmio de melhor quadrilha da categoria roça em Campos.",
  texto: [
    "Maria Gomes de Oliveira nasceu no sertão da Bahia e entrou para a história como Maria Bonita, a primeira mulher a seguir o bando de Lampião. Num tempo em que a vida de uma moça da roça já vinha decidida, ela escolheu a estrada.",
    "No nosso arraiá, o sertão é seco mas não é triste: tem mandacaru, céu azul de doer, sanfona puxando o xaxado e chapéu de couro enfeitado de coração. Cada marcação conta um pedaço dessa travessia, da roça até a lenda.",
  ],
  itens: [
    ["No figurino", "Couro, chapéu de meia-lua com corações e o lenço azul no pescoço."],
    ["Na música", "Xaxado e baião, os ritmos que o cangaço espalhou pelo Nordeste."],
    ["No cenário", "Mandacaru, sol rachando a terra e o azul do céu do sertão."],
  ],
  ornamento: "mandacaru",
  fonte: { nome: "Cabin Sketch", google: "Cabin+Sketch:wght@700" },
  bandeiras: ["#35c4e8", "#f7c548", "#a8642f", "#2f9a2c", "#f3e6cf", "#1b6fa8"],
  cores: {
    a1: "#f7c548", a2: "#e8893a", a3: "#c9542c", a4: "#35c4e8",
    c1: "#02121a", c2: "#052733", c3: "#083a4a", c4: "#1d4a48", c5: "#6b4a1c",
    n1: "#010a10", n2: "#06222c",
    brilho: "247,180,70", brilho2: "53,196,232", cartao: "8,40,52",
  },
};

// ---------- Nossa história ----------
// Números da faixa de destaque. Só aparecem os que tiverem valor.
export const NUMEROS = [
  { valor: "5", rotulo: "temporadas, desde 2022" },
  { valor: "[[?]]", rotulo: "apresentações" },
  { valor: "3", rotulo: "vezes melhor quadrilha da categoria roça em Campos" },
];

// Linha do tempo, da mais antiga para a mais nova. Só aparecem os itens preenchidos.
// premio (opcional): aparece como selo dourado embaixo do texto.
export const HISTORIA = [
  { ano: "2022", titulo: "Nasce a Quadrilha B13", texto: "A primeira temporada da B13, na categoria roça, em Campos dos Goytacazes." },
  { ano: "2023", titulo: "Brincadeira de Criança", texto: "No segundo ano, a B13 levou para a quadra a alegria das brincadeiras de criança.", premio: "Melhor quadrilha da categoria roça em Campos dos Goytacazes" },
  { ano: "2024", titulo: "O Amor de São João", texto: "Uma temporada sobre o santo mais festeiro do São João.", premio: "Melhor quadrilha da categoria roça em Campos dos Goytacazes" },
  { ano: "2025", titulo: "No Compasso da Sanfona", texto: "O fole da sanfona puxou o passo da quadrilha do começo ao fim." },
  { ano: "2026", titulo: "Maria Bonita e os Encantos do Sertão", texto: "A B13 levou o sertão e a coragem de Maria Bonita para a quadra.", premio: "Melhor quadrilha da categoria roça em Campos dos Goytacazes" },
];

// ---------- Agenda ----------
// Um evento por linha. Eventos que já passaram ficam apagadinhos sozinhos.
// mapa (opcional): link do Google Maps. Lista vazia [] = "A agenda da temporada sai em breve".
// Modelo para copiar:
//   { data: "2027-06-12", hora: "20:00", titulo: "Nome do arraiá", local: "Lugar, bairro", cidade: "Campos dos Goytacazes", mapa: "" },
export const AGENDA = [];

// Mensagem que aparece no lugar da agenda quando não há nenhum evento futuro
// (temporada encerrada). Some sozinha quando você colocar o primeiro evento novo.
export const ENCERRAMENTO = {
  texto: "Obrigado a quem dançou, costurou, ensaiou, torceu e esteve no arraiá com a gente. Agora é descansar o pé e preparar a próxima.",
};

// ---------- Sorteios ----------
// encerra: último dia do sorteio (nesse dia ele ainda aparece). Sem sorteio: deixe a lista vazia [].
// Modelo:
//   { titulo: "Rifa do arraiá", premio: "Cesta junina", encerra: "2027-06-20", regras: "R$ 5 o número.", link: "https://forms.gle/..." },
export const SORTEIOS = [];

// ---------- Galeria ----------
// Fotos na pasta img/. alt = descrição curta da foto (para quem usa leitor de tela).
export const GALERIA = [
  { src: "img/b13-foto-15.jpg", alt: "Integrantes da Quadrilha B13 reunidos à noite em frente ao painel com a logo, de figurino xadrez azul e branco" },
  { src: "img/b13-foto-06.jpg", alt: "A família B13 reunida à noite sob as bandeirinhas" },
  { src: "img/b13-foto-02.jpg", alt: "Casal da B13 em frente ao painel com a logo da quadrilha" },
  { src: "img/b13-foto-03.jpg", alt: "Roda de dança da B13 com fumaça no arraiá" },
  { src: "img/b13-foto-01.jpg", alt: "Integrantes da Quadrilha B13 em apresentação" },
  { src: "img/b13-foto-04.jpg", alt: "Integrantes da Quadrilha B13 em apresentação" },
  { src: "img/b13-foto-05.jpg", alt: "Integrantes da Quadrilha B13 em apresentação" },
  { src: "img/b13-foto-07.jpg", alt: "Integrantes da Quadrilha B13 em apresentação" },
  { src: "img/b13-foto-08.jpg", alt: "Integrantes da Quadrilha B13 em apresentação" },
  { src: "img/b13-foto-09.jpg", alt: "Integrantes da Quadrilha B13 em apresentação" },
  { src: "img/b13-foto-10.jpg", alt: "Integrantes da Quadrilha B13 em apresentação" },
  { src: "img/b13-foto-11.jpg", alt: "Integrantes da Quadrilha B13 em apresentação" },
  { src: "img/b13-foto-13.jpg", alt: "Integrantes da Quadrilha B13 em apresentação" },
  { src: "img/b13-foto-14.jpg", alt: "Integrantes da Quadrilha B13 em apresentação" },
];
