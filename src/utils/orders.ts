import { OrderStatus } from '../types';

// Order lifecycle: Placed → Preparing → Ready for Pickup → Completed
export const getNextOrderStatus = (status: OrderStatus): OrderStatus => {
  switch (status) {
    case 'Placed':
      return 'Preparing';
    case 'Preparing':
      return 'Ready for Pickup';
    default:
      return 'Completed';
  }
};

export const generateOrderNumber = () => `QB-${Math.floor(1000 + Math.random() * 9000)}`;
