import { OrderStatus } from '../../types';
import { generateOrderNumber, getNextOrderStatus } from '../orders';

describe('order lifecycle', () => {
  it('generates order numbers in QB-XXXX format', () => {
    for (let i = 0; i < 25; i++) {
      expect(generateOrderNumber()).toMatch(/^QB-\d{4}$/);
    }
  });

  it('moves Placed → Preparing → Ready for Pickup → Completed', () => {
    const path: OrderStatus[] = ['Placed'];
    while (path[path.length - 1] !== 'Completed' && path.length < 10) {
      path.push(getNextOrderStatus(path[path.length - 1]));
    }
    expect(path).toEqual(['Placed', 'Preparing', 'Ready for Pickup', 'Completed']);
  });

  it('treats Completed as a final state', () => {
    expect(getNextOrderStatus('Completed')).toBe('Completed');
  });
});
