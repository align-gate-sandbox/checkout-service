import { add, Money } from './money';
export function total(lines: Money[]): Money {
  return lines.reduce(add, { minor: 0, currency: lines[0]?.currency ?? 'GBP' });
}
