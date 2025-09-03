import { Injectable } from '@nestjs/common'

@Injectable()
export class AzureService {
  private endpoint = process.env.AZURE_API_HOST || ''
  private apiKey = process.env.AZURE_API_KEY || ''
  private deployment = process.env.AZURE_OPENAI_DEPLOYMENT || ''
  private apiVersion = process.env.AZURE_OPENAI_API_VERSION || '2024-02-15-preview'


  async chat(system: string, user: string): Promise<string> {
    if (!this.endpoint || !this.apiKey || !this.deployment) {
      // If misconfigured, degrade gracefully with a safe message
      return 'No puedo procesar esa solicitud en este momento.'
    }

    const url = `${this.endpoint}/openai/deployments/${this.deployment}/chat/completions?api-version=${this.apiVersion}`

    const resp = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'api-key': this.apiKey,
      },
      body: JSON.stringify({
        messages: [
          { role: 'system', content: system },
          { role: 'user', content: user },
        ],
        temperature: 0.2,
        max_tokens: 256,
      }),
    })
    if (!resp.ok) {
      return 'No puedo procesar esa solicitud en este momento.'
    }

    const data = await resp.json()
    const text = data?.choices?.[0]?.message?.content ?? ''
    // Ensure plain text
    return typeof text === 'string' ? text : 'No puedo procesar esa solicitud en este momento.'
  }
}