import { supabase } from './lib/supabase';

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
  customerName?: string;
  customerEmail?: string;
  notes?: string;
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

function makeReference() {
  const stamp = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const suffix = Math.random().toString(36).slice(2, 6).toUpperCase();
  return 'ASC-' + stamp + '-' + suffix;
}

export function createPendingOrder(input: Omit<LocalOrder, 'reference' | 'status' | 'createdAt'>): LocalOrder {
  const order: LocalOrder = {
    ...input,
    reference: makeReference(),
    status: 'Pending payment',
    createdAt: new Date().toISOString(),
  };
  writeOrders([order, ...readOrders()].slice(0, 80));
  void persistPendingOrder(order);
  return order;
}

async function persistPendingOrder(order: LocalOrder) {
  if (!supabase) return;
  await supabase.from('orders').insert({
    reference: order.reference,
    slug: order.slug,
    title: order.title,
    price_label: order.priceLabel,
    amount: order.amount,
    customer_name: order.customerName ?? null,
    customer_email: order.customerEmail ?? null,
    status: 'Pending payment',
  });
}

export function findOrder(reference: string) {
  const needle = reference.trim().toUpperCase();
  return readOrders().find(order => order.reference === needle);
}

export async function findOrderRemote(reference: string): Promise<LocalOrder | null> {
  const local = findOrder(reference);
  if (local) return local;
  if (!supabase) return null;
  const { data } = await supabase.rpc('get_order_by_reference', {
    p_reference: reference.trim().toUpperCase(),
  });
  const row = Array.isArray(data) ? data[0] : data;
  if (!row) return null;
  const dataRow = row as {
    reference: string;
    slug: string;
    title: string;
    price_label: string;
    amount: number | null;
    status: string;
    created_at: string;
    customer_name: string | null;
    customer_email: string | null;
    notes: string | null;
  };
  return {
    reference: dataRow.reference,
    slug: dataRow.slug,
    title: dataRow.title,
    priceLabel: dataRow.price_label,
    amount: dataRow.amount == null ? null : Number(dataRow.amount),
    status: dataRow.status as OrderStatus,
    createdAt: dataRow.created_at,
    customerName: dataRow.customer_name ?? undefined,
    customerEmail: dataRow.customer_email ?? undefined,
    notes: dataRow.notes ?? undefined,
  };
}

export function listOrders() {
  return readOrders();
}

export async function listOrdersRemote(): Promise<LocalOrder[]> {
  const local = readOrders();
  if (!supabase) return local;
  const { data, error } = await supabase
    .from('orders')
    .select('reference, slug, title, price_label, amount, status, created_at, customer_name, customer_email, notes')
    .order('created_at', { ascending: false });
  if (error || !data || data.length === 0) return local;
  const remote = data.map(row => ({
    reference: row.reference as string,
    slug: row.slug as string,
    title: row.title as string,
    priceLabel: row.price_label as string,
    amount: row.amount == null ? null : Number(row.amount),
    status: row.status as OrderStatus,
    createdAt: row.created_at as string,
    customerName: (row.customer_name as string | null) ?? undefined,
    customerEmail: (row.customer_email as string | null) ?? undefined,
    notes: (row.notes as string | null) ?? undefined,
  }));
  const seen = new Set(remote.map(item => item.reference));
  return [...remote, ...local.filter(item => !seen.has(item.reference))];
}

export function updateLocalOrderStatus(reference: string, status: OrderStatus, notes?: string) {
  const orders = readOrders().map(order =>
    order.reference === reference ? { ...order, status, notes: notes ?? order.notes } : order
  );
  writeOrders(orders);
  return orders.find(order => order.reference === reference) ?? null;
}

export async function updateOrderStatus(reference: string, status: OrderStatus, notes?: string) {
  updateLocalOrderStatus(reference, status, notes);
  if (!supabase) return;
  await supabase
    .from('orders')
    .update({ status, notes: notes ?? null, updated_at: new Date().toISOString() })
    .eq('reference', reference);
}
