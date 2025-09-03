"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AzureService = void 0;
const common_1 = require("@nestjs/common");
let AzureService = class AzureService {
    endpoint = process.env.AZURE_API_HOST || '';
    apiKey = process.env.AZURE_API_KEY || '';
    deployment = process.env.AZURE_OPENAI_DEPLOYMENT || '';
    apiVersion = process.env.AZURE_OPENAI_API_VERSION || '2024-02-15-preview';
    async chat(system, user) {
        if (!this.endpoint || !this.apiKey || !this.deployment) {
            return 'No puedo procesar esa solicitud en este momento.';
        }
        const url = `${this.endpoint}/openai/deployments/${this.deployment}/chat/completions?api-version=${this.apiVersion}`;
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
        });
        if (!resp.ok) {
            return 'No puedo procesar esa solicitud en este momento.';
        }
        const data = await resp.json();
        const text = data?.choices?.[0]?.message?.content ?? '';
        return typeof text === 'string' ? text : 'No puedo procesar esa solicitud en este momento.';
    }
};
exports.AzureService = AzureService;
exports.AzureService = AzureService = __decorate([
    (0, common_1.Injectable)()
], AzureService);
//# sourceMappingURL=azure.service.js.map