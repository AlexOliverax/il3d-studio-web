// ============================================================
// Camada de Telemetria & Analytics — IL 3D Studio
// Despacha eventos compatíveis com Google Analytics (GA4) / Plausible / Custom
// Respeita privacidade e não coleta dados sensíveis.
// ============================================================

type AnalyticsCallable = (...args: unknown[]) => void

export type AnalyticsEvent =
  | { name: 'page_view'; payload: Record<string, never> }
  | { name: 'whatsapp_click'; payload: { origin: string; target?: string } }
  | { name: 'product_view'; payload: { productId: string; productName: string; category: string } }
  | { name: 'add_to_quote'; payload: { productId: string; productName: string } }
  | { name: 'remove_from_quote'; payload: { productId: string } }
  | { name: 'quote_whatsapp_submit'; payload: { itemCount: number } }
  | { name: 'custom_request_submit'; payload: { hasColor: boolean; hasQty: boolean } }
  | { name: 'category_filter'; payload: { category: string } }
  | { name: 'faq_open'; payload: { questionId: string; questionIndex: number; question: string } }

export function trackEvent(event: AnalyticsEvent): void {
  try {
    sendMetric(event)
    // 1. GA4 gtag wrapper
    if (
      typeof window !== 'undefined' &&
      typeof (window as unknown as { gtag?: AnalyticsCallable }).gtag === 'function'
    ) {
      ;(window as unknown as { gtag: AnalyticsCallable }).gtag('event', event.name, event.payload)
    }

    // 2. Plausible wrapper
    if (
      typeof window !== 'undefined' &&
      typeof (window as unknown as { plausible?: AnalyticsCallable }).plausible === 'function'
    ) {
      ;(window as unknown as { plausible: AnalyticsCallable }).plausible(event.name, {
        props: event.payload,
      })
    }

    // 3. Log discreto em ambiente de desenvolvimento
    if (import.meta.env.DEV) {
      console.log(`📊 [Analytics] ${event.name}:`, event.payload)
    }
  } catch (err) {
    // Analytics nunca deve quebrar o fluxo do usuário
    console.debug('[Analytics Error]', err)
  }
}


export function acquisitionSource(): string {
  try {
    const prior = sessionStorage.getItem('il3d_source')
    if (prior) return prior
    const hint = (new URLSearchParams(location.search).get('utm_source') || '').toLowerCase()
    const allowed = ['instagram', 'whatsapp', 'google', 'facebook', 'indicacao']
    let source = allowed.includes(hint) ? hint : 'direct'
    if (!hint && document.referrer) {
      const host = new URL(document.referrer).hostname
      if (host !== location.hostname) {
        source = /(^|\.)instagram\.com$/.test(host) ? 'instagram'
          : /(^|\.)google\.com(\.br)?$/.test(host) ? 'google'
          : /(^|\.)facebook\.com$/.test(host) ? 'facebook' : 'other'
      }
    }
    sessionStorage.setItem('il3d_source', source)
    return source
  } catch { return 'direct' }
}

function sendMetric(event: AnalyticsEvent): void {
  if (navigator.doNotTrack === '1' || (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl) return
  if (localStorage.getItem('il3d_metrics_off') === '1') return
  let session = sessionStorage.getItem('il3d_metrics_session')
  if (!session) { session = crypto.randomUUID(); sessionStorage.setItem('il3d_metrics_session', session) }
  const payload = event.payload as { productId?: string; questionId?: string }
  const body = JSON.stringify({ id: crypto.randomUUID(), session, event: event.name,
    source: acquisitionSource(), product: payload.productId || '', ...(event.name === 'faq_open' ? { faq: payload.questionId } : {}) })
  void fetch('/api/metrics', { method: 'POST', headers: { 'Content-Type': 'application/json' },
    body, keepalive: true, credentials: 'omit' }).catch(() => {})
}
