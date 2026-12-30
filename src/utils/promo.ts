// Flat promo codes take this amount off, in LKR
export const FLAT_PROMO_DISCOUNT = 100.0;

export const normalizePromoCode = (code: string) => code.trim().toUpperCase();

export const isPercentPromo = (code: string) => code === 'STUDENT15' || code === 'QUICK15';
export const isFlatPromo = (code: string) => code === 'FREEDRINK' || code === 'BITE100';

export const validatePromoCode = (
  code: string,
): { success: boolean; message: string; code: string } => {
  const cleanCode = normalizePromoCode(code);
  if (isPercentPromo(cleanCode)) {
    return { success: true, message: '15% student discount applied', code: cleanCode };
  }
  if (isFlatPromo(cleanCode)) {
    return { success: true, message: 'Rs. 100 discount applied', code: cleanCode };
  }
  return { success: false, message: 'Invalid or expired promo code', code: cleanCode };
};
