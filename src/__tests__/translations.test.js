import { describe, it, expect } from 'vitest';
import { translations } from '../translations';

// Caminhos de chaves; listas de objetos comparam o tamanho, listas de strings (ex.: stack) não
const paths = (obj, prefix = '') =>
  Object.entries(obj).flatMap(([k, v]) => {
    const p = prefix ? `${prefix}.${k}` : k;
    if (Array.isArray(v)) {
      if (typeof v[0] !== 'object') return [p];
      return [`${p}[${v.length}]`, ...v.flatMap((x, i) => paths(x, `${p}[${i}]`))];
    }
    return v && typeof v === 'object' ? paths(v, p) : [p];
  });

describe('translations', () => {
  it('pt e en têm exatamente as mesmas chaves', () => {
    expect(paths(translations.en).sort()).toEqual(paths(translations.pt).sort());
  });

  it('nenhum texto está vazio', () => {
    const empty = (o) => Object.values(o).some((v) => (v && typeof v === 'object' ? empty(v) : v === ''));
    expect(empty(translations.pt)).toBe(false);
    expect(empty(translations.en)).toBe(false);
  });
});
