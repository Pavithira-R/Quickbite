import { validatePromoCode } from '../promo';

describe('promo code validation', () => {
  it('accepts promo codes regardless of case and spacing', () => {
    expect(validatePromoCode('  student15 ')).toMatchObject({ success: true, code: 'STUDENT15' });
  });

  it('rejects unknown and empty promo codes', () => {
    expect(validatePromoCode('FREEFOOD99').success).toBe(false);
    expect(validatePromoCode('').success).toBe(false);
  });
});
