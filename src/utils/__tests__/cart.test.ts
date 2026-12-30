import { MENU_ITEMS } from '../../data/mockData';
import { CartItem } from '../../types';
import {
  addItemToCart,
  buildCartKey,
  calculateCartTotals,
  getDefaultCustomization,
  updateItemQuantity,
} from '../cart';

const burger = MENU_ITEMS.find((m) => m.id === 'm1')!; // Rs. 450
const cheese = burger.availableCustomizations!.addOns!.find((a) => a.id === 'addon-cheese')!; // Rs. 80
const macchiato = MENU_ITEMS.find((m) => m.id === 'b1')!; // Rs. 400, Large = x1.25

describe('cart pricing', () => {
  const cart = addItemToCart([], burger, 2, { spiceLevel: 'Medium', addOns: [cheese] });

  it('multiplies (base + add-ons) by quantity', () => {
    expect(cart[0].itemTotal).toBe(1060);
  });

  it('adds 5% tax and Rs. 20 packaging', () => {
    expect(calculateCartTotals(cart, '')).toEqual({
      subtotal: 1060,
      tax: 53,
      packagingFee: 20,
      discount: 0,
      total: 1133,
    });
  });

  it('applies a 15% discount for STUDENT15', () => {
    const totals = calculateCartTotals(cart, 'STUDENT15');
    expect(totals.discount).toBe(159);
    expect(totals.total).toBe(974);
  });

  it('applies a flat Rs. 100 discount for BITE100', () => {
    const totals = calculateCartTotals(cart, 'BITE100');
    expect(totals.discount).toBe(100);
    expect(totals.total).toBe(1033);
  });

  it('never discounts more than the subtotal', () => {
    const cheapCart = addItemToCart([], { ...burger, price: 60 }, 1);
    expect(calculateCartTotals(cheapCart, 'BITE100').discount).toBe(60);
  });

  it('returns all zeros for an empty cart', () => {
    expect(calculateCartTotals([], 'STUDENT15')).toEqual({
      subtotal: 0,
      tax: 0,
      packagingFee: 0,
      discount: 0,
      total: 0,
    });
  });

  it('applies the size multiplier to the base price', () => {
    expect(addItemToCart([], macchiato, 1, { size: 'Large (16oz)' })[0].itemTotal).toBe(500);
    expect(addItemToCart([], macchiato, 1, { size: 'Regular (12oz)' })[0].itemTotal).toBe(400);
  });
});

describe('cart updates', () => {
  it('merges identical items into one line', () => {
    let cart: CartItem[] = addItemToCart([], burger, 1, { spiceLevel: 'Medium' });
    cart = addItemToCart(cart, burger, 1, { spiceLevel: 'Medium' });
    expect(cart).toHaveLength(1);
    expect(cart[0].quantity).toBe(2);
    expect(cart[0].itemTotal).toBe(900);
  });

  it('keeps different customizations as separate lines', () => {
    let cart = addItemToCart([], burger, 1, { spiceLevel: 'Medium' });
    cart = addItemToCart(cart, burger, 1, { spiceLevel: 'Mild' });
    expect(cart).toHaveLength(2);
  });

  it('keeps the same item with different notes as separate lines', () => {
    let cart = addItemToCart([], burger, 1, { notes: 'No onions' });
    cart = addItemToCart(cart, burger, 1, { notes: 'Extra sauce' });
    expect(cart.map((line) => line.customization?.notes)).toEqual(['No onions', 'Extra sauce']);
  });

  it('merges items when the notes match', () => {
    let cart = addItemToCart([], burger, 1, { notes: 'No onions' });
    cart = addItemToCart(cart, burger, 1, { notes: ' No onions ' });
    expect(cart).toHaveLength(1);
    expect(cart[0].quantity).toBe(2);
  });

  it('uses the first size and spice level as defaults', () => {
    expect(getDefaultCustomization(burger)).toEqual({ size: undefined, spiceLevel: 'Mild' });
    expect(getDefaultCustomization(macchiato)).toEqual({
      size: 'Regular (12oz)',
      spiceLevel: undefined,
    });
  });

  it('merges a quick add with the same item added using default options', () => {
    let cart = addItemToCart([], burger, 1, getDefaultCustomization(burger));
    cart = addItemToCart(cart, burger, 1, { spiceLevel: 'Mild' });
    expect(cart).toHaveLength(1);
    expect(cart[0].quantity).toBe(2);
  });

  it('builds the same key regardless of add-on order', () => {
    const bacon = burger.availableCustomizations!.addOns!.find((a) => a.id === 'addon-bacon')!;
    expect(buildCartKey(burger, { addOns: [cheese, bacon] })).toBe(
      buildCartKey(burger, { addOns: [bacon, cheese] }),
    );
  });

  it('does not mutate the previous cart', () => {
    const first = addItemToCart([], burger, 1);
    const snapshot = JSON.stringify(first);
    addItemToCart(first, burger, 1);
    expect(JSON.stringify(first)).toBe(snapshot);
  });

  it('recalculates the line total when quantity changes', () => {
    const cart = addItemToCart([], burger, 1, { addOns: [cheese] });
    expect(updateItemQuantity(cart, cart[0].id, 3)[0].itemTotal).toBe(1590);
  });

  it('removes the line when quantity drops to 0', () => {
    const cart = addItemToCart([], burger, 1);
    expect(updateItemQuantity(cart, cart[0].id, 0)).toHaveLength(0);
  });
});
