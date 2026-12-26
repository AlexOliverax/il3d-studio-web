import { useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { ProductCard } from '../ui/ProductCard'
import products from '../../data/products'
import type { Product } from '../../types'
import { catalogCollections, CATALOG_PAGE_SIZE, filterCatalog, groupCatalogProducts } from '../../utils/catalog'
import type { CatalogCollection } from '../../utils/catalog'
import './CollectionSection.css'

interface CollectionSectionProps {
  onAddToCart: (product: Product) => void
  onOpenDetails: (product: Product) => void
  isInCart: (id: string) => boolean
}

export function CollectionSection({ onAddToCart, onOpenDetails, isInCart }: CollectionSectionProps) {
  const [collection, setCollection] = useState<CatalogCollection>('todos')
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [priceLimit, setPriceLimit] = useState('')
  const [sizeLimit, setSizeLimit] = useState('')
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>({})
  const resultsRef = useRef<HTMLHeadingElement>(null)
  const featured = ['natal-arvore-mini-5cm', 'sunset-arcade', 'natal-pote-biscoito']
  const rank = (id: string) => featured.includes(id) ? featured.indexOf(id) : 99
  const ordered = [...products].sort((a, b) => rank(a.id) - rank(b.id))
  const filtered = groupCatalogProducts(filterCatalog(ordered, collection, search, {maxPrice: priceLimit ? Number(priceLimit) : undefined, maxSizeCm: sizeLimit ? Number(sizeLimit) : undefined}))
  const pages = Math.max(1, Math.ceil(filtered.length / CATALOG_PAGE_SIZE))
  const visible = filtered.slice((page - 1) * CATALOG_PAGE_SIZE, page * CATALOG_PAGE_SIZE)
  const title = search.trim() ? 'Resultados em todo o catálogo' : catalogCollections.find(item => item.id === collection)?.name ?? 'Todas as criações'

  function selectCollection(id: CatalogCollection) {
    flushSync(() => {
      setCollection(id)
      setSearch('')
      setPriceLimit('')
      setSizeLimit('')
      setPage(1)
    })
    scrollToResults()
  }

  function changePage(next: number) {
    setPage(next)
    scrollToResults()
  }

  function scrollToResults() {
    resultsRef.current?.scrollIntoView({ block: 'start' })
    resultsRef.current?.focus({ preventScroll: true })
  }

  return (
    <section className="collection-section" id="produtos" aria-labelledby="collection-title">
      <div className="container">
        <div className="section-header">
          <span className="pill-tag">CRIAÇÕES IL 3D STUDIO</span>
          <h2 className="section-title" id="collection-title">ENCONTRE SEU<br /><span className="section-title__accent">PRÓXIMO PRESENTE.</span></h2>
          <p className="section-subtitle">Comece pela nossa seleção para presentear e decorar. Em Detalhes, confira as imagens e o que acompanha cada peça; adicione suas escolhas ao orçamento para conversar no WhatsApp.</p>
        </div>
        <div className="catalog-collections" aria-label="Escolher coleção">
          {catalogCollections.map(item => (
            <button key={item.id} className={`catalog-collection${collection === item.id ? ' is-active' : ''}`}
              aria-pressed={collection === item.id} aria-controls="catalog-results" onClick={() => selectCollection(item.id)}>
              <img src={item.image} alt="" width="240" height="160" loading="lazy" />
              <span className="catalog-collection__name">{item.name} <span>({groupCatalogProducts(filterCatalog(products, item.id)).length})</span></span>
              <span className="catalog-collection__subtitle">{item.subtitle}</span>
            </button>
          ))}
        </div>
        <div className="catalog-toolbar">
          <button className={`filter-btn${collection === 'todos' ? ' is-active' : ''}`} aria-pressed={collection === 'todos'}
            aria-controls="catalog-results" onClick={() => selectCollection('todos')}>Ver todos ({groupCatalogProducts(products).length})</button>
          <label className="catalog-search">Buscar em todo o catálogo
            <input type="search" value={search} placeholder="Ex.: casinha, professora, Natal…"
              onChange={event => { setSearch(event.target.value); setCollection('todos'); setPage(1) }} />
          </label>
          <label className="catalog-search catalog-limit">Preço inicial até (R$)
            <input type="number" min="0.01" step="0.01" inputMode="decimal" placeholder="Qualquer preço"
              value={priceLimit} onChange={event => { setPriceLimit(event.target.value); setPage(1) }} />
          </label>
          <label className="catalog-search catalog-limit">Maior dimensão até (cm)
            <input type="number" min="0.1" step="0.1" inputMode="decimal" placeholder="Qualquer tamanho"
              value={sizeLimit} onChange={event => { setSizeLimit(event.target.value); setPage(1) }} />
          </label>
        </div>
        {(Number(priceLimit) > 0 || Number(sizeLimit) > 0) && <p className="catalog-count">Peças sem preço ou medida informados não aparecem no respectivo filtro.</p>}
        <div id="catalog-results">
          <h3 className="catalog-results-title" ref={resultsRef} tabIndex={-1}>{title}</h3>
          <p className="catalog-count" role="status">{filtered.length} {filtered.length === 1 ? 'produto encontrado' : 'produtos encontrados'}{filtered.length > 0 && ` · página ${page} de ${pages}`}</p>
          <div className="products-grid" role="list" aria-label={title}>
            {visible.map(group => {
              const key = `${group[0].variantGroup ?? group[0].id}:${collection}:${search}`
              const variants = group[0].variantGroup ? group : undefined
              const product = (variants ?? group).find(item => item.id === selectedVariants[key]) ?? group[0]
              return <div key={key} role="listitem">
                <ProductCard product={product} onAddToCart={onAddToCart}
                  onOpenDetails={onOpenDetails} isInCart={isInCart(product.id)}
                  variants={variants} onVariantChange={id => setSelectedVariants(current => ({ ...current, [key]: id }))} />
              </div>
            })}
          </div>
          {filtered.length === 0 && <div className="catalog-empty"><p>Nenhuma peça encontrada. Tente outro nome ou ajuste os filtros.</p>
            <button className="btn btn-outline" onClick={() => selectCollection('todos')}>Limpar busca e ver todos</button></div>}
          {pages > 1 && <nav className="catalog-pagination" aria-label="Páginas do catálogo">
            <button className="btn btn-outline btn-sm" disabled={page === 1} onClick={() => changePage(page - 1)}>← Anterior</button>
            <span>{page} de {pages}</span>
            <button className="btn btn-outline btn-sm" disabled={page === pages} onClick={() => changePage(page + 1)}>Próxima →</button>
          </nav>}
        </div>
      </div>
    </section>
  )
}
