import { totemPrismaNfcLite } from './totemPrismaNfcLite'
import { chaveiroAbridor } from './chaveiroAbridor'
import { felizAnoNovoProducts } from './felizAnoNovo'
import { portaFotosProducts } from './natalPortaFotos'
import type { Product } from '../types'
import { hueforgeProducts } from './hueforge'

export const products: Product[] = [chaveiroAbridor, totemPrismaNfcLite,
...felizAnoNovoProducts,
{
  id: 'sunset-arcade',
  slug: 'suporte-dualsense-sunset-arcade',
  name: 'Sunset Arcade — Suporte para DualSense',
  category: 'UTILIDADES',
  price: 59.90,
  shortDescription: 'Suporte de mesa com painel tropical em pink e amarelo. Consulte a disponibilidade.',
  description: 'Dê um lugar ao seu controle no setup com um painel retrô de pôr do sol e coqueiro. Preço de referência por suporte. Imagem ilustrativa. Controle vendido separadamente. Consulte pelo WhatsApp a disponibilidade, o prazo e o frete.',
  image: {
    src: '/images/sunset-arcade.jpg',
    alt: 'Prévia do suporte Sunset Arcade com painel tropical e controle DualSense apoiado',
    type: 'PROMOTIONAL',
    width: 849,
    height: 887,
  },
  gallery: [{
    src: '/images/banner-sunset-arcade.jpg',
    alt: 'Banner Sunset Arcade da IL 3D Studio',
    type: 'PROMOTIONAL',
    width: 1774,
    height: 887,
  }],
  status: 'QUOTE_ONLY',
  customizable: false,
  availableColors: [],
  material: 'PLA',
  tags: ['gamer', 'dualsense', 'setup', 'suporte'],
  licenseStatus: 'ORIGINAL',
  creator: 'IL 3D Studio',
  accentColor: '#FF007D',
}, {
  id: 'natal-pote-biscoito',
  slug: 'pote-natalino-biscoito',
  name: 'Pote natalino com tampa — Biscoito',
  category: 'PRESENTES_LEMBRANCINHAS',
  price: 39.90,
  shortDescription: 'Pote decorativo natalino com tampa de rostinho e laço rosa. Doces não incluídos.',
  description: 'Um encanto de Natal para presentear e organizar pequenos objetos. Pote redondo impresso em 3D, com tampa decorada com rostinho sorridente, detalhes brancos e laço rosa. Preço por unidade, referente ao pote com tampa. Os doces da imagem são ilustrativos e não estão incluídos. Para compor presentes com doces, utilize embalagens individuais; o pote não é indicado para contato direto com alimentos. Produção sob encomenda. Consulte pelo WhatsApp o prazo e o frete.',
  image: {
    src: '/images/pote-natalino-doces.jpg',
    alt: 'Pote natalino amarelo com tampa de rostinho e laço rosa, acompanhado de doces embalados ilustrativos não incluídos',
    type: 'PROMOTIONAL',
    width: 1000,
    height: 1250,
  },
  status: 'QUOTE_ONLY',
  customizable: false,
  availableColors: [],
  material: 'PLA',
  tags: ['natal', 'pote', 'organização', 'decoração', 'presente'],
  licenseStatus: 'PENDING_LICENSE',
  accentColor: '#147D43',
},

...([
  { id: 'natal-arvore-mini-5cm', slug: 'arvore-natal-articulada-mini-5cm', name: 'Árvore de Natal articulada — Mini 5 cm', price: 29.90, approximateDimensions: '5 cm de altura' },
  { id: 'natal-arvore-maior', slug: 'arvore-natal-articulada-maior', name: 'Árvore de Natal articulada — Versão maior', price: 49.90 },
].map((variant): Product => ({
  ...variant,
  variantGroup: 'natal-arvore-articulada',
  variantLabel: variant.name.split(' — ')[1],
  category: 'ARTICULADOS',
  shortDescription: 'Decoração de Natal articulada impressa em 3D. Produção sob encomenda.',
  description: 'Árvore de Natal articulada impressa em 3D, com gorro natalino e detalhes coloridos. Preço por unidade. Imagem ilustrativa fornecida pelo estúdio com os dois tamanhos; os pedestais da composição não fazem parte da oferta. Consulte pelo WhatsApp o prazo de produção, o frete e os detalhes da encomenda.',
  image: {
    src: '/images/arvore-natal-dois-tamanhos.png',
    alt: 'Banner IL 3D Studio: árvore de Natal articulada mini de 5 cm por R$ 29,90 e versão maior por R$ 49,90 por unidade',
    type: 'PROMOTIONAL',
    width: 1229,
    height: 1536,
  },
  status: 'QUOTE_ONLY',
  customizable: false,
  availableColors: [],
  tags: ['natal', 'árvore de natal', 'articulado', 'decoração', 'presente'],
  licenseStatus: 'PENDING_LICENSE',
  accentColor: '#147D43',
}))),
...hueforgeProducts,
...portaFotosProducts,
{
  "id": "natal-kit-6",
  "slug": "kit-6-enfeites-natal-petg",
  "name": "Kit 6 Enfeites de Natal + 6 Ganchos",
  "category": "PRESENTES_LEMBRANCINHAS",
  "shortDescription": "Decore sua árvore com 6 enfeites autorais em PETG e 6 ganchos de brinde.",
  "description": "Kit com 6 enfeites de Natal: casinha, floco de neve, árvore, Papai Noel e dois bonequinhos. Produzidos pelo IL 3D Studio em impressão 3D com PETG amarelo e branco. Acompanha 6 ganchos de brinde, um para cada enfeite. Não acompanha fio. As imagens mostram detalhes de peças da coleção. Consulte o valor e o prazo para o seu pedido.",
  "image": {
    "src": "/images/natal-biscoitos/casinha.png",
    "alt": "Detalhe da casinha que integra o kit de 6 enfeites; imagem não representa o conteúdo completo",
    "type": "DIGITAL_RENDER",
    "width": 1200,
    "height": 1200
  },
  "gallery": [
    {
      "src": "/images/natal-biscoitos/floco-de-neve.png",
      "alt": "Detalhe do floco de neve incluído no kit",
      "type": "DIGITAL_RENDER",
      "width": 1200,
      "height": 1200
    },
    {
      "src": "/images/natal-biscoitos/arvore.png",
      "alt": "Detalhe da árvore incluída no kit",
      "type": "DIGITAL_RENDER",
      "width": 1200,
      "height": 1200
    }
  ],
  "status": "QUOTE_ONLY",
  "customizable": false,
  "material": "PETG",
  "availableColors": [
    "Amarelo + Branco"
  ],
  "tags": [
    "natal",
    "kit",
    "6 enfeites",
    "ganchos",
    "autoral"
  ],
  "licenseStatus": "ORIGINAL",
  "creator": "IL 3D Studio"
},
{
  "id": "natal-kit-8",
  "slug": "kit-8-enfeites-natal-petg",
  "name": "Kit 8 Enfeites de Natal + 8 Ganchos",
  "category": "PRESENTES_LEMBRANCINHAS",
  "shortDescription": "Decore sua árvore com 8 enfeites autorais em PETG e 8 ganchos de brinde.",
  "description": "Kit com 8 enfeites de Natal: casinha, floco de neve, árvore, Papai Noel, dois bonequinhos, meia e luva. Produzidos pelo IL 3D Studio em impressão 3D com PETG amarelo e branco. Acompanha 8 ganchos de brinde, um para cada enfeite. Não acompanha fio. As imagens mostram detalhes de peças da coleção. Consulte o valor e o prazo para o seu pedido.",
  "image": {
    "src": "/images/natal-biscoitos/casinha.png",
    "alt": "Detalhe da casinha que integra o kit de 8 enfeites; imagem não representa o conteúdo completo",
    "type": "DIGITAL_RENDER",
    "width": 1200,
    "height": 1200
  },
  "gallery": [
    {
      "src": "/images/natal-biscoitos/floco-de-neve.png",
      "alt": "Detalhe do floco de neve incluído no kit",
      "type": "DIGITAL_RENDER",
      "width": 1200,
      "height": 1200
    },
    {
      "src": "/images/natal-biscoitos/arvore.png",
      "alt": "Detalhe da árvore incluída no kit",
      "type": "DIGITAL_RENDER",
      "width": 1200,
      "height": 1200
    }
  ],
  "status": "QUOTE_ONLY",
  "customizable": false,
  "material": "PETG",
  "availableColors": [
    "Amarelo + Branco"
  ],
  "tags": [
    "natal",
    "kit",
    "8 enfeites",
    "ganchos",
    "autoral"
  ],
  "licenseStatus": "ORIGINAL",
  "creator": "IL 3D Studio"
},
  {
    "id": "natal-biscoito-casinha",
    "slug": "enfeite-natal-casinha",
    "name": "Enfeite de Natal — Casinha",
    "category": "PRESENTES_LEMBRANCINHAS",
    "shortDescription": "Uma casinha com telhado nevado, janelas e detalhes brancos para deixar o Natal mais acolhedor.",
    "description": "Uma casinha com telhado nevado, janelas e detalhes brancos para deixar o Natal mais acolhedor. Criação autoral do IL 3D Studio, produzida em impressão 3D, com peças já impressas pelo estúdio. Possui abertura para pendurar. Consulte medidas, quantidade, valor e prazo para o seu pedido.",
    "image": {
      "src": "/images/natal-biscoitos/casinha.png",
      "alt": "Apresentação do enfeite Casinha com frente, lateral e verso",
      "type": "DIGITAL_RENDER",
      "width": 1200,
      "height": 1200
    },
    "gallery": [
      {
        "src": "/images/natal-biscoitos/casinha.gif",
        "alt": "Vista giratória do enfeite Casinha",
        "type": "DIGITAL_RENDER",
        "width": 520,
        "height": 520
      }
    ],
    "status": "QUOTE_ONLY",
    "customizable": false,
    "material": "PETG",
    "approximateDimensions": "5,67 × 8,00 × 0,50 cm (largura × altura × espessura)",
    "availableColors": ["Amarelo + Branco"],
    "tags": [
      "natal",
      "enfeite",
      "biscoito",
      "autoral",
      "casinha"
    ],
    "licenseStatus": "ORIGINAL",
    "creator": "IL 3D Studio"
  },
  {
    "id": "natal-biscoito-floco-de-neve",
    "slug": "enfeite-natal-floco-de-neve",
    "name": "Enfeite de Natal — Floco de Neve",
    "category": "PRESENTES_LEMBRANCINHAS",
    "shortDescription": "Um floco de neve com desenho geométrico e detalhes brancos para dar um toque delicado à árvore.",
    "description": "Um floco de neve com desenho geométrico e detalhes brancos para dar um toque delicado à árvore. Criação autoral do IL 3D Studio, produzida em impressão 3D, com peças já impressas pelo estúdio. Possui abertura para pendurar. Consulte medidas, quantidade, valor e prazo para o seu pedido.",
    "image": {
      "src": "/images/natal-biscoitos/floco-de-neve.png",
      "alt": "Apresentação do enfeite Floco de Neve com frente, lateral e verso",
      "type": "DIGITAL_RENDER",
      "width": 1200,
      "height": 1200
    },
    "gallery": [
      {
        "src": "/images/natal-biscoitos/floco-de-neve.gif",
        "alt": "Vista giratória do enfeite Floco de Neve",
        "type": "DIGITAL_RENDER",
        "width": 520,
        "height": 520
      }
    ],
    "status": "QUOTE_ONLY",
    "customizable": false,
    "material": "PETG",
    "approximateDimensions": "7,26 × 8,00 × 0,50 cm (largura × altura × espessura)",
    "availableColors": ["Amarelo + Branco"],
    "tags": [
      "natal",
      "enfeite",
      "biscoito",
      "autoral",
      "floco-de-neve"
    ],
    "licenseStatus": "ORIGINAL",
    "creator": "IL 3D Studio"
  },
  {
    "id": "natal-biscoito-papai-noel",
    "slug": "enfeite-natal-papai-noel",
    "name": "Enfeite de Natal — Papai Noel",
    "category": "PRESENTES_LEMBRANCINHAS",
    "shortDescription": "O bom velhinho em um enfeite cheio de detalhes para completar sua decoração de Natal.",
    "description": "O bom velhinho em um enfeite cheio de detalhes para completar sua decoração de Natal. Criação autoral do IL 3D Studio, produzida em impressão 3D, com peças já impressas pelo estúdio. Possui abertura para pendurar. Consulte medidas, quantidade, valor e prazo para o seu pedido.",
    "image": {
      "src": "/images/natal-biscoitos/papai-noel.png",
      "alt": "Apresentação do enfeite Papai Noel com frente, lateral e verso",
      "type": "DIGITAL_RENDER",
      "width": 1200,
      "height": 1200
    },
    "gallery": [
      {
        "src": "/images/natal-biscoitos/papai-noel.gif",
        "alt": "Vista giratória do enfeite Papai Noel",
        "type": "DIGITAL_RENDER",
        "width": 520,
        "height": 520
      }
    ],
    "status": "QUOTE_ONLY",
    "customizable": false,
    "material": "PETG",
    "approximateDimensions": "5,67 × 8,00 × 0,50 cm (largura × altura × espessura)",
    "availableColors": ["Amarelo + Branco"],
    "tags": [
      "natal",
      "enfeite",
      "biscoito",
      "autoral",
      "papai-noel"
    ],
    "licenseStatus": "ORIGINAL",
    "creator": "IL 3D Studio"
  },
  {
    "id": "natal-biscoito-biscoitinha",
    "slug": "enfeite-natal-biscoitinha",
    "name": "Enfeite de Natal — Biscoitinha",
    "category": "PRESENTES_LEMBRANCINHAS",
    "shortDescription": "Uma personagem sorridente com laço e vestido, no estilo biscoito natalino.",
    "description": "Uma personagem sorridente com laço e vestido, no estilo biscoito natalino. Criação autoral do IL 3D Studio, produzida em impressão 3D, com peças já impressas pelo estúdio. Possui abertura para pendurar. Consulte medidas, quantidade, valor e prazo para o seu pedido.",
    "image": {
      "src": "/images/natal-biscoitos/biscoitinha.png",
      "alt": "Apresentação do enfeite Biscoitinha com frente, lateral e verso",
      "type": "DIGITAL_RENDER",
      "width": 1200,
      "height": 1200
    },
    "gallery": [
      {
        "src": "/images/natal-biscoitos/biscoitinha.gif",
        "alt": "Vista giratória do enfeite Biscoitinha",
        "type": "DIGITAL_RENDER",
        "width": 520,
        "height": 520
      }
    ],
    "status": "QUOTE_ONLY",
    "customizable": false,
    "material": "PETG",
    "approximateDimensions": "5,67 × 8,00 × 0,50 cm (largura × altura × espessura)",
    "availableColors": ["Amarelo + Branco"],
    "tags": [
      "natal",
      "enfeite",
      "biscoito",
      "autoral",
      "biscoitinha"
    ],
    "licenseStatus": "ORIGINAL",
    "creator": "IL 3D Studio"
  },
  {
    "id": "natal-biscoito-meia",
    "slug": "enfeite-natal-meia",
    "name": "Enfeite de Natal — Meia de Natal",
    "category": "PRESENTES_LEMBRANCINHAS",
    "shortDescription": "Uma meia natalina com padrões em relevo e detalhes brancos para decorar com charme.",
    "description": "Uma meia natalina com padrões em relevo e detalhes brancos para decorar com charme. Criação autoral do IL 3D Studio, produzida em impressão 3D, com peças já impressas pelo estúdio. Possui abertura para pendurar. Consulte medidas, quantidade, valor e prazo para o seu pedido.",
    "image": {
      "src": "/images/natal-biscoitos/meia.png",
      "alt": "Apresentação do enfeite Meia de Natal com frente, lateral e verso",
      "type": "DIGITAL_RENDER",
      "width": 1200,
      "height": 1200
    },
    "gallery": [
      {
        "src": "/images/natal-biscoitos/meia.gif",
        "alt": "Vista giratória do enfeite Meia de Natal",
        "type": "DIGITAL_RENDER",
        "width": 520,
        "height": 520
      }
    ],
    "status": "QUOTE_ONLY",
    "customizable": false,
    "material": "PETG",
    "approximateDimensions": "5,67 × 8,00 × 0,50 cm (largura × altura × espessura)",
    "availableColors": ["Amarelo + Branco"],
    "tags": [
      "natal",
      "enfeite",
      "biscoito",
      "autoral",
      "meia"
    ],
    "licenseStatus": "ORIGINAL",
    "creator": "IL 3D Studio"
  },
  {
    "id": "natal-biscoito-arvore",
    "slug": "enfeite-natal-arvore",
    "name": "Enfeite de Natal — Árvore de Natal",
    "category": "PRESENTES_LEMBRANCINHAS",
    "shortDescription": "Uma miniárvore com estrela e detalhes festivos para enfeitar sua árvore de Natal.",
    "description": "Uma miniárvore com estrela e detalhes festivos para enfeitar sua árvore de Natal. Criação autoral do IL 3D Studio, produzida em impressão 3D, com peças já impressas pelo estúdio. Possui abertura para pendurar. Consulte medidas, quantidade, valor e prazo para o seu pedido.",
    "image": {
      "src": "/images/natal-biscoitos/arvore.png",
      "alt": "Apresentação do enfeite Árvore de Natal com frente, lateral e verso",
      "type": "DIGITAL_RENDER",
      "width": 1200,
      "height": 1200
    },
    "gallery": [
      {
        "src": "/images/natal-biscoitos/arvore.gif",
        "alt": "Vista giratória do enfeite Árvore de Natal",
        "type": "DIGITAL_RENDER",
        "width": 520,
        "height": 520
      }
    ],
    "status": "QUOTE_ONLY",
    "customizable": false,
    "material": "PETG",
    "approximateDimensions": "5,67 × 8,00 × 0,50 cm (largura × altura × espessura)",
    "availableColors": ["Amarelo + Branco"],
    "tags": [
      "natal",
      "enfeite",
      "biscoito",
      "autoral",
      "arvore"
    ],
    "licenseStatus": "ORIGINAL",
    "creator": "IL 3D Studio"
  },
  {
    "id": "natal-mundo-01",
    "slug": "bola-de-natal-japao-ondas",
    "name": "Bola de Natal — Japão — Ondas",
    "category": "PRESENTES_LEMBRANCINHAS",
    "shortDescription": "Ondas sinuosas e faixas curvas para uma decoração de Natal com movimento.",
    "description": "Ondas sinuosas e faixas curvas para uma decoração de Natal com movimento. Integra a coleção autoral Bolas do Mundo, com seis desenhos inspirados em diferentes países. Consulte as opções e a disponibilidade com o estúdio.",
    "image": {
      "src": "/images/bolas-do-mundo/japao-ondas.webp",
      "alt": "Render digital da bola de Natal Japão — Ondas, com estrutura vazada e argola superior",
      "type": "DIGITAL_RENDER",
      "width": 1200,
      "height": 900
    },
    "status": "DEVELOPMENT",
    "customizable": false,
    "availableColors": [],
      "approximateDimensions": "Ø 7 cm · altura 7,8 cm",
    "tags": [
      "natal",
      "bolas do mundo",
      "ornamento",
      "decoração",
      "japao-ondas"
    ],
    "licenseStatus": "ORIGINAL",
    "creator": "IL 3D Studio",
    "accentColor": "#4FADAE"
  },
  {
    "id": "natal-mundo-02",
    "slug": "bola-de-natal-marrocos-losangos",
    "name": "Bola de Natal — Marrocos — Losangos",
    "category": "PRESENTES_LEMBRANCINHAS",
    "shortDescription": "Linhas cruzadas e aberturas em losango em uma bola de Natal vazada.",
    "description": "Linhas cruzadas e aberturas em losango em uma bola de Natal vazada. Integra a coleção autoral Bolas do Mundo, com seis desenhos inspirados em diferentes países. Consulte as opções e a disponibilidade com o estúdio.",
    "image": {
      "src": "/images/bolas-do-mundo/marrocos-losangos.webp",
      "alt": "Render digital da bola de Natal Marrocos — Losangos, com estrutura vazada e argola superior",
      "type": "DIGITAL_RENDER",
      "width": 1200,
      "height": 900
    },
    "status": "DEVELOPMENT",
    "customizable": false,
    "availableColors": [],
      "approximateDimensions": "Ø 7 cm · altura 7,8 cm",
    "tags": [
      "natal",
      "bolas do mundo",
      "ornamento",
      "decoração",
      "marrocos-losangos"
    ],
    "licenseStatus": "ORIGINAL",
    "creator": "IL 3D Studio",
    "accentColor": "#DA9A52"
  },
  {
    "id": "natal-mundo-03",
    "slug": "bola-de-natal-portugal-renda",
    "name": "Bola de Natal — Portugal — Renda",
    "category": "PRESENTES_LEMBRANCINHAS",
    "shortDescription": "Volutas e bordas festonadas em um desenho delicado inspirado na renda.",
    "description": "Volutas e bordas festonadas em um desenho delicado inspirado na renda. Integra a coleção autoral Bolas do Mundo, com seis desenhos inspirados em diferentes países. Consulte as opções e a disponibilidade com o estúdio.",
    "image": {
      "src": "/images/bolas-do-mundo/portugal-renda.webp",
      "alt": "Render digital da bola de Natal Portugal — Renda, com estrutura vazada e argola superior",
      "type": "DIGITAL_RENDER",
      "width": 1200,
      "height": 900
    },
    "status": "DEVELOPMENT",
    "customizable": false,
    "availableColors": [],
      "approximateDimensions": "Ø 7 cm · altura 7,8 cm",
    "tags": [
      "natal",
      "bolas do mundo",
      "ornamento",
      "decoração",
      "portugal-renda"
    ],
    "licenseStatus": "ORIGINAL",
    "creator": "IL 3D Studio",
    "accentColor": "#609BD3"
  },
  {
    "id": "natal-mundo-04",
    "slug": "bola-de-natal-india-lotus",
    "name": "Bola de Natal — Índia — Lótus",
    "category": "PRESENTES_LEMBRANCINHAS",
    "shortDescription": "Pétalas alongadas formam uma composição aberta inspirada na flor de lótus.",
    "description": "Pétalas alongadas formam uma composição aberta inspirada na flor de lótus. Integra a coleção autoral Bolas do Mundo, com seis desenhos inspirados em diferentes países. Consulte as opções e a disponibilidade com o estúdio.",
    "image": {
      "src": "/images/bolas-do-mundo/india-lotus.webp",
      "alt": "Render digital da bola de Natal Índia — Lótus, com estrutura vazada e argola superior",
      "type": "DIGITAL_RENDER",
      "width": 1200,
      "height": 900
    },
    "status": "DEVELOPMENT",
    "customizable": false,
    "availableColors": [],
      "approximateDimensions": "Ø 7 cm · altura 7,8 cm",
    "tags": [
      "natal",
      "bolas do mundo",
      "ornamento",
      "decoração",
      "india-lotus"
    ],
    "licenseStatus": "ORIGINAL",
    "creator": "IL 3D Studio",
    "accentColor": "#D65373"
  },
  {
    "id": "natal-mundo-05",
    "slug": "bola-de-natal-mexico-festa",
    "name": "Bola de Natal — México — Festa",
    "category": "PRESENTES_LEMBRANCINHAS",
    "shortDescription": "Curvas em movimento e faixas de recortes para celebrar um Natal cheio de personalidade.",
    "description": "Curvas em movimento e faixas de recortes para celebrar um Natal cheio de personalidade. Integra a coleção autoral Bolas do Mundo, com seis desenhos inspirados em diferentes países. Consulte as opções e a disponibilidade com o estúdio.",
    "image": {
      "src": "/images/bolas-do-mundo/mexico-festa.webp",
      "alt": "Render digital da bola de Natal México — Festa, com estrutura vazada e argola superior",
      "type": "DIGITAL_RENDER",
      "width": 1200,
      "height": 900
    },
    "status": "DEVELOPMENT",
    "customizable": false,
    "availableColors": [],
      "approximateDimensions": "Ø 7 cm · altura 7,8 cm",
    "tags": [
      "natal",
      "bolas do mundo",
      "ornamento",
      "decoração",
      "mexico-festa"
    ],
    "licenseStatus": "ORIGINAL",
    "creator": "IL 3D Studio",
    "accentColor": "#4FAD80"
  },
  {
    "id": "natal-mundo-06",
    "slug": "bola-de-natal-suecia-neve",
    "name": "Bola de Natal — Suécia — Neve",
    "category": "PRESENTES_LEMBRANCINHAS",
    "shortDescription": "Flocos de seis pontas e linhas leves inspirados no inverno sueco.",
    "description": "Flocos de seis pontas e linhas leves inspirados no inverno sueco. Integra a coleção autoral Bolas do Mundo, com seis desenhos inspirados em diferentes países. Consulte as opções e a disponibilidade com o estúdio.",
    "image": {
      "src": "/images/bolas-do-mundo/suecia-neve.webp",
      "alt": "Render digital da bola de Natal Suécia — Neve, com estrutura vazada e argola superior",
      "type": "DIGITAL_RENDER",
      "width": 1200,
      "height": 900
    },
    "status": "DEVELOPMENT",
    "customizable": false,
    "availableColors": [],
      "approximateDimensions": "Ø 7 cm · altura 7,8 cm",
    "tags": [
      "natal",
      "bolas do mundo",
      "ornamento",
      "decoração",
      "suecia-neve"
    ],
    "licenseStatus": "ORIGINAL",
    "creator": "IL 3D Studio",
    "accentColor": "#E1D9BF"
  },
  {
    "id": "natal-advento",
    "slug": "calendario-advento-menino-jesus",
    "name": "Calendário do Advento — Menino Jesus",
    "category": "PRESENTES_LEMBRANCINHAS",
    "shortDescription": "Um projeto para acompanhar os 24 dias de espera pelo Natal em família.",
    "description": "Calendário do Advento já impresso pelo estúdio, para acompanhar os 24 dias de espera pelo Natal com a chegada do Menino Jesus à manjedoura. A imagem ilustrativa mostra o calendário completo, com estrela, marcação dos dias e presépio. Consulte as cores, a configuração, o funcionamento demonstrado pelo estúdio e o prazo do seu conjunto.",
    "image": {
      "src": "/images/catalogo/advento-completo-v02.webp",
      "alt": "Imagem ilustrativa do calendário do Advento completo com estrela, 24 dias e presépio",
      "type": "CONCEPT",
      "width": 1200,
      "height": 900
    },
    "tags": [
      "natal",
      "advento",
      "presépio",
      "fé"
    ],
    "licenseStatus": "ORIGINAL",
    "customizable": false,
    "status": "QUOTE_ONLY",
    "availableColors": [],
    "creator": "IL 3D Studio"
  },
  {
    "id": "natal-arvore",
    "slug": "arvore-de-natal-giratoria",
    "name": "Árvore de Natal Giratória",
    "category": "PRESENTES_LEMBRANCINHAS",
    "shortDescription": "Uma árvore de mesa com oito camadas que giram individualmente.",
    "description": "Uma árvore de Natal de mesa com oito camadas, estrela e base central. Uma proposta interativa para compor a decoração natalina. Consulte as opções e a disponibilidade com o estúdio.",
    "image": {
      "src": "/images/catalogo/arvore-giratoria.webp",
      "alt": "Render da árvore de Natal verde com estrela amarela e oito camadas",
      "type": "DIGITAL_RENDER",
      "width": 1200,
      "height": 900
    },
      "approximateDimensions": "Ø 6,8 cm · altura 10 cm",
    "tags": [
      "natal",
      "árvore",
      "mesa",
      "giratório"
    ],
    "licenseStatus": "ORIGINAL",
    "customizable": false,
    "status": "DEVELOPMENT",
    "availableColors": [],
    "creator": "IL 3D Studio"
  },
  {
    "id": "presente-lousa",
    "slug": "lousa-porta-lapis-professora",
    "name": "Lousa Personalizada com Porta-lápis",
    "category": "PERSONALIZADOS",
    "shortDescription": "Uma homenagem para a professora, com nome em relevo e espaço para lápis.",
    "description": "Uma homenagem para quem ensina: lousa decorativa com nome em relevo e porta-lápis integrado. Ideal para presentear professoras e decorar a mesa. Consulte nomes, cores e disponibilidade. A lousa é decorativa.",
    "image": {
      "src": "/images/catalogo/lousa-frente.webp",
      "alt": "Render da lousa Professora Ana com livros e compartimento porta-lápis",
      "type": "DIGITAL_RENDER",
      "width": 1200,
      "height": 900
    },
    "gallery": [
      {
        "src": "/images/catalogo/lousa-verso.webp",
        "alt": "Render da vista traseira do porta-lápis da lousa personalizada",
        "type": "DIGITAL_RENDER",
        "width": 1200,
        "height": 900
      }
    ],
      "approximateDimensions": "13 × 8 × 11 cm",
    "tags": [
      "professora",
      "nome",
      "porta-lápis",
      "presente"
    ],
    "licenseStatus": "ORIGINAL",
    "customizable": true,
    "status": "DEVELOPMENT",
    "availableColors": [],
    "creator": "IL 3D Studio"
  },
  {
    "id": "presente-placa",
    "slug": "placa-personalizada-professora",
    "name": "Placa Personalizada — Você Inspira",
    "category": "PERSONALIZADOS",
    "shortDescription": "Nome em destaque, detalhe de lápis e uma mensagem para quem ensina.",
    "description": "Um presente com uma mensagem especial: placa de mesa personalizada com nome e a frase Você Inspira. Consulte personalização, cores e disponibilidade.",
    "image": {
      "src": "/images/catalogo/placa-professora.webp",
      "alt": "Render da placa Professora Ana Você Inspira com suporte e detalhes amarelos",
      "type": "DIGITAL_RENDER",
      "width": 1200,
      "height": 900
    },
      "approximateDimensions": "Placa 17 × 7,5 cm",
    "tags": [
      "professora",
      "placa",
      "nome",
      "homenagem"
    ],
    "licenseStatus": "ORIGINAL",
    "customizable": true,
    "status": "DEVELOPMENT",
    "availableColors": [],
    "creator": "IL 3D Studio"
  },
  {
    "id": "presente-medalha",
    "slug": "medalha-comemorativa-futsal",
    "name": "Medalha Comemorativa de Futsal",
    "category": "PERSONALIZADOS",
    "shortDescription": "Uma medalha em relevo para celebrar uma história no esporte.",
    "description": "Medalha comemorativa já produzida pelo estúdio, com disco de 7 cm, argola e inscrições em relevo. O exemplo homenageia os 70 anos da LJFS. A imagem ilustrativa apresenta a pintura colorida, com letras azuis, folhas verdes e uvas roxas. Consulte quantidades, acabamento, personalização e prazo. Cordão não representado nem incluído neste projeto.",
    "image": {
      "src": "/images/catalogo/medalha-futsal-colorida-v02.webp",
      "alt": "Imagem ilustrativa da medalha LJFS 70 anos com letras azuis, folhas verdes e uvas roxas",
      "type": "CONCEPT",
      "width": 1200,
      "height": 900
    },
      "approximateDimensions": "Ø 7 cm · altura 8,05 cm",
    "tags": [
      "medalha",
      "futsal",
      "homenagem",
      "esporte"
    ],
    "licenseStatus": "ORIGINAL",
    "customizable": true,
    "status": "QUOTE_ONLY",
    "availableColors": [],
    "creator": "IL 3D Studio"
  },
  {
    "id": "presente-flor",
    "slug": "flor-das-amigas",
    "name": "Flor das Amigas — Chaveiros Personalizados",
    "category": "PERSONALIZADOS",
    "shortDescription": "Cada amiga leva uma pétala. Juntas, vocês completam a flor.",
    "description": "Cada amiga leva uma pétala. Juntas, vocês completam a flor. Conjunto de cinco chaveiros personalizados com iniciais e nomes. Consulte as opções de cores e a disponibilidade.",
    "image": {
      "src": "/images/catalogo/flor-das-amigas.webp",
      "alt": "Render da Flor das Amigas formada por cinco chaveiros com iniciais personalizadas",
      "type": "DIGITAL_RENDER",
      "width": 1200,
      "height": 900
    },
    "gallery": [
      {
        "src": "/images/catalogo/flor-das-amigas-verso.webp",
        "alt": "Render do verso da Flor das Amigas com os cinco nomes gravados",
        "type": "DIGITAL_RENDER",
        "width": 1200,
        "height": 900
      }
    ],
    "tags": [
      "amizade",
      "chaveiro",
      "flor",
      "nome"
    ],
    "licenseStatus": "ORIGINAL",
    "customizable": true,
    "status": "DEVELOPMENT",
    "availableColors": [],
    "creator": "IL 3D Studio"
  },
  {
    "id": "projeto-dose",
    "slug": "chaveiro-giratorio-dose-dupla",
    "name": "Chaveiro Giratório — Dose Dupla",
    "category": "PRESENTES_LEMBRANCINHAS",
    "shortDescription": "Um chaveiro com disco central e duas faces em relevo.",
    "description": "Chaveiro Dose Dupla com aro externo e disco central, pensado para uma lembrança com personalidade. Consulte o estúdio para conhecer as opções de arte e a disponibilidade.",
    "image": {
      "src": "/images/catalogo/dose-dupla-frente.webp",
      "alt": "Render da frente do chaveiro giratório com texto Dose Dupla",
      "type": "DIGITAL_RENDER",
      "width": 1200,
      "height": 900
    },
    "gallery": [
      {
        "src": "/images/catalogo/dose-dupla-verso.webp",
        "alt": "Render do verso de referência com coração e letras SPFC",
        "type": "DIGITAL_RENDER",
        "width": 1200,
        "height": 900
      }
    ],
      "approximateDimensions": "5,2 × 5,9 × 0,7 cm",
    "tags": [
      "chaveiro",
      "giratório",
      "duas faces"
    ],
    "licenseStatus": "PENDING_LICENSE",
    "customizable": false,
    "status": "DEVELOPMENT",
    "availableColors": [],
    "creator": "IL 3D Studio"
  }
]

export default products
