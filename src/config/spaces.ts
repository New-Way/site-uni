export interface Space {
  id: string;
  name: string;
  subtitle: string;
  capacity: string;
  priceLabel: string;
  prices?: { label: string; value: string }[];
  description: string;
  features: string[];
  images: string[];
  whatsappMessage: string;
}

export const auditorio: Space = {
  id: "auditorio",
  name: "Auditório",
  subtitle: "Onde grandes ideias ganham palco, voz e conexão.",
  capacity: "Até 120 pessoas",
  priceLabel: "A partir de R$ 1.600 / 4 horas",
  description: "Painel de LED, sistema audiovisual completo, iluminação cênica e integração com o Lounge Connect para networking pós-evento. Formato Compacto com mesas para até 36 pessoas ou formato Full com até 120 cadeiras.",
  features: [
    "Formato Compacto — até 36 pessoas em mesas",
    "Formato Full — até 120 cadeiras",
    "Painel de LED para apresentações de alto impacto",
    "Sistema audiovisual completo",
    "Layout versátil — palestra, workshop, convenção",
    "Lounge Connect integrado para networking",
    "Equipe de suporte dedicada",
  ],
  images: ["/images/auditorio-1.jpg", "/images/auditorio-2.jpg", "/images/auditorio-3.jpg"],
  whatsappMessage: "Olá! Gostaria de saber mais sobre o Auditório Uni para um evento.",
};

export const salaPrivativa: Space = {
  id: "sala-privativa",
  name: "Sala Privativa",
  subtitle: "Seu escritório dentro de um ecossistema que impulsiona.",
  capacity: "Até 24 posições",
  priceLabel: "Sob consulta — plano empresarial",
  description: "Exclusividade de um escritório próprio com toda a energia e as oportunidades do ecossistema Uni. Ideal para operações, times de tecnologia e expansão.",
  features: [
    "24 posições individuais de trabalho",
    "Cadeiras ergonômicas + gaveteiros individuais",
    "2 monitores de TV para dashboards e reuniões",
    "Ar-condicionado dedicado",
    "Armários de apoio + infraestrutura completa",
  ],
  images: ["/images/privativa-1.jpg", "/images/privativa-2.jpg", "/images/privativa-3.jpg"],
  whatsappMessage: "Olá! Tenho interesse na Sala Privativa. Gostaria de mais informações.",
};

export const salasReuniao: Space[] = [
  {
    id: "handybot",
    name: "Sala Handybot",
    subtitle: "O espaço ideal para ideias que crescem quando compartilhadas.",
    capacity: "Até 14 pessoas",
    priceLabel: "A partir de R$ 150/h",
    prices: [
      { label: "Hora", value: "R$ 150" },
      { label: "Período (4h)", value: "R$ 525" },
      { label: "Diária (8h)", value: "R$ 1.030" },
    ],
    description: "Ideal para workshops, treinamentos, brainstormings e apresentações com equipes maiores.",
    features: ["Ambiente climatizado", "Wi-Fi de alta velocidade", "Mesa ampla e confortável", "Iluminação agradável", "Ambiente reservado e silencioso"],
    images: ["/images/handybot-1.jpg", "/images/handybot-2.png"],
    whatsappMessage: "Olá! Gostaria de reservar a Sala Handybot.",
  },
  {
    id: "dimi",
    name: "Sala Dimi",
    subtitle: "Onde estratégia, conexão e boas decisões encontram o ambiente certo.",
    capacity: "Até 7 pessoas",
    priceLabel: "A partir de R$ 100/h",
    prices: [
      { label: "Hora", value: "R$ 100" },
      { label: "Período (4h)", value: "R$ 350" },
      { label: "Diária (8h)", value: "R$ 690" },
    ],
    description: "Reuniões executivas, alinhamentos de equipe, mentorias e fechamentos comerciais.",
    features: ["Ambiente climatizado", "Wi-Fi de alta velocidade", "Mesa de reunião confortável", "Poltronas ergonômicas", "Fácil acesso e estacionamento"],
    images: ["/images/dimi-1.jpg", "/images/dimi-2.jpg"],
    whatsappMessage: "Olá! Gostaria de reservar a Sala Dimi.",
  },
  {
    id: "beaze",
    name: "Sala Beaze",
    subtitle: "Onde boas conversas se transformam em grandes decisões.",
    capacity: "Até 7 pessoas",
    priceLabel: "A partir de R$ 100/h",
    prices: [
      { label: "Hora", value: "R$ 100" },
      { label: "Período (4h)", value: "R$ 350" },
      { label: "Diária (8h)", value: "R$ 690" },
    ],
    description: "Encontros estratégicos, mentorias, planejamentos e atendimento a clientes.",
    features: ["Ambiente climatizado", "Wi-Fi de alta velocidade", "Mesa de reunião confortável", "Cadeiras ergonômicas", "Ambiente reservado e silencioso"],
    images: ["/images/beaze-1.jpg", "/images/beaze-2.png", "/images/beaze-3.png"],
    whatsappMessage: "Olá! Gostaria de reservar a Sala Beaze.",
  },
];

export const extras: Space[] = [
  {
    id: "estacoes",
    name: "Estações Compartilhadas",
    subtitle: "Liberdade para trabalhar. Estrutura para crescer.",
    capacity: "Flexível",
    priceLabel: "A partir de R$ 335 / mês",
    description: "Estações de trabalho prontas para uso com cadeiras ergonômicas, Wi-Fi de alta velocidade e ambiente corporativo moderno. Day use de 4 ou 8 horas, ou planos mensais de 10 dias, 12 dias e uso ilimitado.",
    features: [
      "Estação de trabalho pronta para uso",
      "Cadeiras ergonômicas",
      "Wi-Fi de alta velocidade",
      "Ambiente climatizado e inspirador",
      "Networking natural no ecossistema Uni",
    ],
    images: ["/images/estacao-1.png", "/images/estacao-2.png", "/images/estacao-3.png"],
    whatsappMessage: "Olá! Gostaria de saber mais sobre as estações compartilhadas.",
  },
  {
    id: "unilife",
    name: "Sala Uni Life",
    subtitle: "Um espaço pensado para cuidar, conectar e transformar.",
    capacity: "Individual",
    priceLabel: "A partir de R$ 80/h",
    prices: [
      { label: "Hora", value: "R$ 80" },
      { label: "Período (4h)", value: "R$ 280" },
      { label: "Diária (8h)", value: "R$ 550" },
    ],
    description: "Ambiente para atendimentos terapêuticos, sessões individuais e experiências de bem-estar. Iluminação dimerizada, céu estrelado e caixa orgônica integrada.",
    features: [
      "Chaise e poltronas confortáveis",
      "Iluminação dimerizada",
      "Céu estrelado",
      "Caixa orgônica integrada",
      "Ambiente reservado e acolhedor",
    ],
    images: ["/images/unilife-1.jpg"],
    whatsappMessage: "Olá! Gostaria de saber mais sobre a Sala Uni Life.",
  },
  {
    id: "cabine",
    name: "Cabine Acústica",
    subtitle: "Privacidade e foco para chamadas e reuniões rápidas.",
    capacity: "1–2 pessoas",
    priceLabel: "Inclusa nos planos",
    description: "Booth acústico com isolamento sonoro para chamadas, videoconferências e momentos de concentração total.",
    features: [
      "Isolamento acústico",
      "Mesa de apoio funcional",
      "Iluminação dedicada",
      "Porta de vidro com privacidade",
    ],
    images: ["/images/cabine-acustica.jpg"],
    whatsappMessage: "Olá! Gostaria de saber mais sobre a cabine acústica.",
  },
  {
    id: "jogos",
    name: "Sala de Jogos",
    subtitle: "Descompressão que recarrega a criatividade.",
    capacity: "Livre",
    priceLabel: "Inclusa para membros",
    description: "Espaço de descompressão com sinuca, ping-pong e área de convivência. Pausa estratégica para recarregar e voltar com mais energia.",
    features: [
      "Mesa de sinuca",
      "Mesa de ping-pong",
      "Área de convivência",
      "Ambiente descontraído",
    ],
    images: ["/images/sala-jogos.jpg"],
    whatsappMessage: "Olá! Gostaria de conhecer a Uni Connect.",
  },
];
