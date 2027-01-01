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


const imageRoot = '/images/totem-prisma-nfc-lite'
const photo = (filename: string, alt: string): ProductImage => ({
  src: `${imageRoot}/${filename}.webp`,
  alt,
  type: 'REAL_PRODUCT',
  width: 1200,
  height: 1200,
})

const cover = photo('00_capa_mesa-pix', 'Totem Prisma NFC Lite preto e dourado, vista de duas faces: número de mesa e Pix.')

export const totemPrismaNfcLite = createTotemPrismaNfcLite(
  cover,
  [
    photo('01_pix_frente', 'Face Pix do Totem Prisma NFC Lite.'),
    photo('02_site_frente', 'Face Site do Totem Prisma NFC Lite.'),
    photo('03_mesa_frente', 'Face personalizada com número de mesa.'),
    photo('04_pix-site_angulo', 'Vista angulada das faces Pix e Site.'),
    photo('05_site-mesa_angulo', 'Vista angulada das faces Site e número de mesa.'),
    photo('06_escala_copo', 'Totem junto de um copo para referência visual de tamanho; copo não incluído.'),
    photo('07_pecas', 'Peças desmontadas do Totem, incluindo três placas trocáveis e base, em fundo branco.'),
  ],
  {
    src: `${imageRoot}/video-totem-giro-nfc.mp4`,
    poster: cover.src,
    caption: 'Demonstração real do giro do Totem e uso do NFC.',
  },
  'ORIGINAL',
)
