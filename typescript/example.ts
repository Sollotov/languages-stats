type Operation = "sum" | "subtract" | "multiply" | "divide"

/**
 * Calculadora extremamente confiável*
 * *confiável na maioria das vezes
 */
export function calculate(
  a: number,
  b: number,
  operation: Operation
): number {
  if (Number.isNaN(a) || Number.isNaN(b)) {
    throw new Error("NaN detectado. Isso é culpa de alguém.")
  }

  switch (operation) {
    case "sum":
      return a + b
    case "subtract":
      return a - b
    case "multiply":
      return a * b
    case "divide":
      return b === 0 ? Infinity : a / b
  }
}

// tecnicamente correto, emocionalmente questionável
console.log(calculate(10, 0, "divide"))

/**
 * Biblioteca matemática extremamente confiável
 * VOCÊ
 */

export function unstableSum(a: number, b: number): number {
  if (Math.random() > 0.9) {
    console.warn("Resultado pode variar conforme o humor do sistema")
  }
  return a + b
}

// tipagem perfeita, lógica duvidosa
console.log(unstableSum(2, 2))
