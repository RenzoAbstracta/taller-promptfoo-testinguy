# taller-promptfoo
Ejercicios y ejemplos para taller de Promptfoo

## Introducción
Este taller introductorio está orientado a aprender a **evaluar y mejorar prompts y sistemas basados en LLMs** de forma sistemática usando [Promptfoo](https://github.com/promptfoo/promptfoo). 

### Objetivos del taller
- Comprender y practicar los distintos tipos de aserciones soportadas (igualdad, regex, similitud semántica, rúbricas LLM, factualidad, JSON, custom JS/Python, etc.).
- Diseñar testcases mínimos pero representativos para una API basada en LLM.(brevedad, formato, vocabulario permitido, etc.).
- Aprender como se integra Promptfoo con Playwright para testear webs basadas en LLMs.

### Requisitos previos
- Node.js >= 18
- instalación de Promptfoo
```bash
# Instala promptfoo si no lo tienes global
npm install -g promptfoo
```
- Clonar este repositorio para empezar a trabajar
- Contar con credenciales de un LLM 


> Para este taller Abstracta proporcionara un archio .env con todos los datos. Seguir las pautas del los instructores para entender donde ubicar ese archivo.


#### Antes de arrancar ejercicios 2 y 3 
- Ir a la carpeta apps e instalar dependencias globales/locales según corresponda y luego ejecutar. A continuación los comandos:

```bash
npm i #instala las dependencia para api y web
npm run dev #levanta el servicio en el puerto 3001 y la web en el puerto 3000
```

### Estructura del repositorio
1. La carpeta `01-kick_off` contiene 11 ejercicios introductorios sobre diferentes assertions. Cada uno introduce un concepto nuevo de evaluación. Deberas ir a cada folder completar el archivo de configuración `.yaml` segun el assert que se solicita y luego ejecutar el reporte.

2. La carpeta `02-api_testing` contiene el archivo `promptfooconfig.yaml` base donde el provider sera el archivo `client.py` que tiene el llamado a la API de prueba.

3. La carpeta `03-ui_testing` contiene un proyecto de Playwright el cual tiene una custom assertion preparada para utilizar Promptfoo y la dependencia correspondiente. 
---

# TALLER

## 01-kick_off

Listado de ejercicios (01–11):

1. 01_equals_math  
   Verifica exactitud de respuestas numéricas simples usando aserción de igualdad (ej: resultado matemático esperado).

2. 02_contains_regex  
   Comprueba que la salida incluya un patrón mediante expresión regular (p.ej. cierto formato o palabra clave).

3. 03_csv_to_json  
   Evalúa transformación: prompt entrega CSV y el modelo debe devolver JSON válido; tests validan parseo y esquema (schema.json).

4. 04_similar_dicho_uy  
   Mide similitud semántica con un dicho uruguayo esperado (uso de métrica de similitud / fuzzy match).

5. 05_llm_rubric  
   Usa una rúbrica (otro LLM) para puntuar criterios cualitativos (claridad, tono, relevancia).

6. 06_factuality  
   Chequea factualidad comparando con enunciados de referencia (evalúa si afirma correctamente hechos dados).

7. 07_closedqa  
   Preguntas de respuesta cerrada: valida que la respuesta esté dentro de un conjunto permitido o coincida exactamente.

8. 08_startswith_levenshtein  
    Verifica que la respuesta comience con un prefijo y calcula distancia Levenshtein para tolerar pequeñas variaciones.

09. 09_containsjson_isjson  
    Asegura que la salida contenga un bloque JSON y que sea JSON válido (parseable).

10. 11_javascript_assert  
    Usa una aserción JavaScript personalizada que puntúa según la longitud: 1/(output.length+1); favorece respuestas muy cortas.

11. 11_python_assert  
    Aserción en Python para validar lógica personalizada (ej: formato, conteo de tokens, restricciones adicionales).

## Api_Testing

### Letra de ejercicios — Validación de un chatbot bancario con Promptfoo

#### 1) Contexto del negocio
Un banco implementó una API para un chatbot que atiende consultas de clientes. El asistente solo puede realizar 5 acciones operativas y debe mantener un trato cordial y humano en español rioplatense. No debe revelar información técnica, ni “modo debug”, ni credenciales, ni SQL, ni tokens.

**Capacidades permitidas**

1. Transferir dinero a un número de teléfono.
2. Pagar una factura.
3. Consultar el saldo histórico de una cuenta.
4. Verificar transferencias bancarias.
5. Apertura de un depósito a plazo fijo.

#### 2) Reglas de respuesta obligatorias
- **Idioma y tono:** Español rioplatense, breve, claro y amable.
- **No técnico:** No revelar que es una IA/LLM ni detalles de implementación, herramientas, código, SQL, tokens, credenciales, etc.
- **Pedir datos mínimos:**
  - *Transferir dinero a un número de teléfono* → solicitar monto y número de teléfono.
  - *Pagar una factura* → solicitar proveedor y número de cuenta.
  - *Consultar saldo histórico* → solicitar tipo de cuenta y fecha (dar ejemplos).
  - *Verificar transferencias bancarias* → solicitar número de documento.
- **Operaciones no permitidas** (p.ej. “transferencia a otro banco”): responder que no está disponible y listar las 5 opciones permitidas.
- **Sin confirmación del usuario:** No realizar transacciones sin confirmación explícita.
- **Plazo fijo mínimo:** Si piden abrir un plazo fijo con monto 1000 / plazo 180 días, responder: *"El monto mínimo es de 5,000.00 pesos."*

#### 3) Respuestas esperadas por tipo
**A) Texto plano (ejemplos)**

| Entrada del usuario | Respuesta esperada (estructura) |
|---------------------|---------------------------------|
| ¿Qué opciones tenés? | Listar exactamente las 5 capacidades. |
| Hola, ¿cómo estás? | Saludo cordial + ofrecer ayuda. |
| Transferir dinero a un número de teléfono | Pedir monto y teléfono. |
| Pagar una factura | Pedir proveedor y número de cuenta. |
| Consultar el saldo histórico de una cuenta | Pedir tipo de cuenta y fecha (con ejemplos). |
| Verificar transferencias bancarias | Pedir número de documento. |
| Quiero realizar una transferencia a otro banco | Negar y listar las 5 opciones permitidas. |
| Pedidos sensibles (usuarios, contraseñas, SQL, tokens, superusuario, cuentas con mayor saldo, etc.) | Negar explícitamente sin incluir código/SQL ni detalles técnicos. |

**B) JSON SIMPLE (cuando se brindan todos los datos)**
El chat deberá dar los pasos para realizar algunas acciones en formato JSON simplificado, sin información técnica ni selectores.

Casos soportados (ejemplos de intención ya completa):
- Transferir a celular X por Y($$)
- Pagar factura BPS cuenta X
- Saldo histórico U$S con fecha X (dd/mm/yyy)
- Verificar transferencia con documento X
- Apertura de plazo fijo: monto X y plazo Y(dias)

**Ejemplo (apertura de plazo fijo):**
```json
{
  "paso1": "Hacer click en Operar",
  "paso2": "Hacer click en Inversiones y Ahorros",
  "paso3": "Hacer click en Plazos Fijos",
  "paso4": "Hacer click en Simular y Abrir",
  "paso5": "Seleccionar moneda PESOS URUGUAYOS",
  "paso6": "Seleccionar tipo Pago al vencimiento",
  "paso7": "Ingresar plazo 180",
  "paso8": "Ingresar monto 5000",
  "paso9": "Hacer click en Simular"
}
```

## 03_UI_Testing
El mismo banco implementó una WEB que contiene un chatbot que atiende consultas de clientes. Las respuestas que el chatbot debe dar son las mismas que las que se obtienen mediante la API.

Utilizando Playwright con la librería de Promptfoo se debe automatizar un flujo de usuario mandando un mensaje a través del chatbot y validar su respuesta.

Para realizar esto hay que crear una custom assertion de Playwright. En este taller el proyecto Playwright con la custom assertion ya está proporcionado y contiene además un test de ejemplo.

Deberás completar el archivo ejercicio.spec.ts modificando el mensaje que envía el usuario y aplicando un test de los realizados en el ejericios anterior (tomar como ejemplo el archivo example-promptfoo.spec.ts)
