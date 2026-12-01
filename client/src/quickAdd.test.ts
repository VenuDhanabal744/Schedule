import { describe, expect, it } from 'vitest';
import { matchCodes } from './quickAdd';

const codes = ['AS.110.108', 'EN.500.112', 'CIS 1068', 'MATH 1041', 'COMP 110', 'COMP 110H'];

describe('matchCodes', () => {
  it('finds codes in messy pasted text, any case and spacing, once each', () => {
    const r = matchCodes('AS.110.108 Calculus I\ncis1068, Math 1041; COMP 110H\nAS.110.108', codes);
    expect(r.found).toEqual(['AS.110.108', 'CIS 1068', 'MATH 1041', 'COMP 110H']);
    expect(r.unknown).toEqual([]);
  });

  it('matches JHU codes pasted without the school prefix', () => {
    expect(matchCodes('500.112', codes).found).toEqual(['EN.500.112']);
  });

  it('reports code-like text that is not in the catalog', () => {
    expect(matchCodes('COMP 999, MATH 1041', codes)).toEqual({ found: ['MATH 1041'], unknown: ['COMP 999'] });
  });
});
