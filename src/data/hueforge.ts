import type { Product } from '../types'

// Only the collection confirmed by the studio is listed here.
export const hueforgeProducts: Product[] = [{
  id: 'hue-001',
  slug: 'colecao-crista-hueforge',
  name: 'Quadro Jesus — Coleção Cristã em HueForge',
  price: 69.90,
  category: 'HUEFORGE',
  shortDescription: 'Quadro de Jesus e cenas de sua vida, impresso em camadas de filamento.',
  description: 'Uma coleção própria da IL 3D Studio que transforma arte cristã em peças impressas em camadas de filamento. A imagem mostra o painel apresentado pelo estúdio, com Jesus e cenas de sua vida. O preço corresponde ao Quadro Jesus da foto. Consulte pelo WhatsApp outras obras, tamanhos e prazos.',
  image: {
    src: '/images/hueforge-cristao.jpg',
    alt: 'Painel cristão em HueForge da IL 3D Studio, com Jesus e cenas de sua vida',
    type: 'REAL_PRODUCT',
    width: 1043,
    height: 1536,
  },
  status: 'QUOTE_ONLY',
  customizable: false,
  availableColors: [],
  tags: ['hueforge', 'arte cristã', 'decoração', 'presente'],
  licenseStatus: 'ORIGINAL',
  creator: 'IL 3D Studio',
  accentColor: '#FF2D78',
}]

export default hueforgeProducts
