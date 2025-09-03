# Proyecto de pruebas automatizadas a nivel de UI

## Stack tecnológico

- [Playwright](https://playwright.dev/) como framework de automatización.
- [TypeScript](https://www.typescriptlang.org/) como lenguaje.
- [Promptfoo](https://www.promptfoo.dev/) como librería de validación.

## Estructura del proyecto

El proyecto está organizado en los siguientes directorios y archivos:

- **tests**: Contiene las pruebas.
- **global.ts**: Contiene la definición de los tipos para validaciones personalizadas.
- **package.json**: Contiene las dependencias del proyecto.
- **playwright.config.ts**: Contiene las configuraciones del framework de pruebas.
- **.env**: Contiene información sensible necesaria para la ejecución del proyecto.

## Instalación

Para instalar las dependencias del proyecto, se debe ejecutar el siguiente comando:

```bash
cd .\03-ui_testing\banking-interface\ui-test\
npm install
```
## Configuración
Renombrar el archivo sample.env que se encuentra en la raíz del proyecto _ui_test_ a .env. Remover el caracter # de las líneas para descomentarlas, completar los valores faltantes, de manera que quede como el siguiente ejemplo:

```
##Datos banco
BANK_URL="https://localhost:3000"

## Promptfoo credentials for custom assertions
AZURE_API_KEY=
AZURE_API_HOST=https://<resourceName>.openai.azure.com
```

## Ejecución de las pruebas
Para ejecutar las pruebas, utilizar el siguiente comando dentro del directorio /e2e/:

```bash
cd .\03-ui_testing\banking-interface\ui-test\
npm run test
```

Si se desea ejecutar las pruebas utilizando la interfaz gráfica de playwright ejectuar el comando:
```bash
npm run test --ui
```

## Reporte
Playwright cuenta con [diferentes tipos de reportes incorporados](https://playwright.dev/docs/test-reporters). En este caso se configuró el uso del reporte en formato html, de manera que sea más amigable la revisión de los resultados de las pruebas. La configuración del reporte se puede encontrar en __.\03-ui_testing\banking-interface\ui-test\playwright.config.ts__, en la sección:
```bash
export default defineConfig({ reporter: 'html', })
```
Para ver el reporte se debe ejecutar el siguiente comando en el directorio .\03-ui_testing\banking-interface\ui-test\ una vez ejecutadas las pruebas:
```bash
npm run report
```

## Configurar verificaciones personalizadas

Para configurar las verificaciones personalizadas se puede utilizar la funcionalidad __expect.extend__ de playwright y la librería __[promptfoo.](https://www.promptfoo.dev/docs/installation/)__ 

Las mismas se pueden alojar en el directorio ./fixtures/custom-assertions.ts dentro de este proyecto (ui-test). A continuación se muestra un ejemplo de cómo utilizar la assertion _matchesLlmRubric_ de promptfoo para verificar si el texto que se desea validar cumple con la sentencia indicada.

```bash
  async toPassLLMRubric(received: string, expected: string) {
    const gradingResult = await matchesLlmRubric(
      expected,
      received,
      gradingConfig
    );

    if (gradingResult.pass) {
      return {
        message: () =>
          `expected ${received} not to pass LLM Rubric with ${expected}`,
        pass: true,
      };
    } else {
      return {
        message: () =>
          `expected ${received} to pass LLM Rubric with ${expected}, but it did not. Reason: ${gradingResult.reason}`,
        pass: false,
      };
    }
  },
```

Es posible agregar otras verificaciones personalizadas utilizando _expect.extended_ de playwright. Se debe tener en cuenta que, una vez desarrollada la validación, se debe declarar dentro de los tipos globales en _global.d.ts_ para que se reconozcan como validaciones.
```bash
declare global {
  namespace PlaywrightTest {
    interface Matchers<R> {
      toPassLLMRubric(expected: string): R;
      toBeNumber(): R;
    }
  }
}
```
