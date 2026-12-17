export interface Usage {
  inputTokens: number;
  outputTokens: number;
}

export interface Pricing {
  inputPerMillion: number;
  outputPerMillion: number;
}

export function computeCostUSD(usage: Usage, pricing: Pricing): number {
  const inputCost: number =
    (usage.inputTokens / 1_000_000) * pricing.inputPerMillion;
  const outputCost: number =
    (usage.outputTokens / 1_000_000) * pricing.outputPerMillion;
  return inputCost + outputCost;
}
