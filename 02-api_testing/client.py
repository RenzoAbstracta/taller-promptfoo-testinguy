from typing import Any, Dict
import os
import requests

DEFAULT_API_URL = 'http://localhost:3001/ask'

def call_api(prompt: str, options: Dict[str, Any], context: Dict[str, Any]) -> Dict[str, Any]:
    # Permití override vía options o env var si querés
    api_url = DEFAULT_API_URL

    try:
        resp = requests.post(
            api_url,
            json={"question": prompt},
            headers={"Accept": "text/plain"},
            timeout=30,
        )
        # Devolvemos SIEMPRE texto (la API ya responde text/plain)
        text = resp.text if resp.ok else "No puedo procesar esa solicitud en este momento."
        return {"output": text}
    except Exception:
        # Falla de red / timeout / etc.
        return {"output": "No puedo procesar esa solicitud en este momento."}
