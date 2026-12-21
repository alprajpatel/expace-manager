import React, { useState } from 'react';
import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { PlusCircle, Trash2 } from 'lucide-react';
import { useGlobal } from '../context/GlobalContext';
import GlassModal from '../components/GlassModal';

const Investment = () => {
    const { investments, addInvestment, removeInvestment } = useGlobal();
    const [showModal, setShowModal] = useState(false);
    const [newInv, setNewInv] = useState({ name: '', type: 'Stock', amount: '', gain: 0 });

    const totalValue = investments.reduce((acc, curr) => acc + Number(curr.amount), 0);
    const totalGain = investments.reduce((acc, curr) => acc + Number(curr.gain), 0);

    const handleAddInvestment = (e) => {
        e.preventDefault();
        if (newInv.name && newInv.amount) {
            addInvestment({ ...newInv, amount: Number(newInv.amount), gain: Number(newInv.gain) });
            setNewInv({ name: '', type: 'Stock', amount: '', gain: 0 });
            setShowModal(false);
        }
    };

    return (
        <div className="investment-page">
            <div className="page-header">
                <h1>Investments</h1>
                <button className="glass-button" onClick={() => setShowModal(true)} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <PlusCircle size={18} /> Add Investment
                </button>
            </div>

            <div className="grid-cols-2" style={{ marginBottom: '2rem' }}>
                <div className="glass-card">
                    <h3>Portfolio Value</h3>
                    <h2 style={{ fontSize: '3rem', color: '#82ca9d' }}>${totalValue.toLocaleString()}</h2>
                    <p style={{ color: totalGain >= 0 ? '#82ca9d' : '#ff4d4f' }}>
                        {totalGain >= 0 ? '+' : ''}{totalGain} ({totalValue > 0 ? ((totalGain / totalValue) * 100).toFixed(2) : 0}%)
                    </p>
                </div>

                <div className="glass-panel" style={{ height: '200px', padding: '1rem' }}>
                    {investments.length > 0 ? (
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={investments}>
                                <XAxis dataKey="name" stroke="rgba(255,255,255,0.5)" />
                                <Tooltip
                                    cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                                    contentStyle={{ background: 'rgba(0,0,0,0.8)', border: 'none', borderRadius: '8px' }}
                                />
                                <Bar dataKey="amount" fill="#8884d8" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    ) : (
                        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%', opacity: 0.5 }}>
                            No investments yet
                        </div>
                    )}
                </div>
            </div>

            <div className="glass-panel" style={{ padding: '1.5rem' }}>
                <h3>Holdings</h3>
                <table style={{ width: '100%', marginTop: '1rem' }}>
                    <thead>
                        <tr>
                            <th>Asset</th>
                            <th>Type</th>
                            <th>Value</th>
                            <th>Gain/Loss</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {investments.map((inv) => (
                            <tr key={inv.id}>
                                <td style={{ fontWeight: 500 }}>{inv.name}</td>
                                <td style={{ opacity: 0.7 }}>{inv.type}</td>
                                <td>${Number(inv.amount).toLocaleString()}</td>
                                <td style={{ color: inv.gain >= 0 ? '#82ca9d' : '#ff4d4f' }}>
                                    {inv.gain > 0 ? '+' : ''}{inv.gain}
                                </td>
                                <td>
                                    <button onClick={() => removeInvestment(inv.id)} className="glass-button" style={{ padding: '0.25rem', color: '#ff4d4f', border: 'none', background: 'transparent' }}>
                                        <Trash2 size={16} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Add Investment Modal */}
            <GlassModal isOpen={showModal} onClose={() => setShowModal(false)} title="New Investment">
                <form onSubmit={handleAddInvestment}>
                    <div style={{ marginBottom: '1rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem' }}>Asset Name</label>
                        <input
                            type="text"
                            className="glass-input"
                            value={newInv.name}
                            onChange={(e) => setNewInv({ ...newInv, name: e.target.value })}
                            required
                        />
                    </div>
                    <div style={{ marginBottom: '1rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem' }}>Type</label>
                        <select
                            className="glass-input"
                            value={newInv.type}
                            onChange={(e) => setNewInv({ ...newInv, type: e.target.value })}
                        >
                            <option value="Stock" style={{ color: 'black' }}>Stock</option>
                            <option value="Crypto" style={{ color: 'black' }}>Crypto</option>
                            <option value="Commodity" style={{ color: 'black' }}>Commodity</option>
                            <option value="Real Estate" style={{ color: 'black' }}>Real Estate</option>
                            <option value="Bond" style={{ color: 'black' }}>Bond</option>
                        </select>
                    </div>
                    <div style={{ marginBottom: '1rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem' }}>Amount ($)</label>
                        <input
                            type="number"
                            className="glass-input"
                            value={newInv.amount}
                            onChange={(e) => setNewInv({ ...newInv, amount: e.target.value })}
                            required
                        />
                    </div>
                    <div style={{ marginBottom: '1.5rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem' }}>Current Gain/Loss ($)</label>
                        <input
                            type="number"
                            className="glass-input"
                            value={newInv.gain}
                            onChange={(e) => setNewInv({ ...newInv, gain: e.target.value })}
                        />
                    </div>
                    <button type="submit" className="glass-button" style={{ width: '100%', background: 'rgba(130, 202, 157, 0.2)' }}>Add to Portfolio</button>
                </form>
            </GlassModal>
        </div>
    );
};

export default Investment;
