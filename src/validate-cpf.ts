export function validateCpf(str: string) {
  if (!str) {
    return false;
  }
  const cpf = getOnlyDigits(str);
  if (!isValidLength(cpf) || isSameDigits(cpf)) {
    return false;
  }
  const lastDigits = extractLastDigits(cpf);
  const firstDigit = extractDigits(cpf, 10);
  const secondDigit = extractDigits(cpf, 11);
  return `${firstDigit}${secondDigit}` === lastDigits;
}

function extractDigits(cpf: string, factor: number) {
  let sum = 0;
  for (const digit of cpf) {
    if (factor > 1) {
      sum += Number(digit) * factor;
      factor--;
    }
  }
  const remainder = sum % 11;
  return remainder < 2 ? 0 : 11 - remainder;
}

function isSameDigits(cpf: string) {
  return new Set(cpf.split('')).size === 1;
}

function isValidLength(cpf: string) {
  return cpf.length === 11;
}

function getOnlyDigits(cpf: string) {
  return cpf.replace(/\D/g, '');
}

function extractLastDigits(cpf: string) {
  return cpf.slice(-2);
}