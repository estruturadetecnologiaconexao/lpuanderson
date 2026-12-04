// Toda a copy da página (final, conforme briefing de 03/12) e os caminhos de mídia.
// Para trocar uma foto ou vídeo: coloque o arquivo em /public/media e preencha o caminho aqui.
// Campo `src: null` mostra um espaço reservado discreto até o material chegar.

export const hero = {
  eyebrow: 'Engenheiro agrônomo · Especialista em manejo da manga · Vale do São Francisco',
  headline: 'A sua safra de manga se decide muito antes da florada.',
  headlineB: 'Flor ou folha? A planta decide antes de você ver.', // teste A/B: ?h=b
  sub: 'Acompanhamento técnico de perto, em cada fase do pomar: poda, PBZ, maturação de ramos, indução floral e florada. Para o produtor que quer decidir certo, na hora certa.',
  // TROCAR: foto do Uanderson de pé entre as mangueiras carregadas (captação 07/12)
  image: { src: '/media/uanderson-retrato.webp', alt: 'Uanderson Souza, engenheiro agrônomo' },
}

export const form = {
  title: 'Conte como está a sua área',
  button: 'Quero conversar sobre a minha área',
  note: 'O retorno é feito pelo WhatsApp.',
  areaOptions: ['Até 5 ha', '5 a 20 ha', '20 a 50 ha', 'Acima de 50 ha', 'Ainda vou plantar'],
  phaseOptions: ['Poda', 'PBZ', 'Maturação de ramos', 'Indução floral', 'Florada', 'Frutificação/colheita', 'Implantação'],
  challengeOptions: ['Indução e florada', 'Doenças e pragas', 'Irrigação e nutrição', 'Quero acompanhamento completo', 'Outro'],
  courseLabel: 'Quero ser avisado quando abrir o curso sobre manga',
  consentLabel: 'Autorizo o contato pelo WhatsApp e concordo com a política de privacidade.',
}

export const proof = {
  title: 'Isso aqui não é foto de banco de imagem. É o meu dia a dia.',
  videos: [
    { caption: 'Poda: a primeira decisão do ciclo', src: null, poster: null },
    { caption: 'Indução floral: flor ou folha', src: null, poster: null },
    { caption: 'O que eu observo quando chego num pomar', src: null, poster: null },
  ],
  photos: [
    { alt: 'Uanderson analisando ramo', src: null },
    { alt: 'Conversa com produtor', src: null },
    { alt: 'Mãos na gema', src: null },
    { alt: 'Pomar em florada', src: null },
    { alt: 'Inspeção de folha', src: null },
    { alt: 'Caminhada entre as linhas', src: null },
  ],
  // Só entra no ar com depoimentos reais e autorizados: { name, place, video, poster }
  testimonials: [],
}

export const about = {
  title: 'Antes de ser agrônomo, eu fui o produtor.',
  text: 'Eu nasci e cresci na roça, vendo meu pai produzir manga com dificuldade. Vi técnico prometer o que não aconteceu e vi o que uma decisão errada custava para a nossa casa. Em 2019, assumi a administração das roças da família. Fiz o técnico agrícola, me formei em Agronomia e hoje acompanho produtores de manga no Vale do São Francisco, do lado deles, no dia a dia do pomar.',
  // TROCAR: Uanderson sorrindo no pomar da família, plano médio
  image: { src: '/media/uanderson-retrato.webp', alt: 'Uanderson Souza' },
  timeline: [
    { year: '2014', label: 'Técnico agrícola' },
    { year: '2018', label: 'Entrada em Agronomia' },
    { year: '2019', label: 'À frente das roças da família' },
    { year: '2025', label: 'Engenheiro agrônomo formado' },
  ],
  quote: 'Quando eu entro na sua propriedade, eu sei o que está em jogo.',
}

export const pains = {
  title: 'Onde a safra costuma se perder',
  items: [
    { title: 'Veio folha onde era pra vir flor', text: 'Na indução floral a planta decide entre flor e folha. Quando vem folha, a produtividade daquela safra vai embora.', src: null },
    { title: 'A chuva chegou na florada', text: 'No Vale, as chuvas vão de dezembro a maio. Chuva na florada e na frutificação pede atenção redobrada contra doenças.', src: null },
    { title: 'A mistura queimou a folha', text: 'Produtos que não combinam na mesma calda causam fitotoxidez: folha queimada, mancha, flor perdida.', src: null },
    { title: 'A mesma água o ano inteiro', text: 'Cada fase da mangueira pede um manejo de irrigação. Água fora de hora puxa folha, enfraquece a florada e pesa no fruto.', src: null },
  ],
  closing: 'Nenhuma dessas decisões se resolve só pelo calendário. Elas se resolvem olhando a planta.',
  button: 'Quero acompanhamento na minha área',
}

export const steps = {
  title: 'Como eu trabalho com o produtor',
  items: [
    { title: 'Conversa inicial', text: 'Você me conta como está a área, a fase do pomar e o que tem preocupado você.' },
    { title: 'Visita e diagnóstico', text: 'Eu vou até a propriedade, entendo em que fase cada talhão está e o histórico da área.' },
    { title: 'Plano por fase', text: 'Organizamos as decisões de poda, PBZ, maturação, indução, irrigação, nutrição e fitossanidade para a sua realidade.' },
    { title: 'Acompanhamento de perto', text: 'Eu acompanho como a planta responde e ajusto junto com você, sem deixar você sozinho na hora da decisão.' },
  ],
  note: 'Atendo áreas pequenas, médias e grandes, inclusive quem está começando na manga.',
}

export const diff = {
  title: 'Em 15 dias, muita coisa acontece num pomar de manga.',
  common: { label: 'O comum no mercado', items: ['Visita pontual', 'Recomendação e retorno só semanas depois', 'Pouca convivência com o dia a dia da área'] },
  mine: { label: 'Como eu trabalho', items: ['Presença frequente no campo', 'Ajuste conforme a planta responde', 'Conversa direta, na língua do produtor'] },
  closing: 'Não é ir mais vezes por ir. É estar lá quando a decisão importa.',
  // TROCAR: Uanderson conversando com um produtor
  image: { src: null, alt: 'Uanderson conversando com produtor no pomar' },
}

export const faq = [
  { q: 'Vocês atendem qual região?', a: 'Hoje, produtores do Vale do São Francisco. Para outras regiões, me chame e a gente avalia.' },
  { q: 'Atende área pequena?', a: 'Sim. Atendo áreas pequenas, médias e grandes.' },
  { q: 'Estou começando na manga. Serve para mim?', a: 'Serve. O acompanhamento ajuda justamente a não repetir os erros mais caros do começo.' },
  { q: 'Você garante a florada?', a: 'Não. Ninguém sério garante florada. O que eu faço é acompanhar de perto para que cada decisão seja tomada no momento certo.' },
  { q: 'Vocês indicam produtos específicos?', a: 'As recomendações são feitas para cada área, depois do diagnóstico, e nunca por receita pronta.' },
  { q: 'Como é o primeiro contato?', a: 'Você preenche o formulário e eu retorno pelo WhatsApp para entender a sua área.' },
]

export const finalCta = {
  title: 'Quem vive a manga, explica a manga.',
  text: 'Se a sua área está entrando em poda, indução ou florada, este é o momento de conversar.',
  // TROCAR: Uanderson caminhando no pomar ao pôr do sol
  image: { src: null, alt: 'Pomar de manga ao pôr do sol' },
}

export const footer = {
  region: 'Atendimento no Vale do São Francisco · Petrolina, Juazeiro e região',
  instagram: { handle: '@uandersonsouza.eng', url: 'https://www.instagram.com/uandersonsouza.eng/' },
}

export const thankYou = {
  // Lead vai direto para o WhatsApp: a confirmação só acontece quando a pessoa envia a mensagem.
  title: 'Falta só um toque.',
  text: 'Envie a mensagem que abriu no seu WhatsApp. Ela já vai com os dados da sua área e eu respondo por lá.',
  button: 'Enviar no WhatsApp',
  hint: 'Não abriu? Toque no botão acima.',
}
