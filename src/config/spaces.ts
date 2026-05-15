export interface Space {
  id: string;
  name: string;
  subtitle: string;
  capacity: string;
  priceLabel: string;
  description: string;
  features: string[];
  images: string[];
  whatsappMessage: string;
}

export const auditorio: Space = {
  id: "auditorio",
  name: "Auditório",
  subtitle: "Onde grandes ideias ganham palco, voz e conexão.",
  capacity: "Até 130 pessoas",
  priceLabel: "A partir de R$ 1.500 / meio período",
  description: "Painel de LED, sistema audiovisual completo, iluminação cênica e integração com o Lounge Connect para networking pós-evento. Formato Compacto com mesas para até 36 pessoas ou formato Full com até 130 cadeiras.",
  features: [
    "Formato Compacto — até 36 pessoas em mesas",
    "Formato Full — até 130 cadeiras",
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
  images: ["/images/privativa-1.png", "/images/privativa-2.jpg"],
  whatsappMessage: "Olá! Tenho interesse na Sala Privativa. Gostaria de mais informações.",
};

export const salasReuniao: Space[] = [
  {
    id: "handybot",
    name: "Sala Handybot",
    subtitle: "O espaço ideal para ideias que crescem quando compartilhadas.",
    capacity: "Até 13 pessoas",
    priceLabel: "A partir de R$ 120/h",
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
    priceLabel: "A partir de R$ 80/h",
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
    priceLabel: "A partir de R$ 80/h",
    description: "Encontros estratégicos, mentorias, planejamentos e atendimento a clientes.",
    features: ["Ambiente climatizado", "Wi-Fi de alta velocidade", "Mesa de reunião confortável", "Cadeiras ergonômicas", "Ambiente reservado e silencioso"],
    images: ["/images/beaze-1.jpg", "/images/beaze-2.png", "/images/beaze-3.png"],
    whatsappMessage: "Olá! Gostaria de reservar a Sala Beaze.",
  },
];

export interface ExtraSpace {
  id: string;
  name: string;
  priceLabel: string;
  image: string;
}

export const extras: ExtraSpace[] = [
  { id: "estacoes", name: "Estações Compartilhadas", priceLabel: "A partir de R$ 60 / meio período", image: "/images/estacao-1.png" },
  { id: "unilife", name: "Sala Uni Life", priceLabel: "A partir de R$ 60/h", image: "/images/unilife-1.jpg" },
  { id: "cabine", name: "Cabine Acústica", priceLabel: "Inclusa nos planos", image: "/images/cabine-acustica.jpg" },
  { id: "jogos", name: "Sala de Jogos", priceLabel: "Inclusa para membros", image: "/images/sala-jogos.jpg" },
];
