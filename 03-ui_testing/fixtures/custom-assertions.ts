import { expect as baseExpect } from "@playwright/test";
import { assertions } from "promptfoo";
const { matchesLlmRubric } = assertions;

//Configuración del modelo para las validaciones de promptfoo
const gradingConfig = {
  provider: "azure:chat:gpt-4.1",
};

export const expect = baseExpect.extend({
  /**
   * Verificar si la respuesta recibida sigue la estructura esperada utilizando la afirmación matchesLlmRubric de promptfoo
   * @param received El texto a validar, se obtiene mediante el expect
   * @param expected Texto de la estructura esperada
   * @returns resultado de la validación matchesLlmRubr
   */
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

  /**
   * Verificar si los datos recibidos son un numéricos
   * @param received datos recibidos, obtenidos del expect
   * @returns tverdadero o falso según el tipo de dato
   */
  toBeNumber(received: number) {
    const check = typeof received == "number";

    if (check) {
      return {
        message: () => "passed",
        pass: true,
      };
    } else {
      return {
        message: () =>
          `toBeNumber() assertion failed.\nYou expected '${received}' to be a number but it's a ${typeof received}\n`,
        pass: false,
      };
    }
  },
});
