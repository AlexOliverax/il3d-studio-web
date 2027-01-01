import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { products } from '../src/data/products'
import { cartReducer, restoreCart, MAX_QUANTITY } from '../src/utils/cartState'
import { generateCartWhatsAppLink, generateGeneralWhatsAppLink } from '../src/utils/whatsapp'
import { SITE_CONFIG } from '../src/config/site'
import { CartDrawer } from '../src/components/cart/CartDrawer'
import { ProductModal } from '../src/components/ui/ProductModal'
import { FaqSection } from '../src/components/sections/FaqSection'
import { faqList } from '../src/data/faq'

const product = products[0]
for (const raw of [null, '', '{', '{}', 'null', '42', '[null,{}]', '[{"product":null,"quantity":1}]']) {
  assert.deepEqual(restoreCart(raw), [], 'Invalid persisted data must not crash the page')
}
const restored = restoreCart(JSON.stringify([
  { product: { id: product.id, name: 'Outdated name' }, quantity: 2.8, notes: 'Teste' },
  { product: { id: 'art-001' }, quantity: 1 },
  { product: { id: product.id }, quantity: 9 },
]))
assert.equal(restored.length, 1)
assert.equal(restored[0].product, product, 'Saved products must use the current catalog')
assert.equal(restored[0].quantity, 2)
for (const qty of [NaN, Infinity, -1, 0, 1.5, 5000]) {
  const result = cartReducer(restored, { type: 'UPDATE_QTY', productId: product.id, quantity: qty })
  assert(Number.isInteger(result[0].quantity) && result[0].quantity >= 1 && result[0].quantity <= MAX_QUANTITY)
}
const url = new URL(generateCartWhatsAppLink(restored, 'João & Maria', 'Entregar após 18h'))
const text = url.searchParams.get('text')!
assert(text.includes('João & Maria') && text.includes(product.name) && text.includes('(x2)') && text.includes('Teste'))
assert.equal(new URL(generateGeneralWhatsAppLink()).pathname, `/${SITE_CONFIG.whatsapp.defaultNumber}`)
for (const p of products) assert(existsSync(`public${p.image.src}`), 'Catalog image must exist')
const noop = () => {}
const drawer = renderToStaticMarkup(React.createElement(CartDrawer, {
  isOpen: false, items: restored, onClose: noop, onRemove: noop,
  onUpdateQuantity: noop, onUpdateColor: noop, onUpdateNotes: noop,
}))
assert.equal(drawer, '', 'Closed quote drawers must not expose focusable controls')
const pending = { ...product, licenseStatus: 'PENDING_LICENSE' as const }
const modal = renderToStaticMarkup(React.createElement(ProductModal, {
  product: pending, isOpen: true, onClose: noop, onAddToCart: noop, isInCart: false,
}))
assert(modal.includes('Autorização comercial em verificação'))
assert(!modal.includes('licença comercial autorizada'))
const faq = renderToStaticMarkup(React.createElement(FaqSection))
const structured = JSON.parse(faq.match(/<script[^>]*>(.*?)<\/script>/)![1])
assert.deepEqual(structured.mainEntity.map((q: { acceptedAnswer: { text: string } }) => q.acceptedAnswer.text), faqList.map(q => q.answer))
console.log('Passed: cart recovery, quantities, WhatsApp encoding, assets, hidden drawers, license labels and FAQ consistency.')

// Catalog navigation and product presentation.
const { filterCatalog, catalogCollections, CATALOG_PAGE_SIZE } = await import('../src/utils/catalog')
const { CollectionSection } = await import('../src/components/sections/CollectionSection')
const { ProductCard } = await import('../src/components/ui/ProductCard')
assert.equal(new Set(products.map(p => p.id)).size, products.length)
for (const p of products) {
  for (const image of p.gallery ?? []) assert(existsSync(`public${image.src}`), `Missing gallery image: ${image.src}`)
}
for (const collection of catalogCollections) {
  assert(existsSync(`public${collection.image}`))
  assert(filterCatalog(products, collection.id).length > 0)
}
assert.deepEqual(filterCatalog(products, 'natal', 'arvore'), filterCatalog(products, 'natal', 'árvore'), 'Search ignores accents')
assert.deepEqual(filterCatalog(products, 'hueforge', 'casinha'), filterCatalog(products, 'todos', 'casinha'), 'Text search spans all collections')
assert.equal(filterCatalog(products, 'todos', 'inexistente-xyz').length, 0)
const ornaments = products.filter(p => p.id.startsWith('natal-biscoito-'))
assert.equal(ornaments.length, 6)
assert(ornaments.every(p => p.status === 'QUOTE_ONLY' && p.licenseStatus === 'ORIGINAL' && p.image.type === 'DIGITAL_RENDER'))
const catalog = renderToStaticMarkup(React.createElement(CollectionSection, { onAddToCart: noop, onOpenDetails: noop, isInCart: () => false }))
assert.equal((catalog.match(/class="product-card product-card--/g) ?? []).length, CATALOG_PAGE_SIZE, 'Only one page of products renders')
assert(catalog.includes('Buscar em todo o catálogo') && catalog.includes('Preço inicial até') && catalog.includes('Maior dimensão até') && catalog.includes('Próxima'))
const developmentProduct = { ...ornaments[0], status: 'DEVELOPMENT' as const, developmentNote: 'Encaixe precisa de teste' }
for (const markup of [
  renderToStaticMarkup(React.createElement(ProductCard, { product: developmentProduct, onAddToCart: noop, onOpenDetails: noop, isInCart: false })),
  renderToStaticMarkup(React.createElement(ProductModal, { product: developmentProduct, isOpen: true, onClose: noop, onAddToCart: noop, isInCart: false })),
]) {
  assert(!/CONCEITO|EM DESENVOLVIMENTO|Encaixe precisa de teste|Fase de Laboratório|FOTO REAL/.test(markup))
  assert(markup.includes('CONSULTAR DISPONIBILIDADE'))
}
console.log('Passed: catalog collections, accent-insensitive search, pagination, six ornaments, gallery assets and commercial presentation.')

const newYear = filterCatalog(products, 'ano-novo', 'números trocáveis')
assert.equal(newYear.length, 1)
assert(!filterCatalog(products, 'natal').some(p => p.id === newYear[0].id))
assert(newYear[0].video)
for (const asset of [newYear[0].video.src, newYear[0].video.poster, newYear[0].video.captions]) {
  assert(asset && existsSync(`public${asset}`), `Missing video asset: ${asset}`)
}
const newYearModal = renderToStaticMarkup(React.createElement(ProductModal, {
  product: newYear[0], isOpen: true, onClose: noop, onAddToCart: noop, isInCart: false,
}))
assert(newYearModal.includes('<video controls="" playsinline="" preload="none"'))
assert(newYearModal.includes('kind="captions"') && newYearModal.includes('Demonstração ilustrativa em 3D'))
assert(!newYearModal.includes('autoPlay') && !newYearModal.includes('autoplay'))
console.log('Passed: New Year discovery, video assets, captions and user-controlled playback.')

assert.deepEqual(filterCatalog(products, 'gamer', 'DualSense').map(product => product.id), ['sunset-arcade'])
assert(!filterCatalog(products, 'gamer').some(product => product.tags.includes('natal')))

// A combined catalog must retain the priced listings from main.
assert.equal(new Set(products.map(p => p.slug)).size, products.length)
for (const [id, price] of [
  ['natal-pote-biscoito', 39.90],
  ['natal-arvore-mini-5cm', 29.90],
  ['natal-arvore-maior', 49.90],
] as const) {
  const product = filterCatalog(products, 'natal').find(p => p.id === id)
  assert(product, `Missing listing from main: ${id}`)
  assert.equal(product.price, price)
  assert.equal(product.image.type, 'PROMOTIONAL')
  assert.equal(product.licenseStatus, 'PENDING_LICENSE')
}
assert.equal(products.filter(p => p.slug === 'suporte-dualsense-sunset-arcade').length, 1)
console.log('Passed: consolidated catalog retains the three priced listings and one Sunset Arcade.')

const { catalogPriceLabel, catalogSizeCm } = await import('../src/utils/catalog')
const pricedProduct = { ...product, startingPrice: 49.9, approximateDimensions: '10 × 4,5 × 1 cm' }
const unknownProduct = { ...product, startingPrice: undefined, price: undefined, approximateDimensions: undefined }
assert.equal(catalogPriceLabel(pricedProduct)?.split(String.fromCharCode(160)).join(' '), 'a partir de R$ 49,90')
assert.equal(catalogSizeCm(pricedProduct), 10)
assert.equal(catalogSizeCm({ ...product, approximateDimensions: '40 × 65 mm' }), 6.5)
assert.deepEqual(filterCatalog([pricedProduct, unknownProduct], 'todos', '', { maxPrice: 50, maxSizeCm: 10 }), [pricedProduct])
assert.deepEqual(filterCatalog([pricedProduct, unknownProduct], 'todos', '', { maxPrice: 49.89 }), [])
assert.deepEqual(filterCatalog([pricedProduct, unknownProduct], 'todos', '', { maxSizeCm: 9.99 }), [])
const header = renderToStaticMarkup(React.createElement((await import('../src/components/layout/Header')).Header, { cartCount: 0, onCartOpen: noop }))
const footer = renderToStaticMarkup(React.createElement((await import('../src/components/layout/Footer')).Footer, { onOpenPolicy: noop }))
for (const html of [header, footer]) assert(html.includes('https://www.instagram.com/studioil3d/'))
const links = await import('../src/utils/whatsapp')
const sampleLinks = [
  [links.generateCartWhatsAppLink(restored, 'João', ''), 'Meu Orçamento'],
  [links.generateFloatingWhatsAppLink(), 'Orçamento Rápido'],
  [links.generateGeneralWhatsAppLink(), 'Contato Direto'],
  [links.generateNotifyWhatsAppLink(product.name), product.name],
  [links.generateAvailabilityWhatsAppLink(product.name), product.name],
  [links.generatePartyWhatsAppLink(), 'Lembrancinhas e Festas'],
  [links.generateCustomRequestWhatsAppLink({ name: 'Mário', idea: 'Ideia original', color: '', quantity: '', approximateDimensions: '', deadline: '' }), 'Ideia original'],
]
for (const [link, expected] of sampleLinks) {
  const url = new URL(link)
  assert.equal(url.origin, 'https://wa.me')
  assert.equal(url.pathname, '/5511950455233')
  assert(url.searchParams.get('text')?.includes(expected), 'WhatsApp link must preserve context')
}
const details = renderToStaticMarkup(React.createElement(ProductModal, {
  product: { ...pricedProduct, careInstructions: 'Proteger de impacto', defectExchange: 'Política validada', productionLeadTime: 'Prazo validado' },
  isOpen: true, onClose: noop, onAddToCart: noop, isInCart: false,
}))
assert(details.includes('Cuidados com a peça:') && details.includes('Troca em caso de defeito:') && details.includes('Tempo de produção:'))
assert(!modal.includes('Cuidados com a peça:') && !modal.includes('Troca em caso de defeito:'))
console.log('Passed: starting-price formatting, filters and missing-data handling, Instagram, commercial detail fields and all seven WhatsApp message routes.')

// Integration regressions from combining the independently developed branches.
for (const testProduct of [
  { ...product, price: 39.9, startingPrice: undefined },
  { ...product, price: 99.9, startingPrice: 49.9 },
]) {
  const expected = catalogPriceLabel(testProduct)!
  for (const html of [
    renderToStaticMarkup(React.createElement(ProductCard, { product: testProduct, onAddToCart: noop, onOpenDetails: noop, isInCart: false })),
    renderToStaticMarkup(React.createElement(ProductModal, { product: testProduct, isOpen: true, onClose: noop, onAddToCart: noop, isInCart: false })),
  ]) {
    assert.equal(html.split(expected).length - 1, 1, 'Show one price with the correct fixed or starting-price basis')
  }
}
assert.equal(products.find(p => p.id === 'sunset-arcade')?.price, 59.9)
const opener = products.find(p => p.id === 'chaveiro-abridor-mini-celular')!
assert(opener && !catalogPriceLabel(opener), 'Do not reuse the Mercado Livre kit price as the single-keyring price')
const openerModal = renderToStaticMarkup(React.createElement(ProductModal, {
  product: opener, isOpen: true, onClose: noop, onAddToCart: noop, isInCart: false,
}))
for (const photo of opener.gallery!) assert(openerModal.includes(photo.src), 'Keep both real photos alongside the promotional cover')
assert.equal(CATALOG_PAGE_SIZE, 12)
console.log('Passed: integrated prices, keyring media, channel-specific pricing and twelve-product pagination.')

// Totem Prisma NFC Lite: approved site price, media completeness and contact flow.
const totems = filterCatalog(products, 'todos', 'Totem Prisma NFC Lite')
assert.equal(totems.length, 1)
const totem = totems[0]
assert.equal(totem.price, 79.90)
assert.equal(totem.productionLeadTime, '5 dias úteis')
assert.equal(totem.material, 'PETG')
assert.equal(totem.licenseStatus, 'ORIGINAL')
assert.equal(totem.gallery?.length, 7)
assert(totem.description.includes('não realiza pagamento por aproximação'))
assert(totem.image.type === 'REAL_PRODUCT' && totem.gallery?.every(photo => photo.type === 'REAL_PRODUCT'))
assert(totem.gallery?.at(-1)?.src.endsWith('07_pecas.webp'))
assert(totem.video && existsSync('public' + totem.video.src) && existsSync('public' + totem.video.poster))
const totemLabel = catalogPriceLabel(totem)!
assert.equal(totemLabel.replace(/\u00a0/g, ' '), 'R$ 79,90')
for (const html of [
  renderToStaticMarkup(React.createElement(ProductCard, { product: totem, onAddToCart: noop, onOpenDetails: noop, isInCart: false })),
  renderToStaticMarkup(React.createElement(ProductModal, { product: totem, isOpen: true, onClose: noop, onAddToCart: noop, isInCart: false })),
]) {
  assert(html.includes(totemLabel))
}
const totemQuote = new URL(generateCartWhatsAppLink([{product: totem, quantity: 1}], '', ''))
assert.equal(totemQuote.pathname, '/5511950455233')
assert(totemQuote.searchParams.get('text')?.includes(totem.name))
console.log('Passed: Totem pricing, production lead time, original license, approved media, search, card/modal and WhatsApp quote.')
