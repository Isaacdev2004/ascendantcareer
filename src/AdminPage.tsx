import { FormEvent, useEffect, useState } from 'react';
import { listOrdersRemote, ORDER_STATUSES, updateOrderStatus, type LocalOrder, type OrderStatus } from './orders';

const ADMIN_KEY = 'ascendant-admin-ok';

export default function AdminPage() {
  const expected = import.meta.env.VITE_ADMIN_PASSCODE ?? '';
  const [unlocked, setUnlocked] = useState(() => sessionStorage.getItem(ADMIN_KEY) === '1');
  const [error, setError] = useState('');
  const [orders, setOrders] = useState<LocalOrder[]>([]);

  useEffect(() => {
    if (!unlocked) return;
    void listOrdersRemote().then(setOrders);
  }, [unlocked]);

  function unlock(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = String(new FormData(event.currentTarget).get('passcode') ?? '');
    if (!expected) {
      setError('Set VITE_ADMIN_PASSCODE before using the admin view.');
      return;
    }
    if (value !== expected) {
      setError('That passcode is not correct.');
      return;
    }
    sessionStorage.setItem(ADMIN_KEY, '1');
    setUnlocked(true);
    setError('');
  }

  async function changeStatus(reference: string, status: OrderStatus) {
    await updateOrderStatus(reference, status);
    setOrders(await listOrdersRemote());
  }

  if (!unlocked) {
    return (
      <form className="form-card enquiry-form" onSubmit={unlock}>
        <h2 style={{ color: '#222' }}>Admin order view</h2>
        <p>This view is for Ascendant staff. It does not mark a Flutterwave payment as verified by itself.</p>
        <label>Admin passcode
          <input name="passcode" type="password" required />
        </label>
        {error && <p className="form-error">{error}</p>}
        <button className="btn" type="submit">Open orders</button>
      </form>
    );
  }

  return (
    <div className="admin-orders">
      <p>Update a status only after you have checked the payment or the client review. Clicking Pay on Flutterwave is not confirmation.</p>
      {orders.length === 0 && <p>No orders are stored yet.</p>}
      {orders.map(order => (
        <article className="info-card" key={order.reference}>
          <h3>{order.reference}</h3>
          <p>{order.title} · {order.priceLabel}</p>
          <p>{order.customerName || 'Name not supplied'} · {order.customerEmail || 'Email not supplied'}</p>
          <label>Status
            <select value={order.status} onChange={event => void changeStatus(order.reference, event.target.value as OrderStatus)}>
              {ORDER_STATUSES.map(status => <option key={status} value={status}>{status}</option>)}
            </select>
          </label>
        </article>
      ))}
    </div>
  );
}
