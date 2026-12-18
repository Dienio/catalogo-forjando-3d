"use client";

import React, { useState, useMemo, useEffect } from "react";

// ================================================================
// CONFIGURAÇÃO
// ================================================================
const WHATSAPP_NUMERO = "5511965969909";
const INSTAGRAM_URL = "https://www.instagram.com/3d.forjando";
const PRODUTOS_POR_PAGINA = 12;

const BRAND = {
  gold: "#D4A017",
  goldLight: "#F5C842",
  orange: "#FF6B00",
  red: "#8B0000",
  fire1: "rgba(255, 107, 0, 0.9)",
  fire2: "rgba(255, 60, 0, 0.6)",
  fire3: "rgba(212, 160, 23, 0.4)",
  fire4: "rgba(255, 200, 0, 0.2)",
};


const CATEGORIAS: Record<string, string[]> = {
  "Times de Futebol": [
    "Corinthians", "Flamengo", "São Paulo FC", "Palmeiras",
    "Atletico Mineiro", "Vasco da Gama", "Sport Recife", "Santos"
  ],

  "Animes / Mangás": [
    "Dragon Ball", "Naruto", "One Piece", "Demon Slayer"
  ],

  "Cavaleiros do Zodíaco": [
    "Cavaleiros de Ouro",
    "Cavaleiros de Bronze"
  ],

  "Filmes": [
    "Marvel", "DC", "Ficção Científica", "Terror",
    "Ação", "Comédia", "Fantasia"
  ],

  "Séries": [
    "Breaking Bad", "Game of Thrones", "The Boys"
  ],

  "Esporte": [
    "Futebol", "Luta", "Basquete"
  ],

  "Jogos": [
    "Red Dead Redemption", "God of War",
    "Dark Souls", "Mortal Kombat"
  ],

  "Carros / Motos": [
    "Clássicos", "Esportivos", "Motos"
  ],
};


// Etapas oficiais da fila de produção. Mantenha esta ordem.
const ETAPAS_PRODUCAO = [
  "Fatiamento",
  "Impressão",
  "Lava e Cura",
  "Acabamento",
  "Montagem",
  "Primer",
  "Pintura",
  "Conclusão",
] as const;

type EtapaProducao = (typeof ETAPAS_PRODUCAO)[number];

type ItemFila = {
  id: number;
  nome: string;
  imagem: string;
  status: EtapaProducao;
  progresso: number;
  previsao: string;
};

// Edite os itens abaixo para atualizar manualmente a fila exibida no catálogo.
const FILA_IMPRESSAO: ItemFila[] = [
  { id: 1, nome: "Mascote Gaviões", imagem: "/produtos/mascote-gavioes/gaviao1.jpg", status: "Lava e Cura", progresso: 65, previsao: "3 dias úteis" },
  { id: 2, nome: "Mascote Flamengo", imagem: "/produtos/mascote-flamengo/flamengo1.jpg", status: "Pintura", progresso: 80, previsao: "1 dia útil" },
];

const STATUS_LABEL: Record<EtapaProducao, string> = {
  "Fatiamento": "🧩 Fatiamento",
  "Impressão": "🖨️ Impressão",
  "Lava e Cura": "🧼 Lava e Cura",
  "Acabamento": "🛠️ Acabamento",
  "Montagem": "🧲 Montagem",
  "Primer": "🎨 Primer",
  "Pintura": "🖌️ Pintura",
  "Conclusão": "✅ Conclusão",
};

const STATUS_COLOR: Record<EtapaProducao, string> = {
  "Fatiamento": "#64748B",
  "Impressão": "#3B82F6",
  "Lava e Cura": "#06B6D4",
  "Acabamento": "#F59E0B",
  "Montagem": "#8B5CF6",
  "Primer": "#A855F7",
  "Pintura": "#EC4899",
  "Conclusão": "#22C55E",
};

const DEPOIMENTOS = [
  { id: 1, nome: "Carlos M.", texto: "Peça excepcional! Acabamento artesanal impecável, cada detalhe foi executado com maestria. Uma obra de arte que valoriza minha coleção.", avaliacao: 5 },
  { id: 2, nome: "Fernanda S.", texto: "Presente perfeito. A qualidade supera em muito o que se encontra no mercado. Entrega pontual e embalagem excelente.", avaliacao: 5 },
  { id: 3, nome: "Ricardo T.", texto: "Colecionador há mais de 15 anos e posso afirmar: nunca vi acabamento assim. O nível de detalhamento é extraordinário.", avaliacao: 5 },
];

const PARCEIROS = [
  {
    id: 1,
    nome: "Zeu_arts3d",
    especialidade: "Modelador",
    foto: "/parceiros/Zeu1.jpg",
    instagram: "https://www.instagram.com/zeu_arts3d?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==",
  },
  {
    id: 2,
    nome: "Caasimag",
    especialidade: "Produtos Magneticos",
    foto: "/parceiros/Caasimag2.jpg",
    instagram: "https://www.instagram.com/caasimag?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==",
  },
  {
    id: 3,
    nome: "Zenith_studios_",
    especialidade: "Modelador",
    foto: "/parceiros/Zenith3.jpg",
    instagram: "https://www.instagram.com/zenith_studios_?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==",
  },
  {
    id: 4,
    nome: "Jayo",
    especialidade: "Resinas 3D",
    foto: "/parceiros/Jayo4.jpg",
    instagram: "https://www.instagram.com/jayo_3d/",
  },
  {
    id: 5,
    nome: "Casa das Tintas Peniel",
    especialidade: "Tintas e Complementos",
    foto: "/parceiros/Casa das Tintas Peniel5.jpg",
    instagram: "https://www.instagram.com/casa_das_tintas_peniel/",
  },
  {
    id: 6,
    nome: "Aguardando",
    especialidade: "Espaço Disponivel",
    foto: "/parceiros/parceiro6.jpg",
    instagram: "https://instagram.com/",
  },
];

type Produto = {
  id: number;
  nome: string;
  produzidos: number;
  preco: string;
  escala: string;
  altura: string;
  prazo: number;
  categoria: string;
  subcategoria: string;
  descricao: string;
  imagens: string[];
};
const PRODUTOS_INICIAIS: Produto[] = [
  {
    id: 1,
    nome: "Mascote Gaviões",
    produzidos: 2,
    preco: "R$ 480,00",
    escala: "1:8",
    altura: "21cm",
    prazo: 20,
    categoria: "Times de Futebol",
    subcategoria: "Corinthians",
    descricao:
      "Action figure exclusivo do mascote dos Gaviões da Fiel. Produzido em resina de alta qualidade com pintura artesanal e acabamento premium. Peça única para verdadeiros colecionadores.",
    imagens: [
      "/produtos/mascote-gavioes/gaviao1.jpg",
      "/produtos/mascote-gavioes/gaviao2.jpg",
      "/produtos/mascote-gavioes/gaviao3.jpg",
    ],
  },

  {
    id: 2,
    nome: "Mascote São Paulo FC",
    produzidos: 2,
    preco: "R$ 500,00",
    escala: "1:8",
    altura: "24cm",
    prazo: 20,
    categoria: "Times de Futebol",
    subcategoria: "São Paulo FC",
    descricao:
  "Estátua colecionável do mascote do São Paulo Futebol Clube, produzida em resina de alta qualidade e pintada à mão livre. Desenvolvida na escala 1/6, a peça apresenta excelente riqueza de detalhes e acabamento premium. Possui encaixes com ímãs de neodímio, proporcionando montagem prática e segura. Uma peça exclusiva para torcedores e colecionadores apaixonados pelo Tricolor Paulista.",
    imagens: [
      "/produtos/mascote-sao-paulo/sao-paulo1.jpg",
      "/produtos/mascote-sao-paulo/sao-paulo2.jpg",
      "/produtos/mascote-sao-paulo/sao-paulo3.jpg",
    ],
  },

   {
    id: 3,
    nome: "Mascote Palmeiras",
    produzidos: 1,
    preco: "R$ 480,00",
    escala: "1:8",
    altura: "26cm",
    prazo: 20,
    categoria: "Times de Futebol",
    subcategoria: "Palmeiras",
    descricao:
      "Action figure do mascote oficial do Palmeiras, desenvolvido com alto nível de detalhamento para representar toda a força e tradição do clube. Produzido em resina de alta qualidade e finalizado com pintura artesanal, a peça destaca as cores verde e branco com acabamento fiel ao personagem original. Cada detalhe foi cuidadosamente trabalhado para transmitir a identidade do Verdão, resultando em uma peça robusta, expressiva e ideal para colecionadores que valorizam exclusividade e autenticidade. Uma representação premium de um dos maiores clubes do futebol brasileiro.",
    imagens: [
      "/produtos/mascote-palmeiras/palmeiras1.jpg",
    ],
  },

  {
    id: 4,
    nome: "Mascote Flamengo",
    produzidos: 4,
    preco: "R$ 450,00",
    escala: "1:8",
    altura: "30cm",
    prazo: 20,
    categoria: "Times de Futebol",
    subcategoria: "Flamengo",
    descricao:
      "Leve para sua coleção toda a paixão pelo Mengão com este incrível Mascote do Flamengo na escala 1/6. Produzido em resina de alta qualidade e totalmente pintado à mão, possui acabamento artesanal com excelente riqueza de detalhes. Conta com encaixes utilizando ímãs de neodímio, proporcionando uma montagem prática e segura. Uma peça exclusiva para colecionadores e torcedores apaixonados pelo Flamengo.",
    imagens: [
      "/produtos/mascote-flamengo/flamengo1.jpg",
      "/produtos/mascote-flamengo/flamengo2.jpg",
      "/produtos/mascote-flamengo/flamengo3.jpg",
    ],
  },

  {
    id: 5,
    nome: "Exterminador",
    produzidos: 1,
    preco: "R$ 650,00",
    escala: "1:6",
    altura: "33cm",
    prazo: 20,
    categoria: "Filmes",
    subcategoria: "Ação",
    descricao:
      "Inspirado em um dos maiores clássicos da ficção científica, este Action Figure do Exterminador do Futuro na escala 1/6 é produzido em resina de alta qualidade e totalmente pintado à mão, com acabamento premium e excelente riqueza de detalhes. Acompanha 2 heads extras e possui encaixes com ímãs de neodímio, garantindo uma montagem prática e segura. Uma peça exclusiva para fãs da franquia e colecionadores que buscam um item de alto padrão.",
    imagens: [
      "/produtos/exterminador/exterminador1.jpg",
      "/produtos/exterminador/exterminador2.jpg",
      "/produtos/exterminador/exterminador3.jpg",
      "/produtos/exterminador/exterminador4.jpg",
      "/produtos/exterminador/exterminador5.jpg",
    ],
  },

  {
    id: 6,
    nome: "Scorpion",
    produzidos: 1,
    preco: "R$ 680,00",
    escala: "1:6",
    altura: "33cm",
    prazo: 25,
    categoria: "Jogos",
    subcategoria: "Mortal Kombat",
    descricao:
      "Inspirado no lendário ninja de Mortal Kombat, este Action Figure do Scorpion na escala 1/6 é produzido em resina de alta qualidade e totalmente pintado à mão, com acabamento artesanal e excelente riqueza de detalhes. Acompanha 1 head extra e possui encaixes com ímãs de neodímio, proporcionando uma montagem prática e segura. Uma peça exclusiva para fãs da franquia e colecionadores que buscam qualidade, fidelidade e alto padrão. \"Get over here!\".",
    imagens: [
      "/produtos/scorpion/scorpion1.jpg",
      "/produtos/scorpion/scorpion2.jpg",
      "/produtos/scorpion/scorpion3.jpg",
      "/produtos/scorpion/scorpion4.jpg",
      "/produtos/scorpion/scorpion5.jpg",
    ],
  },

  {
    id: 7,
    nome: "Seya de Pegasus",
    produzidos: 1,
    preco: "R$ 800,00",
    escala: "1:6",
    altura: "33cm",
    prazo: 25,
    categoria: "Cavaleiros do Zodíaco",
    subcategoria: "Cavaleiros de Bronze",
    descricao:
      "Reviva toda a emoção de Cavaleiros do Zodíaco com este Action Figure do Seiya de Pégasus na escala 1/6. Produzido em resina de alta qualidade e totalmente pintado à mão, apresenta acabamento artesanal e excelente riqueza de detalhes. Possui encaixes com ímãs de neodímio, garantindo uma montagem prática e segura. Uma peça exclusiva para fãs do anime e colecionadores que buscam fidelidade ao personagem e acabamento premium.",
    imagens: [
      "/produtos/seya/seya1.jpg",
      "/produtos/seya/seya2.jpg",
      "/produtos/seya/seya3.jpg",
      "/produtos/seya/seya4.jpg",
    ],
  },
   {
    id: 8,
    nome: "Luffy de Monkey ",
    produzidos: 1,
    preco: "R$ 800,00",
    escala: "1:6",
    altura: "33cm",
    prazo: 30,
    categoria: "Animes / Mangás",
    subcategoria: "One Piece",
    descricao:
      "Com acabamento personalizado, efeitos de sombra e contraste cuidadosamente aplicados, a peça destaca a expressão marcante, o traje clássico e a intensidade do personagem em estilo colecionável premium. Ideal para fãs de One Piece, colecionadores e apaixonados por action figures exclusivas, esta versão do Luffy combina fidelidade visual, impacto estético e personalidade única para exposição em coleções, estantes ou ambientes geek.",
    imagens: [
      "/produtos/luffy-de-monkey/luffy1.jpg",
      "/produtos/luffy-de-monkey/luffy2.jpg",
      "/produtos/luffy-de-monkey/luffy3.jpg",
      "/produtos/luffy-de-monkey/luffy4.jpg",
      "/produtos/luffy-de-monkey/luffy5.jpg",
    ],
  },

   {
  id: 9,
    nome: "Frank Pica Pau ",
    produzidos: 1,
    preco: "R$ 500,00",
    escala: "1:6",
    altura: "30cm",
    prazo: 20,
    categoria: "Cartoons",
    subcategoria: "Pica Pau",
    descricao:
      "O inesquecível Frank, o famoso Puxa-Pena do desenho Pica-Pau, agora em uma incrível versão colecionável, Produzido em resina de alta qualidade, totalmente pintado à mão e com acabamento premium. Uma peça exclusiva, rica em detalhes e perfeita para fãs de clássicos da animação e colecionadores de Action Figures. Garanta já o seu e leve esse personagem icônico para sua coleção!.",
    imagens: [
      "/produtos/frank-puxa-pena/frank1.jpg",
      "/produtos/frank-puxa-pena/frank2.jpg",
      ],
   },
     {
    id: 10,
  nome: "Naruto Uzumaki",
  produzidos: 1,
  preco: "R$ 500,00",
  escala: "1:6",
  altura: "30cm",
  prazo: 25,
  categoria: "Animes / Mangás",
  subcategoria: "Naruto",
  descricao:
    "Reviva toda a emoção do universo ninja com este incrível Action Figure do Naruto Uzumaki na escala 1/6. Produzido em resina de alta qualidade e totalmente pintado à mão, com acabamento artesanal e riqueza de detalhes. Possui encaixes com ímãs de neodímio para uma montagem prática e segura.",
  imagens: [
    "/produtos/naruto/naruto1.jpg",
    "/produtos/naruto/naruto2.jpg",
    "/produtos/naruto/naruto3.jpg",
    "/produtos/naruto/naruto4.jpg",
  ],
},
   {
  id: 11,
  nome: "Homem-Aranha",
  produzidos: 1,
  preco: "R$ 650,00",
  escala: "1:6",
  altura: "30cm",
  prazo: 25,
  categoria: "Heróis",
  subcategoria: "Marvel",
  descricao:
    "Reviva toda a emoção do universo Marvel com este incrível Action Figure do Homem-Aranha na escala 1/6. Produzido em resina de alta qualidade e totalmente pintado à mão, com acabamento artesanal e riqueza de detalhes. Possui encaixes com ímãs de neodímio para uma montagem prática e segura.",
  imagens: [
    "/produtos/homem-aranha/homem-aranha1.jpg",
    "/produtos/homem-aranha/homem-aranha2.jpg",
    "/produtos/homem-aranha/homem-aranha3.jpg",
  ],
},


 
{
  id: 12,
  nome: "Shiryu de Dragão",
  produzidos: 1,
  preco: "R$ 650,00",
  escala: "1:6",
  altura: "30cm",
  prazo: 25,
  categoria: "Cavaleiros do Zodíaco",
  subcategoria: "Cavaleiros de Bronze",
  descricao:
    "Reviva toda a emoção de Cavaleiros do Zodíaco com este incrível Action Figure do Shiryu de Dragão na escala 1:6. Produzido em resina de alta qualidade e pintado à mão, possui acabamento artesanal, riqueza de detalhes e excelente fidelidade ao personagem. Conta com encaixes por ímãs de neodímio, proporcionando uma montagem prática e segura.",
  imagens: [
    "/produtos/shiryu/shiryu1.jpg",
    "/produtos/shiryu/shiryu2.jpg",
    "/produtos/shiryu/shiryu3.jpg",
    "/produtos/shiryu/shiryu4.jpg"
  ],
},

   {
  id: 13,
  nome: "John McClane (Bruce Willis)",
  produzidos: 1,
  preco: "R$ 350,00",
  escala: "1:8",
  altura: "24cm",
  prazo: 25,
  categoria: "Filmes",
  subcategoria: "Duro de Matar",
  descricao:
    "Reviva um dos maiores clássicos do cinema de ação com este incrível Action Figure de John McClane, personagem interpretado por Bruce Willis em Duro de Matar. Produzido em resina de alta qualidade e pintado à mão, a peça apresenta acabamento artesanal, riqueza de detalhes e excelente fidelidade ao personagem. Possui encaixes com ímãs de neodímio para uma montagem prática e segura.",
  imagens: [
    "/produtos/john-mcclane/john-mcclane1.jpg",
    "/produtos/john-mcclane/john-mcclane2.jpg",
    "/produtos/john-mcclane/john-mcclane3.jpg",
  ],
},


   {
  id:14, 
  nome: "Snorlax",
  produzidos: 1, 
  preco: "R$ 450,00", 
  escala: "1:10", 
  altura: "12cm",     
  prazo: 25, 
  categoria: "Games", 
  subcategoria: "Pokémon",
  descricao:
    "Um verdadeiro clássico da natureza em forma de colecionável! Este Action Figure de Snorlax retrata o icônico Pokémon descansando tranquilamente em um cenário natural repleto de detalhes: árvore frondosa, riacho cristalino e base rochosa. Produzido em resina de alta qualidade e pintado inteiramente à mão, o diorama apresenta acabamento artesanal, riqueza de cores e excelente fidelidade ao personagem, sendo uma peça perfeita para fãs e colecionadores de Pokémon.",
  imagens: [
    "/produtos/snorlax/snorlax1.jpg",
    "/produtos/snorlax/snorlax2.jpg",
    "/produtos/snorlax/snorlax3.jpg",
  ],
},
    

    {
  id:15,
  nome: "Lionel Messi",
  produzidos: 1,
  preco: "R$ 750,00",
  escala: "1:6",
  altura: "30cm",
  prazo: 25,
  categoria: "Esporte",
  subcategoria: "Futebol",
  descricao:
    "Celebre um dos momentos mais marcantes da história do futebol com este incrível Action Figure de Lionel Messi, retratado como campeão do mundo com a Seleção Argentina. A peça apresenta Messi vestindo a tradicional camisa albiceleste com o número 10 e segurando a tão desejada Taça da Copa do Mundo. Produzido em resina de alta qualidade e pintado inteiramente à mão, o colecionável recebe acabamento artesanal e riqueza de detalhes, valorizando características como o uniforme, a taça, a expressão facial e a composição da figura. Uma peça especial para fãs de futebol, admiradores de Messi e colecionadores que desejam eternizar a conquista do título mundial.",
  imagens: [
    "/produtos/lionel-Messi/messi1.jpg",
    "/produtos/lionel-Messi/messi2.jpg",
    "/produtos/lionel-Messi/messi3.jpg",
    "/produtos/lionel-Messi/messi4.jpg",
  ],
},

    {
      id: 16,
      nome: "Mascote Palmeiras 2",
      produzidos: 1,
      preco: "R$ 550,00",
      escala: "1:8",
      altura: "27cm",
      prazo: 25,
      categoria: "Times de Futebol",
      subcategoria: "Palmeiras",
      descricao:
        "Action figure do mascote oficial do Palmeiras, desenvolvido com alto nível de detalhamento para representar toda a força e tradição do clube. Produzido em resina de alta qualidade e finalizado com pintura artesanal, a peça destaca as cores verde e branco com acabamento fiel ao personagem original. Cada detalhe foi cuidadosamente trabalhado para transmitir a identidade do Verdão, resultando em uma peça robusta, expressiva e ideal para colecionadores que valorizam exclusividade e autenticidade. Uma representação premium de um dos maiores clubes do futebol brasileiro.",
      imagens: [
        "/produtos/mascote-palmeiras2/mascote-palmeiras21.jpg",
        "/produtos/mascote-palmeiras2/mascote-palmeiras22.jpg",
        "/produtos/mascote-palmeiras2/mascote-palmeiras23.jpg",
      ],
    },
  
   
 
   {
  id: 17,
  nome: "Mu de Áries",
  produzidos: 1,
  preco: "R$ 1.300,00",
  escala: "1:6",
  altura: "37cm",
  prazo: 30,
  categoria: "Cavaleiros do Zodíaco",
  subcategoria: "Cavaleiros de Ouro",
  descricao:
    "Action figure de Mu de Áries, um dos lendários Cavaleiros de Ouro de Atena, inspirado no universo de Cavaleiros do Zodíaco. Produzido em resina de alta qualidade, com armadura dourada ricamente detalhada e pintura artesanal de alto padrão. A peça apresenta os cabelos lilás característicos do personagem, armadura com acabamento metálico dourado e uma base temática especial com os símbolos do zodíaco. Uma representação imponente e exclusiva, ideal para colecionadores e fãs que desejam eternizar a grandiosidade dos Cavaleiros de Ouro. Uma peça premium para sua coleção.",
  imagens: [
    "/produtos/mu-de-aries/mu-de-aries1.jpg",
    "/produtos/mu-de-aries/mu-de-aries2.jpg",
    "/produtos/mu-de-aries/mu-de-aries3.jpg",
    "/produtos/mu-de-aries/mu-de-aries4.jpg",
    "/produtos/mu-de-aries/mu-de-aries5.jpg",
    "/produtos/mu-de-aries/mu-de-aries6.jpg",
  ],
},

   {   
  id: 17,
  nome: "Mascote Flamengo Libertadores",
  produzidos: 1,
  preco: "R$ 550,00",
  escala: "1:8",
  altura: "25cm",
  prazo: 30,
  categoria: "Times de Futebol",
  subcategoria: "Flamengo",
  descricao:
    "Action figure exclusivo do mascote do Flamengo, representado como um verdadeiro rei rubro-negro, sentado em um imponente trono vermelho com detalhes dourados. A peça apresenta o mascote com o uniforme tradicional do Flamengo, segurando a taça da Libertadores, acompanhado de uma bola de futebol. Produzido com riqueza de detalhes, pintura cuidadosamente trabalhada e acabamento premium. Uma peça imponente e especial para os torcedores apaixonados pelo Mengão e colecionadores.",

imagens: [
  "/produtos/Flamengo%20libertadores/flamengo-libertadores2.jpeg",
  "/produtos/Flamengo%20libertadores/flamengo-libertadores1.jpg",
  "/produtos/Flamengo%20libertadores/flamengo-libertadores3.jpeg"
  ],
},
];



    
function IconeWhatsApp({ className = "w-5 h-5", cor = "#22c55e" }: { className?: string; cor?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill={cor}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
  }
 
function IconeInstagram({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  );
}

function ModalFila({ dark, onFechar, fila, onAtualizarEtapa }: {
  dark: boolean;
  onFechar: () => void;
  fila: ItemFila[];
  onAtualizarEtapa: (id: number, etapa: EtapaProducao) => void;
}) {
  useEffect(() => {
    const h = (e: KeyboardEvent) => { if (e.key === "Escape") onFechar(); };
    document.addEventListener("keydown", h);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", h); document.body.style.overflow = ""; };
  }, [onFechar]);

  const bg = dark ? "#1a1a1a" : "#ffffff";
  const border = dark ? "#2a2a2a" : "#e5e7eb";
  const text = dark ? "#ffffff" : "#111111";
  const sub = dark ? "#888" : "#666";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ backgroundColor: "rgba(0,0,0,0.85)" }} onClick={onFechar}>
      <div className="rounded-2xl w-full max-w-lg max-h-[85vh] overflow-y-auto" style={{ backgroundColor: bg, border: `1px solid ${border}` }} onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between p-5" style={{ borderBottom: `1px solid ${border}` }}>
          <div>
            <h2 className="text-xl font-bold" style={{ color: text }}>Fila de Produção</h2>
            <p className="text-sm mt-0.5" style={{ color: sub }}>Pedidos em andamento</p>
          </div>
          <button onClick={onFechar} className="w-9 h-9 flex items-center justify-center rounded-full transition" style={{ backgroundColor: dark ? "#333" : "#f3f4f6", color: text }}>✕</button>
        </div>
        <div className="p-5 flex flex-col gap-4">
          {fila.length === 0 ? (
            <p className="text-center py-8" style={{ color: sub }}>Nenhum pedido em produção no momento.</p>
          ) : fila.map((item) => (
            <div key={item.id} className="rounded-xl p-4" style={{ backgroundColor: dark ? "#111" : "#f9f9f9", border: `1px solid ${border}` }}>
              <div className="flex items-center gap-4 mb-3">
                <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0" style={{ backgroundColor: dark ? "#222" : "#eee" }}>
                  <img src={item.imagem} alt={item.nome} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold truncate" style={{ color: text }}>{item.nome}</h3>
                  <span className="text-xs font-medium px-2 py-0.5 rounded-full mt-1 inline-block" style={{ backgroundColor: STATUS_COLOR[item.status] + "22", color: STATUS_COLOR[item.status] }}>
                    {STATUS_LABEL[item.status]}
                  </span>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-xs" style={{ color: sub }}>Previsão</p>
                  <p className="text-sm font-semibold" style={{ color: BRAND.gold }}>{item.previsao}</p>
                </div>
              </div>
              <label className="block text-sm font-medium mb-2" style={{ color: text }} htmlFor={`etapa-${item.id}`}>Alterar etapa manualmente</label>
              <select
                id={`etapa-${item.id}`}
                value={item.status}
                onChange={(e) => onAtualizarEtapa(item.id, e.target.value as EtapaProducao)}
                className="w-full rounded-lg px-3 py-2 mb-3 outline-none"
                style={{ backgroundColor: dark ? "#222" : "#fff", color: text, border: `1px solid ${border}` }}
              >
                {ETAPAS_PRODUCAO.map((etapa) => (
                  <option key={etapa} value={etapa}>{STATUS_LABEL[etapa]}</option>
                ))}
              </select>
              <div className="w-full rounded-full h-2" style={{ backgroundColor: dark ? "#333" : "#e5e7eb" }}>
                <div className="h-2 rounded-full transition-all" style={{ width: `${item.progresso}%`, background: `linear-gradient(90deg, #cc0000, #FF6B00, #FFD700, #22c55e)` }} />
              </div>
              <p className="text-xs mt-1 text-right" style={{ color: sub }}>{item.progresso}% concluído</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ModalDetalhes({ produto, dark, onFechar }: { produto: Produto; dark: boolean; onFechar: () => void }) {
  const [fotoAtiva, setFotoAtiva] = useState(0);

  const mensagem = `Olá! Gostaria de encomendar: *${produto.nome}* — Escala ${produto.escala} · Altura: ${produto.altura} (${produto.preco}). Poderia me fornecer mais informações?`;
  const whatsappLink = `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensagem)}`;

  useEffect(() => {
    const h = (e: KeyboardEvent) => { if (e.key === "Escape") onFechar(); };
    document.addEventListener("keydown", h);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", h); document.body.style.overflow = ""; };
  }, [onFechar]);

  const bg = dark ? "#111111" : "#ffffff";
  const bgCard = dark ? "#1a1a1a" : "#f9f9f9";
  const border = dark ? "#2a2a2a" : "#e5e7eb";
  const text = dark ? "#ffffff" : "#111111";
  const sub = dark ? "#888" : "#666";

  const prevFoto = () => setFotoAtiva((i) => (i - 1 + produto.imagens.length) % produto.imagens.length);
  const nextFoto = () => setFotoAtiva((i) => (i + 1) % produto.imagens.length);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ backgroundColor: "rgba(0,0,0,0.9)" }} onClick={onFechar}>
      <div className="rounded-2xl w-full max-w-4xl max-h-[95vh] overflow-y-auto" style={{ backgroundColor: bg, border: `1px solid ${border}` }} onClick={(e) => e.stopPropagation()}>
        <div className="flex flex-col md:flex-row">
          <div className="md:w-[55%] flex flex-col" style={{ backgroundColor: dark ? "#0d0d0d" : "#f3f4f6" }}>
            <div className="relative flex items-center justify-center" style={{ minHeight: "420px" }}>
              <img src={produto.imagens[fotoAtiva]} alt={produto.nome} className="w-full object-contain" style={{ maxHeight: "420px", padding: "16px" }} />
              {produto.imagens.length > 1 && (
                <>
                  <button onClick={prevFoto} className="absolute left-3 w-9 h-9 rounded-full flex items-center justify-center transition text-xl" style={{ backgroundColor: "rgba(0,0,0,0.5)", color: "#fff" }}>‹</button>
                  <button onClick={nextFoto} className="absolute right-3 w-9 h-9 rounded-full flex items-center justify-center transition text-xl" style={{ backgroundColor: "rgba(0,0,0,0.5)", color: "#fff" }}>›</button>
                </>
              )}
            </div>
            <div className="mx-4 mb-4 rounded-xl p-3" style={{ backgroundColor: dark ? "#1a1a1a" : "#fff3cd", border: `1px solid ${dark ? "#333" : "#ffc107"}` }}>
              <p className="text-xs leading-relaxed" style={{ color: dark ? "#aaa" : "#856404" }}>
                <strong>Esta imagem é do produto físico acabado</strong> (não inserimos imagens que não sejam do produto real). O resultado final pode variar conforme pintura e acabamento.
              </p>
            </div>
            <div className="flex justify-center gap-2 pb-4">
              {produto.imagens.map((_, i) => (
                <button key={i} onClick={() => setFotoAtiva(i)} className="w-2 h-2 rounded-full transition" style={{ backgroundColor: fotoAtiva === i ? BRAND.gold : (dark ? "#444" : "#ccc") }} />
              ))}
            </div>
            <p className="text-center text-xs pb-4" style={{ color: sub }}>Foto {fotoAtiva + 1} de {produto.imagens.length} — use os botões ← →</p>
          </div>
          <div className="md:w-[45%] p-6 flex flex-col gap-4">
            <div>
              <button onClick={onFechar} className="text-sm mb-3 flex items-center gap-1 transition hover:opacity-70" style={{ color: BRAND.gold }}>← Catálogo</button>
              <h2 className="text-2xl font-bold" style={{ color: text }}>{produto.nome}</h2>
              <p className="text-sm mt-1" style={{ color: sub }}>Escala {produto.escala} · Altura: {produto.altura} · {FILA_IMPRESSAO.filter(f => f.nome === produto.nome).length} em produção</p>
            </div>
            <div className="rounded-xl p-4" style={{ backgroundColor: bgCard, border: `1px solid ${border}` }}>
              <p className="text-xs font-semibold uppercase tracking-wide mb-1" style={{ color: sub }}>A partir de</p>
              <p className="text-2xl font-bold" style={{ color: text }}>{produto.preco}</p>
              <p className="text-xs mt-1" style={{ color: sub }}>Valor de referência para escala {produto.escala} · Altura: {produto.altura}; pode variar se escolher outra escala.{" "}<strong style={{ color: BRAND.orange }}>O frete não está incluído.</strong></p>
            </div>
            <div style={{ borderTop: `1px solid ${border}`, paddingTop: "12px" }}>
              {[["Categoria", produto.categoria], ["Subcategoria", produto.subcategoria], ["Prazo (dias úteis)", String(produto.prazo)]].map(([label, value]) => (
                <div key={label} className="flex items-center justify-between py-2" style={{ borderBottom: `1px solid ${border}` }}>
                  <span className="text-sm" style={{ color: sub }}>{label}</span>
                  <span className="text-sm font-semibold" style={{ color: text }}>{value}</span>
                </div>
              ))}
            </div>
            <p className="text-sm leading-relaxed" style={{ color: sub }}>{produto.descricao}</p>
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="w-full py-4 rounded-xl font-bold text-base text-center flex items-center justify-center gap-2 transition mt-auto" style={{ backgroundColor: dark ? "#f0f0f0" : "#111", color: dark ? "#111" : "#fff" }}>
              Encomendar no WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProdutoCard({ produto, dark, onClick }: { produto: Produto; dark: boolean; onClick: () => void }) {
  const [hovered, setHovered] = useState(false);
  const impressoesEmProd = FILA_IMPRESSAO.filter(f => f.nome === produto.nome).length;
  const bg = dark ? "#1a1a1a" : "#ffffff";
  const border = dark ? "#2a2a2a" : "#e5e7eb";
  const text = dark ? "#ffffff" : "#111111";
  const sub = dark ? "#aaa" : "#555";
  const fireGlow = [`0 0 0px 1px ${BRAND.fire1}`, `0 0 8px 2px ${BRAND.fire2}`, `0 0 18px 4px ${BRAND.fire3}`, `0 0 35px 8px ${BRAND.fire4}`, `0 8px 32px rgba(0,0,0,0.5)`].join(", ");

  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="rounded-2xl overflow-hidden flex flex-col cursor-pointer"
      style={{ backgroundColor: bg, border: `1px solid ${hovered ? BRAND.orange : border}`, boxShadow: hovered ? fireGlow : "0 2px 8px rgba(0,0,0,0.15)", transform: hovered ? "translateY(-5px) scale(1.02)" : "translateY(0) scale(1)", transition: "all 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)" }}
    >
      <div className="relative overflow-hidden" style={{ height: "300px", backgroundColor: dark ? "#111" : "#f3f4f6" }}>
        <img src={produto.imagens[0]} alt={produto.nome} className="w-full h-full object-cover" style={{ transform: hovered ? "scale(1.07)" : "scale(1)", transition: "transform 0.5s ease" }} />
        <span className="absolute top-3 left-3 text-xs px-2 py-1 rounded-full font-medium" style={{ backgroundColor: "rgba(0,0,0,0.7)", color: "#fff", backdropFilter: "blur(4px)" }}>{produto.subcategoria}</span>
        {hovered && <div className="absolute inset-0 pointer-events-none" style={{ background: `radial-gradient(ellipse at 50% 100%, ${BRAND.fire1}22 0%, ${BRAND.fire3}11 40%, transparent 70%)` }} />}
      </div>
      <div className="p-4">
        <h2 className="font-bold text-base leading-tight truncate" style={{ color: text }}>{produto.nome}</h2>
        <p className="text-xs mt-1" style={{ color: sub }}>
  Escala {produto.escala} · Altura: {produto.altura} · {produto.produzidos} produzidos
</p>
      </div>
    </div>
  );
}

export default function Home() {
  const [produtos, setProdutos] = useState<Produto[]>(PRODUTOS_INICIAIS);
  const [dark, setDark] = useState(true);
  const [busca, setBusca] = useState("");
  const [categoriaAtiva, setCategoriaAtiva] = useState("Todas");
  const [subcategoriaAtiva, setSubcategoriaAtiva] = useState("Todas");
  const [pagina, setPagina] = useState(1);
  const [produtoModal, setProdutoModal] = useState<Produto | null>(null);
  const [filaAberta, setFilaAberta] = useState(false);
  const [filaProducao, setFilaProducao] = useState<ItemFila[]>(FILA_IMPRESSAO);

  const atualizarEtapa = (id: number, etapa: EtapaProducao) => {
    // Ao marcar como Conclusão, remove o pedido da fila de produção.
    if (etapa === "Conclusão") {
      setFilaProducao((atual) => atual.filter((item) => item.id !== id));
      return;
    }

    const indice = ETAPAS_PRODUCAO.indexOf(etapa);
    const progresso = Math.round(((indice + 1) / ETAPAS_PRODUCAO.length) * 100);
    setFilaProducao((atual) => atual.map((item) =>
      item.id === id ? { ...item, status: etapa, progresso } : item
    ));
  };

  const subcategorias = useMemo(() => categoriaAtiva === "Todas" ? [] : CATEGORIAS[categoriaAtiva] ?? [], [categoriaAtiva]);
  const produtosFiltrados = useMemo(() => produtos.filter((p) => {
    const okB = p.nome.toLowerCase().includes(busca.toLowerCase());
    const okC = categoriaAtiva === "Todas" || p.categoria === categoriaAtiva;
    const okS = subcategoriaAtiva === "Todas" || p.subcategoria === subcategoriaAtiva;
    return okB && okC && okS;
  }), [busca, categoriaAtiva, subcategoriaAtiva]);

  const totalPaginas = Math.max(1, Math.ceil(produtosFiltrados.length / PRODUTOS_POR_PAGINA));
  const produtosPagina = produtosFiltrados.slice((pagina - 1) * PRODUTOS_POR_PAGINA, pagina * PRODUTOS_POR_PAGINA);

  const handleCategoria = (v: string) => { setCategoriaAtiva(v); setSubcategoriaAtiva("Todas"); setPagina(1); };
  const handleSubcategoria = (v: string) => { setSubcategoriaAtiva(v); setPagina(1); };
  const handleBusca = (v: string) => { setBusca(v); setPagina(1); };

  const bg = dark ? "#0d0d0d" : "#f5f5f5";
  const navBg = dark ? "#0d0d0d" : "#ffffff";
  const cardBg = dark ? "#1a1a1a" : "#ffffff";
  const border = dark ? "#2a2a2a" : "#e5e7eb";
  const text = dark ? "#ffffff" : "#111111";
  const sub = dark ? "#888" : "#666";

  const selectStyle: React.CSSProperties = {
    backgroundColor: cardBg, color: text, border: `1px solid ${border}`,
    borderRadius: "10px", padding: "10px 14px", fontSize: "14px", width: "100%", outline: "none",
  };

 const whatsappNaoAchou = `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent("Olá! Não encontrei o modelo que procuro no catálogo. Poderia me auxiliar na busca?")}`;
return (
   <>

      {produtoModal && <ModalDetalhes produto={produtoModal} dark={dark} onFechar={() => setProdutoModal(null)} />}
      {filaAberta && <ModalFila dark={dark} onFechar={() => setFilaAberta(false)} fila={filaProducao} onAtualizarEtapa={atualizarEtapa} />}

      <main className="min-h-screen" style={{ backgroundColor: bg, color: text }}>

        {/* ── NAVBAR ── */}
        <nav className="sticky top-0 z-40" style={{ backgroundColor: navBg, borderBottom: `1px solid ${border}` }}>
          <div className="relative flex items-center justify-between px-6" style={{ height: "88px" }}>
            <div style={{ width: "220px" }} />
            <div className="absolute left-1/2 top-1/2" style={{ transform: "translate(-50%, -50%)" }}>
              <img src="/logo.png" alt="Forjando 3D" style={{ height: "80px", width: "auto", objectFit: "contain", display: "block" }} />
            </div>
            <div className="flex items-center gap-2">
              <span className="px-4 py-2 rounded-lg text-sm font-semibold" style={{ backgroundColor: dark ? "#2a2a2a" : "#f3f4f6", color: text }}>Catálogo</span>
              <button onClick={() => setFilaAberta(true)} className="px-4 py-2 rounded-lg text-sm font-medium transition hover:opacity-80 relative" style={{ backgroundColor: dark ? "#1a1a1a" : "#f3f4f6", color: text, border: `1px solid ${border}` }}>
                Fila
                {filaProducao.length > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full text-xs flex items-center justify-center font-bold" style={{ backgroundColor: BRAND.orange, color: "#fff" }}>{filaProducao.length}</span>
                )}
              </button>
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="w-9 h-9 flex items-center justify-center rounded-lg transition hover:opacity-80" style={{ backgroundColor: dark ? "#1a1a1a" : "#f3f4f6", color: text, border: `1px solid ${border}` }}>
                <IconeInstagram className="w-5 h-5" />
              </a>
              <button onClick={() => setDark(!dark)} className="w-9 h-9 flex items-center justify-center rounded-lg transition hover:opacity-80" style={{ backgroundColor: dark ? "#1a1a1a" : "#f3f4f6", color: text, border: `1px solid ${border}` }}>
                {dark ? "☀️" : "🌙"}
              </button>
            </div>
          </div>
        </nav>

        <div className="max-w-7xl mx-auto px-4 py-10">

          <div className="mb-8">
            <h1 className="text-3xl font-bold" style={{ color: text }}>Catálogo</h1>
            <p className="text-sm mt-1" style={{ color: sub }}>Modelos disponíveis. Use os filtros para refinar a busca.</p>
          </div>

          <div className="rounded-2xl p-5 mb-6" style={{ backgroundColor: cardBg, border: `1px solid ${border}` }}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium" style={{ color: sub }}>Nome</label>
                <input type="text" placeholder="Buscar por nome..." value={busca} onChange={(e) => handleBusca(e.target.value)} style={selectStyle} />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium" style={{ color: sub }}>Categoria</label>
                <select value={categoriaAtiva} onChange={(e) => handleCategoria(e.target.value)} style={selectStyle}>
                  <option value="Todas">Todas</option>
                  {Object.keys(CATEGORIAS).map((cat) => <option key={cat} value={cat}>{cat}</option>)}
                </select>
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium" style={{ color: sub }}>
                  Subcategoria {categoriaAtiva === "Todas" && <span style={{ color: dark ? "#444" : "#bbb" }}>🔒</span>}
                </label>
                <select value={subcategoriaAtiva} onChange={(e) => handleSubcategoria(e.target.value)} disabled={categoriaAtiva === "Todas"} style={{ ...selectStyle, opacity: categoriaAtiva === "Todas" ? 0.4 : 1, cursor: categoriaAtiva === "Todas" ? "not-allowed" : "pointer" }}>
                  <option value="Todas">Todas</option>
                  {subcategorias.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            </div>
          </div>

          <div className="rounded-2xl p-6 mb-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-5" style={{ backgroundColor: cardBg, border: `1px solid ${border}`, boxShadow: `0 0 0 1px ${BRAND.gold}22` }}>
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "#22c55e" }}>
                <IconeWhatsApp className="w-6 h-6" cor="#ffffff" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest mb-1" style={{ color: BRAND.gold }}>✦ CURADORIA DE MODELOS</p>
                <h3 className="text-lg font-bold mb-1" style={{ color: text }}>Não encontrou o modelo que procura?</h3>
                <p className="text-sm leading-relaxed" style={{ color: sub, maxWidth: "520px" }}>
                  Criamos sob medida o modelo ideal para você. Envie sua referência e cuidaremos de todo o processo com padrão premium. Produção artesanal e sob encomenda — vagas limitadas. Solicite seu orçamento via WhatsApp.
                </p>
              </div>
            </div>
            <a href={whatsappNaoAchou} target="_blank" rel="noopener noreferrer" className="flex-shrink-0 flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm transition whitespace-nowrap" style={{ backgroundColor: "#22c55e", color: "#fff", boxShadow: "0 4px 15px rgba(34,197,94,0.35)" }}>
              <IconeWhatsApp className="w-5 h-5" cor="#ffffff" />
              Pedir orçamento no WhatsApp
            </a>
          </div>

          <p className="text-sm mb-6" style={{ color: sub }}>{produtosFiltrados.length} modelo{produtosFiltrados.length !== 1 ? "s" : ""}</p>

          {produtosPagina.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {produtosPagina.map((p) => <ProdutoCard key={p.id} produto={p} dark={dark} onClick={() => setProdutoModal(p)} />)}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-lg mb-2" style={{ color: sub }}>Nenhum modelo encontrado.</p>
              <a href={whatsappNaoAchou} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-medium mt-4 transition" style={{ backgroundColor: "#22c55e", color: "#fff" }}>
                <IconeWhatsApp cor="#ffffff" /> Falar no WhatsApp
              </a>
            </div>
          )}

          {totalPaginas > 1 && (
            <div className="flex justify-center items-center gap-2 mt-10">
              <button onClick={() => setPagina((p) => Math.max(p - 1, 1))} disabled={pagina === 1} className="px-4 py-2 rounded-lg text-sm transition disabled:opacity-30" style={{ border: `1px solid ${border}`, color: text, backgroundColor: "transparent" }}>← Anterior</button>
              {Array.from({ length: totalPaginas }, (_, i) => i + 1).map((n) => (
                <button key={n} onClick={() => setPagina(n)} className="px-4 py-2 rounded-lg text-sm transition" style={{ border: `1px solid ${pagina === n ? BRAND.gold : border}`, backgroundColor: pagina === n ? BRAND.gold : "transparent", color: pagina === n ? "#000" : text }}>{n}</button>
              ))}
              <button onClick={() => setPagina((p) => Math.min(p + 1, totalPaginas))} disabled={pagina === totalPaginas} className="px-4 py-2 rounded-lg text-sm transition disabled:opacity-30" style={{ border: `1px solid ${border}`, color: text, backgroundColor: "transparent" }}>Próxima →</button>
            </div>
          )}

          <section className="mt-24">
            <h2 className="text-2xl font-bold mb-1" style={{ color: text }}>O que nossos clientes dizem</h2>
            <p className="text-sm mb-8" style={{ color: sub }}>Avaliações de quem já recebeu sua peça</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {DEPOIMENTOS.map((d) => (
                <div key={d.id} className="rounded-2xl p-6 flex flex-col gap-3" style={{ backgroundColor: cardBg, border: `1px solid ${border}` }}>
                  <div className="flex gap-0.5">{Array.from({ length: d.avaliacao }).map((_, i) => <span key={i} style={{ color: BRAND.gold, fontSize: "18px" }}>★</span>)}</div>
                  <p className="text-sm leading-relaxed italic" style={{ color: sub }}>"{d.texto}"</p>
                  <p className="text-sm font-semibold mt-auto" style={{ color: text }}>— {d.nome}</p>
                </div>
              ))}
            </div>
          </section>

          {/* ========================= PARCEIROS ========================= */}
<section className="mt-16 mb-16">
  <div className="flex items-center justify-between mb-2">
    <h2
      className="text-2xl font-bold"
      style={{ color: text }}
    >
      Parceiros
    </h2>

    <span
      className="text-xs px-3 py-1 rounded-full"
      style={{
        backgroundColor: dark ? "#1f1f1f" : "#f1f1f1",
        color: sub,
        border: `1px solid ${border}`,
      }}
    >
      {PARCEIROS.length} parceiros
    </span>
  </div>

  <p
    className="text-sm mb-8"
    style={{ color: sub }}
  >
    Os talentos por trás das nossas peças exclusivas
  </p>

  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
    {PARCEIROS.map((p) => (
      <div
        key={p.id}
        className="
          rounded-2xl
          overflow-hidden
          transition-all
          duration-300
          hover:-translate-y-1
          hover:scale-[1.02]
          group
        "
        style={{
          backgroundColor: cardBg,
          border: `1px solid ${border}`,
          boxShadow: dark
            ? "0 4px 20px rgba(0,0,0,0.35)"
            : "0 4px 12px rgba(0,0,0,0.08)",
        }}
      >
        {/* IMAGEM */}
        <div
          className="relative flex items-center justify-center overflow-hidden"
          style={{
            height: "180px",
            backgroundColor: dark ? "#0a0a0a" : "#f5f5f5",
            padding: "18px",
          }}
        >
          <img
            src={p.foto}
            alt={p.nome}
            className="
              max-w-full
              max-h-full
              object-contain
              object-center
              transition-transform
              duration-500
              group-hover:scale-105
            "
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = "none";
            }}
          />

          {/* OVERLAY */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(to top, rgba(0,0,0,0.25), transparent 60%)",
            }}
          />

          {/* BADGE */}
          <div
            className="absolute top-2 left-2 px-2 py-1 rounded-full text-[10px] font-semibold"
            style={{
              backgroundColor: "rgba(0,0,0,0.55)",
              color: "#fff",
              backdropFilter: "blur(4px)",
            }}
          >
            PARCEIRO
          </div>
        </div>

        {/* CONTEÚDO */}
        <div className="p-4">
          <h3
            className="
              font-bold
              text-sm
              leading-tight
              truncate
            "
            style={{ color: text }}
          >
            {p.nome}
          </h3>

          <p
            className="
              text-[11px]
              mt-1
              leading-relaxed
            "
            style={{ color: sub }}
          >
            {p.especialidade}
          </p>
        </div>
      </div>
    ))}
  </div>
        </section>
      </div>
    </main>
  </>
);
}