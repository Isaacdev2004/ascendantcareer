export const ORDER_STATUSES = [
  'Pending payment',
  'Payment received',
  'In progress',
  'Awaiting client review',
  'Completed',
] as const;

export type OrderStatus = typeof ORDER_STATUSES[number];

export type LocalOrder = {
  reference: string;
  slug: string;
  title: string;
  priceLabel: string;
  amount: number | null;
  status: OrderStatus;
  createdAt: string;
};

const STORAGE_KEY = 'ascendant-orders';

function readOrders(): LocalOrder[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as LocalOrder[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeOrders(orders: LocalOrder[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
}

export function createPendingOrder(input: Omit<LocalOrder, 'reference' | 'status' | 'createdAt'>): LocalOrder {
  const stamp = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const suffix = Math.random().toString(36).slice(2, 6).toUpperCase();
  const order: LocalOrder = {
    ...input,
    reference: 'ASC-' + stamp + '-' + suffix,
    status: 'Pending payment',
    createdAt: new Date().toISOString(),
  };
  writeOrders([order, ...readOrders()].slice(0, 40));
  return order;
}

export function findOrder(reference: string) {
  const needle = reference.trim().toUpperCase();
  return readOrders().find(order => order.reference === needle);
}

export function listOrders() {
  return readOrders();
}
