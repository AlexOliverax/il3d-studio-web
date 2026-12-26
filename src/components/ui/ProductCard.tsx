import type { Product } from '../../types'
import { STATUS_LABELS } from '../../types'
import { generateNotifyWhatsAppLink } from '../../utils/whatsapp'
import { OptimizedImage } from './OptimizedImage'
import { trackEvent } from '../../utils/analytics'
import { catalogPriceLabel } from '../../utils/catalog'
import './ProductCard.css'

interface ProductCardProps {
  product: Product
  onAddToCart: (product: Product) => void
  onOpenDetails: (product: Product) => void
  isInCart: boolean
  variants?: Product[]
  onVariantChange?: (id: string) => void
}

export function ProductCard({
  product,
  onAddToCart,
  onOpenDetails,
  isInCart,
  variants,
  onVariantChange,
}: ProductCardProps) {
  const {
    name,
    shortDescription,
    image,
    status,
    customizable,
    availableColors,
    approximateDimensions,
  } = product

  const price = catalogPriceLabel(product)
  const isReal = image.type === 'REAL_PRODUCT'
  const isDevelopment = status === 'DEVELOPMENT'
  const isOrderable = status === 'AVAILABLE' || status === 'QUOTE_ONLY'

  function handleAdd(e: React.MouseEvent) {
    e.stopPropagation()
    onAddToCart(product)
    trackEvent({ name: 'add_to_quote', payload: { productId: product.id, productName: product.name } })
  }

  function handleCardClick() {
    onOpenDetails(product)
    trackEvent({
      name: 'product_view',
      payload: { productId: product.id, productName: product.name, category: product.category },
    })
  }

  return (
    <article
      className={`product-card product-card--${status.toLowerCase()}`}
      aria-label={`Produto: ${name}`}
      onClick={handleCardClick}
    >
      {/* Imagem com OptimizedImage */}
      <div className="product-card__image-wrap">
        <OptimizedImage
          src={image.src}
          alt={image.alt}
          width={image.width || 800}
          height={image.height || 600}
          type={image.type}
          aspectRatio={product.image.width && product.image.height ? `${product.image.width}/${product.image.height}` : '4/3'}
        />

        {/* Badges superiores */}
        <div className="product-card__badges">
          {isReal ? (
            <span className="card-badge card-badge--real" title="Fotografia real da peça física produzida no estúdio">
              ● FOTO REAL
            </span>
          ) : image.type === 'PROMOTIONAL' ? (
            <span className="card-badge card-badge--concept">◐ IMAGEM ILUSTRATIVA</span>
          ) : null}

          {customizable && (
            <span className="card-badge card-badge--custom">
              ✏️ Personalizável
            </span>
          )}
        </div>
      </div>

      {/* Conteúdo do card */}
      <div className="product-card__body">
        <div className="product-card__header-row">
          <span className={`status-tag status-tag--${status.toLowerCase()}`}>
            {!!price && status === 'QUOTE_ONLY' ? 'PREÇO DE REFERÊNCIA' : STATUS_LABELS[status]}
          </span>
          {approximateDimensions && (
            <span className="product-card__dim" title="Tamanho aproximado">
              📏 {approximateDimensions}
            </span>
          )}
        </div>

        <h3 className="product-card__name">{name}</h3>

        <p className="product-card__description">
          {shortDescription || product.description}
        </p>

        {variants && variants.length > 1 && (
          <label className="product-card__variant" onClick={event => event.stopPropagation()}>
            Tamanho
            <select value={product.id} onChange={event => onVariantChange?.(event.target.value)}>
              {variants.map(item => <option key={item.id} value={item.id}>
                {item.variantLabel} — {item.price?.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
              </option>)}
            </select>
          </label>
        )}

        {price && (
          <p className="product-card__price"><strong>{price}</strong>{product.startingPrice === undefined && ' por unidade'}</p>
        )}

        {status === 'QUOTE_ONLY' && product.price !== undefined && (
          <p className="product-card__description">Valor de referência. Personalização, disponibilidade, prazo e frete confirmados no orçamento.</p>
        )}
        {/* Cores disponíveis prévias */}
        {availableColors && availableColors.length > 0 && (
          <div className="product-card__colors" aria-label="Cores disponíveis">
            <span className="colors-label">Cores:</span>
            <span className="colors-list">{availableColors.slice(0, 3).join(', ')}{availableColors.length > 3 ? '...' : ''}</span>
          </div>
        )}

        {/* Ações */}
        <div className="product-card__actions" onClick={(e) => e.stopPropagation()}>
          {isOrderable && (
            <button
              className={`btn btn-primary btn-sm product-card__btn-add${isInCart ? ' is-added' : ''}`}
              onClick={handleAdd}
              aria-label={isInCart ? `${name} já adicionado ao orçamento` : `Adicionar ${name} ao orçamento`}
            >
              {isInCart ? '✓ NO ORÇAMENTO' : status === 'AVAILABLE' ? 'ADICIONAR AO PEDIDO' : 'ADICIONAR AO ORÇAMENTO'}
            </button>
          )}

          {isDevelopment && (
            <a
              href={generateNotifyWhatsAppLink(name)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline btn-sm product-card__btn-notify"
              aria-label={`Consultar disponibilidade de ${name} no WhatsApp`}
              onClick={() =>
                trackEvent({
                  name: 'whatsapp_click',
                  payload: { origin: 'Catálogo - Disponibilidade', target: name },
                })
              }
            >
              CONSULTAR DISPONIBILIDADE
            </a>
          )}

          <button
            className="btn btn-ghost btn-sm product-card__btn-details"
            onClick={handleCardClick}
            aria-label={`Ver detalhes de ${name}`}
          >
            DETALHES
          </button>
        </div>
      </div>
    </article>
  )
}
