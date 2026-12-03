/**
 * Paleta de dados — azuis harmônicos (azul profundo → azul-céu → índigo), sem laranja.
 * Validada com o validador do skill dataviz (light, superfície #ffffff), pares adjacentes:
 * CVD ΔE ≥ 18.9, visão normal ΔE ≥ 20.0. Use SEMPRE nesta ordem (a ordem é o mecanismo de segurança).
 * O 3º tom (índigo) só pode ficar adjacente ao azul-céu — nunca vizinho do azul profundo.
 * O azul-céu fica < 3:1 de contraste → todo gráfico tem legenda/rótulos + visão em tabela.
 */
export const series = {
  blue: '#0f7a55',
  sky: '#2aa7b8',
  indigo: '#8a6fd0',
} as const

/** Rampa sequencial (azul, claro → escuro). */
export const blueRamp = [
  '#d3eee2', '#b6e2cf', '#97d4ba', '#74c4a3', '#51b08b', '#349d76', '#1f8a64', '#147f5a', '#0e7350', '#0d6447', '#0c563e', '#0a4834', '#083a2a',
]

/** Passos ordinais (funil): o mais claro ainda passa 2:1 contra o branco. */
export const ordinalBlue = ['#74c4a3', '#1f8a64', '#0d6447', '#083a2a']

export const status = {
  good: '#1aa04f',
  /** Atenção em azul-céu (sem laranja/amarelo na interface) — distinto do verde e do vermelho. */
  warning: '#2aa7b8',
  critical: '#dc3c3d',
} as const

export const ink = {
  primary: '#14231d',
  secondary: '#5f6873',
  grid: '#ececec',
  baseline: '#c2c2c2',
  deltaGood: '#137a3c',
  deltaBad: '#c22f30',
  neutral: '#b7bac2',
  deEmphasis: '#c4c7ce',
  /** Linha do gráfico no cartão de destaque (azul-escuro da marca). */
  hero: '#0d6447',
}

export function sequential(v: number, max: number) {
  if (max <= 0) return blueRamp[0]
  return blueRamp[Math.round((v / max) * (blueRamp.length - 1))]
}

/** Texto dentro de um preenchimento: branco ou quase-preto pela luminância. */
export function inkOn(hex: string) {
  const n = parseInt(hex.slice(1), 16)
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((c) => {
    const s = c / 255
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
  })
  const L = 0.2126 * r + 0.7152 * g + 0.0722 * b
  return L > 0.36 ? '#0b0b0b' : '#ffffff'
}
