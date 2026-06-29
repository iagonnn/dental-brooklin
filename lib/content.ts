// Dados compartilhados do site (PT-BR). Copy provisória — refinamos depois.

export const CLINIC = {
  name: "Dental Brooklin",
  phone: "+55 (11) 94018-6901",
  whatsapp: "https://wa.me/5511940186901",
  email: "contato@dentalbrooklin.com.br",
  instagram: "https://www.instagram.com/dental_brooklin/",
  address: "Rua Álvaro Rodrigues, 140 - Vila Cordeiro, São Paulo - SP",
  hours: "09h às 18h",
};

export const STATS = [
  { value: "13+", label: "Anos no Brooklin" },
  { value: "5,0", label: "Nota no Google" },
  { value: "2 mil+", label: "Pacientes atendidos" },
];

export const SERVICES = [
  {
    title: "Clínica Geral",
    text: "Nossa clínica geral foca em manter a sua saúde bucal em dia, com prevenção, diagnóstico precoce e tratamentos eficazes para dentes e gengivas saudáveis por toda a vida.",
    items: [
      "Avaliação e diagnóstico",
      "Limpeza profissional",
      "Documentação digital",
      "Tratamento de gengiva",
      "Restaurações",
    ],
    img: "65faYj1N1G0nWtw0",
  },
  {
    title: "Estética Dental",
    text: "Realce a beleza do seu sorriso com tratamentos estéticos avançados que melhoram cor, formato, alinhamento e harmonia geral.",
    items: [
      "Clareamento",
      "Lentes & Facetas",
      "Harmonização do sorriso",
      "Contorno dental",
      "Facetas & resinas",
    ],
    img: "6xJswhAKPd9O4SPg",
  },
  {
    title: "Reabilitação Oral",
    text: "Devolva função, conforto e confiança com soluções duráveis que reparam dentes danificados ou ausentes, com técnicas modernas.",
    items: [
      "Implantes Dentários",
      "Coroas & próteses",
      "Próteses (total & parcial)",
      "Restaurações indiretas",
      "Reconstrução dental",
    ],
    img: "eYVzwTz7krbFKILm",
  },
  {
    title: "Ortodontia & Invisalign",
    text: "Alinhe os dentes e corrija a mordida com Invisalign e ortodontia personalizada, com conforto, eficácia e resultados duradouros.",
    items: [
      "Alinhadores Invisalign",
      "Aparelhos estéticos",
      "Correção de mordida",
      "Ortodontia preventiva",
      "Contensão",
    ],
    img: "4xOHz6IaBE88f4Hz",
  },
];

export const PROCESS = [
  {
    step: "Passo 1",
    title: "Agende sua avaliação",
    text: "Marque no melhor horário pelo nosso atendimento ágil e tenha uma experiência tranquila desde o primeiro contato.",
    img: "2qMzNaUVfi1OHTrH",
  },
  {
    step: "Passo 2",
    title: "Consulta personalizada",
    text: "Converse com nossas especialistas para entender suas necessidades e receber um plano de tratamento sob medida.",
    img: "Nf5MSvE9Wt31ZGty",
  },
  {
    step: "Passo 3",
    title: "Comece seu tratamento",
    text: "Iniciamos o cuidado com tecnologia de ponta, materiais de alta qualidade e total atenção ao seu conforto.",
    img: "JZhhCdQ7HnsFp7PH",
  },
];

export const TESTIMONIALS = [
  {
    name: "Mariana Souza",
    text: "Eu tinha medo de dentista e na Dental Brooklin isso acabou. A equipe explicou cada etapa com calma e cuidado. Nota 10!",
    img: "dXP8tfXxDte2pd4a",
  },
  {
    name: "Carlos Andrade",
    text: "Depois de anos escondendo meus dentes, fiz lentes aqui. O resultado ficou super natural! As dentistas ouviram meus objetivos e superaram as expectativas.",
    img: "5qWx3YUHQQHhBq5l",
  },
  {
    name: "Juliana Martins",
    text: "Atendimento atencioso e sem pressa do começo ao fim. Me senti acolhida e segura em cada consulta. Recomendo muito!",
    img: "XvDsTSNFzzQC1OSu",
  },
];

export const TEAM = [
  { name: "Dra. Geane Cruz", role: "Ortodontia & Invisalign", img: "6l0GL5Rq17nNYEGm" },
  { name: "Equipe Brooklin", role: "Atendimento", img: "IXzsQK4iP9slrkxD" },
  { name: "Dra. Priscila Bessa", role: "Cirurgiã-Dentista", img: "MmXqioRe3iBbaqKH" },
  { name: "Equipe Brooklin", role: "Implantodontia & Próteses", img: "esnrW7LxzkDA7yh7" },
  { name: "Equipe Brooklin", role: "Recepção", img: "U2v5xYQah3dpakVI" },
  { name: "Equipe Brooklin", role: "Higiene & Prevenção", img: "gwZvyNCBhIa0xKlj" },
];

export const FAQ = [
  {
    q: "Como funciona o atendimento sem convênios?",
    a: "Nosso atendimento é estritamente particular. Você paga direto à clínica e recebe toda a documentação para solicitar reembolso ao seu plano, se tiver.",
  },
  {
    q: "A avaliação inicial para novos pacientes tem custo?",
    a: "Para Invisalign e Implantes, a primeira avaliação é cortesia, com análise clínica e mapeamento digital das suas necessidades.",
  },
  {
    q: "Quais os principais tratamentos da clínica?",
    a: "Implantes, Invisalign, clareamento, lentes, estética dental, próteses e ortodontia avançada com a Dra. Geane Cruz e a Dra. Priscila Bessa.",
  },
  {
    q: "Onde a clínica está localizada na Zona Sul?",
    a: "Na Rua Álvaro Rodrigues, 140, Vila Cordeiro, no coração do Brooklin, com fácil acesso e estrutura premium.",
  },
  {
    q: "Vocês atendem por reembolso de plano?",
    a: "Sim. O atendimento é particular e fornecemos toda a documentação para você solicitar o reembolso junto ao seu convênio.",
  },
];

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  img: string;
};

export const POSTS: Post[] = [
  {
    slug: "5-signs-you-need-a-dental-checkup",
    title: "5 sinais de que você precisa de uma avaliação",
    excerpt:
      "Dor, sangramento, sensibilidade, mau hálito: cinco sinais de que é hora de marcar a sua avaliação odontológica.",
    img: "WOdRu6nECOIARWYb",
  },
  {
    slug: "professional-vs.-regular-clinic",
    title: "Clínica particular vs. convênio",
    excerpt:
      "Entenda as diferenças entre o atendimento particular e por convênio e descubra o que vale mais a pena para o seu sorriso.",
    img: "Nf5MSvE9Wt31ZGty",
  },
  {
    slug: "your-child-s-first-dentist-visit",
    title: "A primeira ida da criança ao dentista",
    excerpt:
      "Como preparar seu filho para a primeira consulta e tornar a experiência leve, tranquila e positiva.",
    img: "HdtUrSQ9fE1eelCf",
  },
  {
    slug: "guide-to-healthy-smile",
    title: "Guia para um sorriso saudável",
    excerpt:
      "Hábitos simples do dia a dia que mantêm dentes e gengivas saudáveis e o seu sorriso bonito por muito mais tempo.",
    img: "bRAh1sbadmCrfYXa",
  },
  {
    slug: "5-common-dental-myths",
    title: "5 mitos comuns da odontologia",
    excerpt:
      "Clareamento enfraquece o dente? Fio dental não é necessário? Desvendamos os mitos mais comuns sobre saúde bucal.",
    img: "6xJswhAKPd9O4SPg",
  },
  {
    slug: "importance-of-dental-checkup",
    title: "A importância da avaliação odontológica",
    excerpt:
      "Por que as avaliações regulares são essenciais para prevenir problemas e manter a saúde do seu sorriso em dia.",
    img: "eYVzwTz7krbFKILm",
  },
];

export const INSTAGRAM = [
  "0vW6pzLVGqhpy41o",
  "LtalVsJMztTvGnJs",
  "4xOHz6IaBE88f4Hz",
  "XvDsTSNFzzQC1OSu",
  "bRAh1sbadmCrfYXa",
  "6xJswhAKPd9O4SPg",
];
