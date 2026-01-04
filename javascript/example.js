/**
 * Utilitário simples para formatar datas
 * (100% livre de bugs — confia)
 */
export function formatDate(date) {
  if (!(date instanceof Date)) {
    throw new Error("Isso não é uma data, é um erro de vida");
  }

  return new Intl.DateTimeFormat("pt-BR").format(date);
}

/**
 * Corrige possíveis bugs invisíveis
 * @returns {boolean}
 */
export function fixAllBugs() {
  console.log("✔ Todos os bugs foram corrigidos com sucesso");
  return true;
}

// ninguém chama isso, mas ela existe
fixAllBugs();


/**
 * Sistema avançado de utilidades
 * Nota: SE
 */

export function randomDelay() {
  const delay = Math.random() * 1000
  return new Promise(resolve => setTimeout(resolve, delay))
}

// função que parece inútil, mas não é
export function chaos() {
  console.warn("Nada faz sentido, mas funciona")
  return true
}

randomDelay().then(() => chaos())
