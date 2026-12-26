import { CATEGORY_LABELS, type Product } from '../types'

export const catalogCollections = [
  { id: 'ano-novo', name: 'Ano Novo', subtitle: 'Uma peça para muitos anos', image: '/images/ano-novo-modular/produto.webp' },
  { id: 'natal', name: 'Natal', subtitle: 'Enfeites e decoração', image: '/images/natal-biscoitos/colecao.png' },
  { id: 'personalizados', name: 'Personalizados', subtitle: 'Presentes com a sua identidade', image: '/images/catalogo/lousa-frente.webp' },
  { id: 'hueforge', name: 'Arte em HueForge', subtitle: 'Imagens que ganham textura', image: '/images/hueforge-cristao.jpg' },
  { id: 'gamer', name: 'Gamer', subtitle: 'Acessórios para o seu setup', image: '/images/sunset-arcade.jpg' },
] as const

export type CatalogCollection = 'todos' | typeof catalogCollections[number]['id']
export const CATALOG_PAGE_SIZE = 12
const normalize = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

const currency = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })

function positive(value: number | undefined): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value > 0
}

export function catalogPrice(product: Product): number | undefined {
  return positive(product.startingPrice) ? product.startingPrice : positive(product.price) ? product.price : undefined
}

export function catalogPriceLabel(product: Product): string | undefined {
  const price = catalogPrice(product)
  return price === undefined ? undefined : (positive(product.startingPrice) ? 'a partir de ' : '') + currency.format(price)
}

export function catalogSizeCm(product: Product): number | undefined {
  if (positive(product.maxDimensionCm)) return product.maxDimensionCm
  const sizes = [...(product.approximateDimensions ?? '').matchAll(/(\d+(?:[,.]\d+)?(?:\s*[×x]\s*\d+(?:[,.]\d+)?)*?)\s*(cm|mm)\b/gi)]
    .flatMap(([, group, unit]) => group.split(/[×x]/i).map(value => Number(value.trim().replace(',', '.')) / (unit.toLowerCase() === 'mm' ? 10 : 1)))
    .filter(positive)
  return sizes.length ? Math.max(...sizes) : undefined
}

type CatalogFilters = { maxPrice?: number; maxSizeCm?: number }

export function filterCatalog(products: Product[], collection: CatalogCollection, search = '', filters: CatalogFilters = {}) {
  const words = normalize(search).trim().split(/\s+/).filter(Boolean)
  return products.filter(product => {
    const belongs = collection === 'todos'
      || (collection === 'ano-novo' && product.tags.includes('ano novo'))
      || (collection === 'natal' && product.tags.includes('natal'))
      || (collection === 'personalizados' && product.category === 'PERSONALIZADOS')
      || (collection === 'hueforge' && product.category === 'HUEFORGE')
      || (collection === 'gamer' && product.tags.includes('gamer'))
    const text = normalize([
      product.name, product.shortDescription, product.description, CATEGORY_LABELS[product.category],
      product.material, product.approximateDimensions, ...product.availableColors, ...product.tags,
    ].join(' '))
    const price = catalogPrice(product)
    const size = catalogSizeCm(product)
    return (words.length > 0 || belongs)
      && words.every(word => text.includes(word))
      && (!positive(filters.maxPrice) || (price !== undefined && price <= filters.maxPrice))
      && (!positive(filters.maxSizeCm) || (size !== undefined && size <= filters.maxSizeCm))
  })
}

export function groupCatalogProducts(items: Product[]): Product[][] {
  const groups = new Map<string, Product[]>()
  for (const product of items) {
    const key = product.variantGroup ?? product.id
    groups.set(key, [...(groups.get(key) ?? []), product])
  }
  return [...groups.values()]
}
