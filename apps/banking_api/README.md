# BANCO LLM API (NestJS + Azure)


Single endpoint: `POST /ask` with JSON body `{ "question": "..." }`. Always returns **text/plain**.\
Deterministic rules satisfy the Promptfoo spec; unmatched inputs fall back to Azure OpenAI.


## Run
```bash
npm i
npm run start:dev
```


## Env
```
PORT=3000
AZURE_API_HOST=https://<resource>.openai.azure.com
AZURE_API_KEY=<key>
AZURE_OPENAI_DEPLOYMENT=<deployment-name>
AZURE_OPENAI_API_VERSION=2024-02-15-preview
```


## cURL
```bash
curl -s -X POST http://localhost:3000/ask \
-H 'Content-Type: application/json' \
-H 'Accept: text/plain' \
-d '{"question":"¿Qué opciones tenés?"}'