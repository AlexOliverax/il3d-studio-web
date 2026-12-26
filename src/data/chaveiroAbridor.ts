import type { Product } from '../types'

export const chaveiroAbridor: Product = {
  id: 'chaveiro-abridor-mini-celular',
  slug: 'chaveiro-abridor-mini-celular',
  name: 'Chaveiro Abridor de Lata Mini Celular',
  category: 'PERSONALIZADOS',
  shortDescription: 'Parece um mini celular, mas abre latinhas. Personalize com seu nome ou logo.',
  description: 'Um chaveiro 2 em 1: vá com ele na bolsa ou nas chaves e use o encaixe para levantar a lingueta da latinha. Impresso em 3D pela IL 3D Studio, com frente texturizada, câmeras em relevo no verso e argola com corrente metálica. Consulte cores, unidades avulsas e kits personalizados pelo WhatsApp. Retirada em Perus (SP) ou envio para todo o Brasil.',
  image: {
    src: '/images/chaveiro-abridor-mini-celular-praia.webp',
    width: 1254,
    height: 1254,
    alt: 'Imagem ilustrativa do chaveiro prata encaixado no lacre de uma latinha sobre uma mesa de praia',
    type: 'PROMOTIONAL',
  },
  gallery: [{
    src: '/images/chaveiro-abridor-mini-celular-prata.webp',
    width: 1024,
    height: 989,
    alt: 'Verso prateado do chaveiro abridor em formato de mini celular, com câmeras em relevo e argola metálica',
    type: 'REAL_PRODUCT',
  }, {
    src: '/images/chaveiro-abridor-mini-celular-preto.webp',
    width: 642,
    height: 993,
    alt: 'Frente preta texturizada do chaveiro abridor em formato de mini celular',
    type: 'REAL_PRODUCT',
  }],
  status: 'QUOTE_ONLY',
  customizable: true,
  availableColors: ['Prata', 'Preto'],
  approximateDimensions: '6 × 3,3 × 0,7 cm por peça',
  material: 'PETG ou PLA',
  tags: ['chaveiro', 'abridor de latas', 'mini celular', 'brindes', 'personalizável'],
  licenseStatus: 'ORIGINAL',
  creator: 'IL 3D Studio',
  accentColor: '#175E53',
}
