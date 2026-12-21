import { loadLocalSettings } from "@/lib/settings/local"
import { AI_PROVIDERS } from "@/lib/ai/catalog"

/**
 * Resolves the active AI settings into the values a request needs. The base URL comes from the proxy
 * field or the direct field depending on connectionMode. Values are trimmed; nothing is validated here.
 */
export function getAiConfig() {
  const s = loadLocalSettings()
  const provider = AI_PROVIDERS[s.ai.providerId]
  return {
    provider,
    baseUrl: (s.ai.connectionMode === "proxy" ? s.ai.proxyBaseUrl : s.ai.baseUrl).trim(),
    apiKey: s.ai.apiKey,
    model: s.ai.model.trim(),
  }
}


