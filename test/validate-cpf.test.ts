import { describe, it, expect } from 'vitest';
import { validateCpf } from '../src/validate-cpf';

describe('Validate CPF', () => {
  it('should return true when the CPF is valid', () => {
    // Given
    const cpf = '43635233013';

    // When
    const result = validateCpf(cpf)

    // Then
    expect(result).toBeTruthy();
  })

  it('Deve retornar true quando o CPF terminar com 0', () => {
    const cpf = '08093061070';

    const result = validateCpf(cpf)

    expect(result).toBeTruthy();
  })

  it('Deve retornar true quando o CPF terminar com 00', () => {
    const cpf = '30058449000';

    const result = validateCpf(cpf)

    expect(result).toBeTruthy();
  })

  it('Deve retornar false quando o CPF for undefined', () => {
    const cpf = undefined;

    const result = validateCpf(cpf as unknown as string)

    expect(result).toBeFalsy();
  })

  it('Deve retornar false quando o CPF for null', () => {
    const cpf = null;

    const result = validateCpf(cpf as unknown as string)

    expect(result).toBeFalsy();
  })

  it('Deve retornar false quando o CPF for vazio', () => {
    const cpf = '';

    const result = validateCpf(cpf)

    expect(result).toBeFalsy();
  })

  it('Deve retornar false quando o CPF for um numero com letras', () => {
    const cpf = '1234567890a';

    const result = validateCpf(cpf)

    expect(result).toBeFalsy();
  })

  it('Deve retornar false quando o CPF for um numero com caracteres especiais', () => {
    const cpf = '1234567890!';

    const result = validateCpf(cpf)

    expect(result).toBeFalsy();
  })

  it('Deve retornar false quando o CPF for um numero com mais de 11 digitos', () => {
    const cpf = '123456789012';

    const result = validateCpf(cpf)

    expect(result).toBeFalsy();
  })

  it('Deve retornar false quando o CPF for um numero com menos de 11 digitos', () => {
    const cpf = '127890';

    const result = validateCpf(cpf)

    expect(result).toBeFalsy();
  })

  const cpfsComDigitosIguais = [
    '11111111111',
    '22222222222',
    '33333333333',
    '44444444444',
    '55555555555',
    '66666666666',
    '77777777777',
    '88888888888',
    '99999999999',
    '00000000000',
  ]

  it.each(cpfsComDigitosIguais)('Deve retornar false quando o cpf tiver todos os digitos iguais', (cpf) => {
    const result = validateCpf(cpf)

    expect(result).toBeFalsy();
  })
})