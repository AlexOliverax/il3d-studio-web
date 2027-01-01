import type { Product, ProductImage } from '../types'

/**
 * Cadastro do Totem Prisma NFC Lite 3x1.
 * A conexão ao catálogo deve ocorrer somente após validação das mídias reais
 * aprovadas e da licença comercial. Não usar capas fictícias ou arquivos ausentes.
 */
export function createTotemPrismaNfcLite(
  image: ProductImage,
  gallery: ProductImage[],
  video: NonNullable<Product['video']>,
  licenseStatus: 'ORIGINAL' | 'LICENSED',
  approximateDimensions?: string,
): Product {
  return {
    id: 'totem-prisma-nfc-lite',
    slug: 'totem-prisma-nfc-lite',
    name: 'Totem Prisma NFC Lite 3x1 Giratório Personalizado',
    category: 'PERSONALIZADOS',
    price: 79.90,
    shortDescription: 'Três placas trocáveis, NFC personalizado e base giratória com lastro. Produção sob encomenda.',
    description: 'Um totem giratório personalizado para balcões, mesas e atendimento. Impresso em 3D em PETG, com base com lastro e três placas trocáveis. Escolha a configuração das placas para Pix, Google, Instagram, WhatsApp, site ou número da mesa. O NFC é configurado com os links fornecidos pelo cliente: aproxime um celular compatível para abrir o link configurado. O NFC não realiza pagamento por aproximação. Valor de R$ 79,90 por totem 3x1 na compra direta pelo site. Produção sob encomenda em 5 dias úteis. Consulte frete e opções de personalização.',
    productionLeadTime: '5 dias úteis',
    image,
    gallery,
    video,
    status: 'QUOTE_ONLY',
    customizable: true,
    availableColors: [],
    material: 'PETG',
    approximateDimensions,
    tags: ['totem', 'prisma', 'nfc', 'giratório', 'personalizado', 'pix', 'google', 'instagram', 'whatsapp', 'mesa'],
    licenseStatus,
  }
}
