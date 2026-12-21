import React, { useState } from 'react';
import { Calendar, CreditCard, PlusCircle, CheckCircle } from 'lucide-react';
import { format } from 'date-fns';
import { useGlobal } from '../context/GlobalContext';
import GlassModal from '../components/GlassModal';

const Payments = () => {
    const { payments, addPayment, payBill } = useGlobal();
    const [showModal, setShowModal] = useState(false);
    const [newPay, setNewPay] = useState({ to: '', amount: '', date: new Date().toISOString().split('T')[0], category: 'Utilities' });

    const upcomingPayments = payments.filter(p => p.status === 'Upcoming').sort((a, b) => new Date(a.date) - new Date(b.date));
    const historyPayments = payments.sort((a, b) => new Date(b.date) - new Date(a.date));

    const handleSchedule = (e) => {
        e.preventDefault();
        if (newPay.to && newPay.amount) {
            addPayment({ ...newPay, amount: Number(newPay.amount) });
            setNewPay({ to: '', amount: '', date: new Date().toISOString().split('T')[0], category: 'Utilities' });
            setShowModal(false);
        }
    };

    return (
        <div className="payments-page">
            <div className="page-header">
                <h1>Payments</h1>
                <button className="glass-button" onClick={() => setShowModal(true)} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <PlusCircle size={18} /> Schedule Payment
                </button>
            </div>

            {/* Upcoming Payments Banner */}
            <div className="glass-panel" style={{ padding: '2rem', marginBottom: '2rem', background: 'rgba(31, 38, 135, 0.2)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                    <Calendar size={24} color="#ffd700" />
                    <h3>Upcoming Due Dates</h3>
                </div>

                {upcomingPayments.length > 0 ? (
                    <div className="grid-cols-3" style={{ gap: '1rem' }}>
                        {upcomingPayments.map((payment) => (
                            <div key={payment.id} className="glass-card" style={{ padding: '1.25rem' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                    <span style={{ fontWeight: 'bold' }}>{payment.to}</span>
                                    <span style={{ color: '#ff4d4f' }}>${payment.amount}</span>
                                </div>
                                <div style={{ fontSize: '0.875rem', opacity: 0.7, display: 'flex', justifyContent: 'space-between' }}>
                                    <span>{format(new Date(payment.date), 'MMM dd, yyyy')}</span>
                                    <span>{payment.category}</span>
                                </div>
                                <button
                                    onClick={() => payBill(payment.id)}
                                    className="glass-button"
                                    style={{ width: '100%', marginTop: '1rem', padding: '0.5rem', fontSize: '0.8rem', background: 'rgba(130, 202, 157, 0.2)' }}
                                >
                                    Pay Now
                                </button>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div style={{ opacity: 0.7, fontStyle: 'italic' }}>No upcoming payments scheduled.</div>
                )}
            </div>

            {/* Payment History */}
            <div className="glass-panel" style={{ padding: '2rem' }}>
                <h3>All Transactions</h3>
                <table style={{ width: '100%', marginTop: '1rem' }}>
                    <thead>
                        <tr>
                            <th>Payee</th>
                            <th>Category</th>
                            <th>Amount</th>
                            <th>Date</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {historyPayments.map((payment) => (
                            <tr key={payment.id}>
                                <td style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                    <div style={{ background: 'rgba(255,255,255,0.1)', padding: '0.5rem', borderRadius: '50%' }}>
                                        <CreditCard size={16} />
                                    </div>
                                    {payment.to}
                                </td>
                                <td style={{ opacity: 0.7 }}>{payment.category}</td>
                                <td style={{ fontWeight: 'bold' }}>${payment.amount}</td>
                                <td style={{ opacity: 0.7 }}>{format(new Date(payment.date), 'MMM dd, yyyy')}</td>
                                <td>
                                    <span style={{
                                        padding: '0.25rem 0.5rem',
                                        borderRadius: '4px',
                                        fontSize: '0.8rem',
                                        color: payment.status === 'Paid' ? '#82ca9d' : '#ffc658',
                                        background: payment.status === 'Paid' ? 'rgba(130,202,157,0.1)' : 'rgba(255,198,88,0.1)',
                                        display: 'inline-flex', alignItems: 'center', gap: '4px'
                                    }}>
                                        {payment.status === 'Paid' && <CheckCircle size={12} />}
                                        {payment.status}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Schedule Payment Modal */}
            <GlassModal isOpen={showModal} onClose={() => setShowModal(false)} title="Schedule Payment">
                <form onSubmit={handleSchedule}>
                    <div style={{ marginBottom: '1rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem' }}>Payee (To Whom)</label>
                        <input
                            type="text"
                            className="glass-input"
                            value={newPay.to}
                            onChange={(e) => setNewPay({ ...newPay, to: e.target.value })}
                            required
                        />
                    </div>
                    <div style={{ marginBottom: '1rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem' }}>Category</label>
                        <select
                            className="glass-input"
                            value={newPay.category}
                            onChange={(e) => setNewPay({ ...newPay, category: e.target.value })}
                        >
                            <option value="Utilities" style={{ color: 'black' }}>Utilities</option>
                            <option value="Subscription" style={{ color: 'black' }}>Subscription</option>
                            <option value="Rent" style={{ color: 'black' }}>Rent</option>
                            <option value="Insurance" style={{ color: 'black' }}>Insurance</option>
                            <option value="Other" style={{ color: 'black' }}>Other</option>
                        </select>
                    </div>
                    <div style={{ marginBottom: '1rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem' }}>Amount ($)</label>
                        <input
                            type="number"
                            className="glass-input"
                            value={newPay.amount}
                            onChange={(e) => setNewPay({ ...newPay, amount: e.target.value })}
                            required
                        />
                    </div>
                    <div style={{ marginBottom: '1.5rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem' }}>Due Date</label>
                        <input
                            type="date"
                            className="glass-input"
                            value={newPay.date}
                            onChange={(e) => setNewPay({ ...newPay, date: e.target.value })}
                        />
                    </div>
                    <button type="submit" className="glass-button" style={{ width: '100%', background: 'rgba(130, 202, 157, 0.2)' }}>Schedule</button>
                </form>
            </GlassModal>
        </div>
    );
};

export default Payments;
