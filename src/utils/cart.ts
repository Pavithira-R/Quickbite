import { CartCustomization, CartItem, MenuItem } from '../types';
import { FLAT_PROMO_DISCOUNT, isFlatPromo, isPercentPromo } from './promo';

// All amounts are in LKR
export const TAX_RATE = 0.05;
export const PACKAGING_FEE = 20.0;

const round2 = (value: number) => parseFloat(value.toFixed(2));

// Unique key so identical item + customization combos merge into one cart line
export const buildCartKey = (item: MenuItem, customization?: CartCustomization) =>
  `${item.id}-${customization?.size || 'std'}-${customization?.spiceLevel || 'std'}-${(
    customization?.addOns || []
  )
    .map((a) => a.id)
    .sort()
    .join('_')}-${customization?.notes?.trim() || ''}`;

// Preselected options, shared by quick add and the item screen so both build the same cart line
export const getDefaultCustomization = (item: MenuItem): CartCustomization => ({
  size: item.availableCustomizations?.sizes?.[0]?.name,
  spiceLevel: item.availableCustomizations?.spiceLevels?.[0],
});

// Size multiplier applies to the base price only; add-ons keep their flat price
export const getSizeMultiplier = (item: MenuItem, sizeName?: string) =>
  item.availableCustomizations?.sizes?.find((s) => s.name === sizeName)?.priceMultiplier ?? 1;

export const calculateUnitPrice = (item: MenuItem, customization?: CartCustomization) => {
  const basePrice = round2(item.price * getSizeMultiplier(item, customization?.size));
  const addOnsTotal = (customization?.addOns || []).reduce((acc, curr) => acc + curr.price, 0);
  return basePrice + addOnsTotal;
};

export const addItemToCart = (
  cart: CartItem[],
  item: MenuItem,
  quantity: number,
  customization?: CartCustomization,
): CartItem[] => {
  const customKey = buildCartKey(item, customization);
  const unitPrice = calculateUnitPrice(item, customization);
  const existingIndex = cart.findIndex((c) => c.id === customKey);

  if (existingIndex > -1) {
    const updated = [...cart];
    const newQty = updated[existingIndex].quantity + quantity;
    updated[existingIndex] = {
      ...updated[existingIndex],
      quantity: newQty,
      itemTotal: round2(unitPrice * newQty),
    };
    return updated;
  }

  return [
    ...cart,
    {
      id: customKey,
      menuItem: item,
      quantity,
      customization,
      itemTotal: round2(unitPrice * quantity),
    },
  ];
};

export const updateItemQuantity = (
  cart: CartItem[],
  cartItemId: string,
  newQuantity: number,
): CartItem[] => {
  if (newQuantity <= 0) {
    return cart.filter((item) => item.id !== cartItemId);
  }
  return cart.map((item) =>
    item.id === cartItemId
      ? {
          ...item,
          quantity: newQuantity,
          itemTotal: round2(calculateUnitPrice(item.menuItem, item.customization) * newQuantity),
        }
      : item,
  );
};

export interface CartTotals {
  subtotal: number;
  tax: number;
  packagingFee: number;
  discount: number;
  total: number;
}

export const calculateCartTotals = (cart: CartItem[], promoCode: string): CartTotals => {
  const subtotal = round2(cart.reduce((acc, item) => acc + item.itemTotal, 0));
  if (subtotal === 0) {
    return { subtotal: 0, tax: 0, packagingFee: 0, discount: 0, total: 0 };
  }

  const tax = round2(subtotal * TAX_RATE);
  const packagingFee = PACKAGING_FEE;

  let discount = 0;
  if (isPercentPromo(promoCode)) {
    discount = round2(subtotal * 0.15);
  } else if (isFlatPromo(promoCode)) {
    discount = Math.min(FLAT_PROMO_DISCOUNT, subtotal);
  }

  const total = round2(Math.max(0, subtotal + tax + packagingFee - discount));
  return { subtotal, tax, packagingFee, discount, total };
};
