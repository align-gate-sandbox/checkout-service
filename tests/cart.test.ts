import { total } from '../src/cart';
import { expect, it } from 'vitest';
it('sums lines', () => expect(total([{ minor: 100, currency: 'GBP' }, { minor: 250, currency: 'GBP' }]).minor).toBe(350));
