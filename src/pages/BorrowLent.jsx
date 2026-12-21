import React, { useState } from 'react';
import { ArrowLeftCircle, ArrowRightCircle, PlusCircle } from 'lucide-react';
import { useGlobal } from '../context/GlobalContext';
import GlassModal from '../components/GlassModal';

const BorrowLent = () => {
    const { borrowed, lent, addBorrowLent, markAsPaid } = useGlobal();
    const [activeTab, setActiveTab] = useState('borrowed'); // 'borrowed' or 'lent'
    const [showModal, setShowModal] = useState(false);

    // New Record State
    const [newRecord, setNewRecord] = useState({ who: '', amount: '', date: new Date().toISOString().split('T')[0] });

    const totalBorrowed = borrowed.reduce((sum, item) => item.status === 'Pending' ? sum + Number(item.amount) : sum, 0);
    const totalLent = lent.reduce((sum, item) => item.status === 'Pending' ? sum + Number(item.amount) : sum, 0);

    const handleAddRecord = (e) => {
        e.preventDefault();
        if (newRecord.who && newRecord.amount) {
            addBorrowLent({ ...newRecord, type: activeTab, amount: Number(newRecord.amount) });
            setNewRecord({ who: '', amount: '', date: new Date().toISOString().split('T')[0] });
            setShowModal(false);
        }
    };

    const TabButton = ({ tab, label, active }) => (
        <button
            onClick={() => setActiveTab(tab)}
            className="glass-button"
            style={{
                background: active ? 'rgba(255, 255, 255, 0.2)' : 'transparent',
                borderBottom: active ? '2px solid white' : 'none',
                borderRadius: '8px 8px 0 0',
                padding: '1rem 2rem',
                marginRight: '0.5rem',
                opacity: active ? 1 : 0.7,
            }}
        >
            {label}
        </button>
    );

    return (
        <div className="borrow-lent-page">
            <div className="page-header">
                <h1>Borrow / Lent</h1>
                <button className="glass-button" onClick={() => setShowModal(true)}>
                    <PlusCircle size={18} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                    Add {activeTab === 'borrowed' ? 'Debt' : 'Loan'}
                </button>
            </div>

            <div className="grid-cols-2" style={{ gap: '2rem', marginBottom: '2rem' }}>
                <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <ArrowLeftCircle size={32} color="#ff4d4f" />
                    <div>
                        <h3>You Owe (Total)</h3>
                        <h2 style={{ color: '#ff4d4f' }}>${totalBorrowed}</h2>
                    </div>
                </div>
                <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <ArrowRightCircle size={32} color="#82ca9d" />
                    <div>
                        <h3>Owed to You (Total)</h3>
                        <h2 style={{ color: '#82ca9d' }}>${totalLent}</h2>
                    </div>
                </div>
            </div>

            <div className="tabs" style={{ marginBottom: '1rem', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                <TabButton tab="borrowed" label="Borrowed (I Owe)" active={activeTab === 'borrowed'} />
                <TabButton tab="lent" label="Lent (Owed to Me)" active={activeTab === 'lent'} />
            </div>

            <div className="glass-panel" style={{ padding: '1.5rem' }}>
                <table style={{ width: '100%' }}>
                    <thead>
                        <tr>
                            <th>{activeTab === 'borrowed' ? 'To Whom' : 'From Whom'}</th>
                            <th>Amount</th>
                            <th>Date</th>
                            <th>Status</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {(activeTab === 'borrowed' ? borrowed : lent).map((item) => (
                            <tr key={item.id}>
                                <td>{item.who}</td>
                                <td style={{ fontWeight: 'bold' }}>${item.amount}</td>
                                <td style={{ opacity: 0.7 }}>{item.date}</td>
                                <td>
                                    <span style={{
                                        padding: '0.25rem 0.5rem',
                                        borderRadius: '4px',
                                        background: item.status === 'Paid' ? 'rgba(130, 202, 157, 0.2)' : 'rgba(255, 77, 79, 0.2)',
                                        color: item.status === 'Paid' ? '#82ca9d' : '#ff4d4f',
                                        fontSize: '0.875rem'
                                    }}>
                                        {item.status}
                                    </span>
                                </td>
                                <td>
                                    {item.status !== 'Paid' && (
                                        <button
                                            onClick={() => markAsPaid(item.id, activeTab)}
                                            className="glass-button"
                                            style={{ fontSize: '0.8rem', padding: '0.25rem 0.5rem' }}
                                        >
                                            Mark Paid
                                        </button>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Add Modal */}
            <GlassModal isOpen={showModal} onClose={() => setShowModal(false)} title={`Add ${activeTab === 'borrowed' ? 'Debt' : 'Loan'}`}>
                <form onSubmit={handleAddRecord}>
                    <div style={{ marginBottom: '1rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem' }}>
                            {activeTab === 'borrowed' ? 'Lender Name (Who gave you money?)' : 'Borrower Name (Who took money?)'}
                        </label>
                        <input
                            type="text"
                            className="glass-input"
                            value={newRecord.who}
                            onChange={(e) => setNewRecord({ ...newRecord, who: e.target.value })}
                            required
                        />
                    </div>
                    <div style={{ marginBottom: '1rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem' }}>Amount ($)</label>
                        <input
                            type="number"
                            className="glass-input"
                            value={newRecord.amount}
                            onChange={(e) => setNewRecord({ ...newRecord, amount: e.target.value })}
                            required
                        />
                    </div>
                    <div style={{ marginBottom: '1.5rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem' }}>Date</label>
                        <input
                            type="date"
                            className="glass-input"
                            value={newRecord.date}
                            onChange={(e) => setNewRecord({ ...newRecord, date: e.target.value })}
                        />
                    </div>
                    <button type="submit" className="glass-button" style={{ width: '100%', background: 'rgba(130, 202, 157, 0.2)' }}>Save Record</button>
                </form>
            </GlassModal>
        </div>
    );
};

export default BorrowLent;
