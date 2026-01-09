/**
 * Sistema de AB Test para Landing Page
 * 
 * Gera variante aleatória baseada em cookie ou localStorage
 * Persiste a escolha para manter consistência durante a sessão
 */

export type Variant = 'A' | 'B'

interface ABTestConfig {
  testName: string
  variants: {
    A: any
    B: any
  }
  defaultVariant?: Variant
}

/**
 * Obtém ou cria variante para um teste AB
 * A variante é persistida em localStorage para manter consistência
 */
export function getABTestVariant(testName: string, defaultVariant: Variant = 'A'): Variant {
  if (typeof window === 'undefined') {
    return defaultVariant
  }

  const storageKey = `ab_test_${testName}`
  const stored = localStorage.getItem(storageKey) as Variant | null

  if (stored && (stored === 'A' || stored === 'B')) {
    return stored
  }

  // Gera variante aleatória (50/50)
  const variant = Math.random() < 0.5 ? 'A' : 'B'
  localStorage.setItem(storageKey, variant)

  // Rastrear no analytics
  if ((window as any).dataLayer) {
    ;(window as any).dataLayer.push({
      event: 'ab_test_assigned',
      test_name: testName,
      variant: variant
    })
  }

  return variant
}

/**
 * Registra conversão de uma variante
 */
export function trackABConversion(testName: string, variant: Variant) {
  if (typeof window === 'undefined') return

  if ((window as any).dataLayer) {
    ;(window as any).dataLayer.push({
      event: 'ab_test_conversion',
      test_name: testName,
      variant: variant
    })
  }

  if ((window as any).trackMetaEvent) {
    ;(window as any).trackMetaEvent('Conversion', {
      content_name: `AB Test: ${testName} - Variant ${variant}`,
      value: 1
    })
  }
}

/**
 * Hook para usar AB Test em componentes
 */
export function useABTest(config: ABTestConfig) {
  if (typeof window === 'undefined') {
    return {
      variant: config.defaultVariant || 'A',
      value: config.variants[config.defaultVariant || 'A']
    }
  }

  const variant = getABTestVariant(config.testName, config.defaultVariant)
  
  return {
    variant,
    value: config.variants[variant]
  }
}

