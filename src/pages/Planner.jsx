import React, { useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { useGlobal } from '../context/GlobalContext';
import GlassModal from '../components/GlassModal';
import { PlusCircle, Edit } from 'lucide-react';

const COLORS = ['#8884d8', '#8dd1e1', '#82ca9d', '#ffc658', '#ff8042', '#ff4d4f', '#a0d911'];

const Planner = () => {
    const { budget, updateBudget, transactions, addTransaction } = useGlobal();
    const [showBudgetModal, setShowBudgetModal] = useState(false);
    const [showTxModal, setShowTxModal] = useState(false);

    // New Budget State
    const [newBudget, setNewBudget] = useState(budget);

    // New Transaction State
    const [newTx, setNewTx] = useState({ name: '', amount: '', category: 'Food', date: new Date().toISOString().split('T')[0] });

    const totalExpense = transactions.reduce((acc, curr) => acc + Number(curr.amount), 0);
    const remaining = budget - totalExpense;

    // Group data for Pie Chart
    const chartData = transactions.reduce((acc, curr) => {
        const found = acc.find(item => item.name === curr.category);
        if (found) {
            found.value += Number(curr.amount);
        } else {
            acc.push({ name: curr.category, value: Number(curr.amount) });
        }
        return acc;
    }, []);

    const handleUpdateBudget = (e) => {
        e.preventDefault();
        updateBudget(Number(newBudget));
        setShowBudgetModal(false);
    };

    const handleAddTx = (e) => {
        e.preventDefault();
        if (newTx.name && newTx.amount) {
            addTransaction({ ...newTx, amount: Number(newTx.amount) });
            setNewTx({ name: '', amount: '', category: 'Food', date: new Date().toISOString().split('T')[0] });
            setShowTxModal(false);
        }
    };

    return (
        <div className="planner-page">
            <div className="page-header">
                <h1>Monthly Planner</h1>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <button className="glass-button" onClick={() => setShowBudgetModal(true)}>
                        <Edit size={16} style={{ marginRight: '5px', verticalAlign: 'middle' }} /> Edit Budget
                    </button>
                    <button className="glass-button" onClick={() => setShowTxModal(true)}>
                        <PlusCircle size={16} style={{ marginRight: '5px', verticalAlign: 'middle' }} /> Add Expense
                    </button>
                </div>
            </div>

            <div className="grid-cols-3" style={{ marginBottom: '2rem' }}>
                <div className="glass-card">
                    <h3>Total Budget</h3>
                    <h2 style={{ fontSize: '2.5rem', color: '#8dd1e1' }}>${budget}</h2>
                </div>
                <div className="glass-card">
                    <h3>Total Expenses</h3>
                    <h2 style={{ fontSize: '2.5rem', color: '#ff8042' }}>${totalExpense}</h2>
                </div>
                <div className="glass-card">
                    <h3>Remaining</h3>
                    <h2 style={{ fontSize: '2.5rem', color: remaining >= 0 ? '#82ca9d' : '#ff4d4f' }}>${remaining}</h2>
                </div>
            </div>

            <div className="grid-cols-2">
                <div className="glass-panel" style={{ padding: '2rem', height: '400px' }}>
                    <h3>Expense Distribution</h3>
                    {chartData.length > 0 ? (
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={chartData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={100}
                                    fill="#8884d8"
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {chartData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip
                                    contentStyle={{ background: 'rgba(0,0,0,0.8)', border: 'none', borderRadius: '8px', color: 'white' }}
                                />
                            </PieChart>
                        </ResponsiveContainer>
                    ) : (
                        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%', opacity: 0.5 }}>
                            No expenses yet
                        </div>
                    )}
                </div>

                <div className="glass-panel" style={{ padding: '2rem' }}>
                    <h3>Recent Transactions</h3>
                    <div style={{ maxHeight: '320px', overflowY: 'auto' }}>
                        <table style={{ marginTop: '1rem' }}>
                            <thead>
                                <tr>
                                    <th>Name</th>
                                    <th>Category</th>
                                    <th>Amount</th>
                                    <th>Date</th>
                                </tr>
                            </thead>
                            <tbody>
                                {transactions.map((item) => (
                                    <tr key={item.id}>
                                        <td>{item.name}</td>
                                        <td style={{ opacity: 0.7 }}>{item.category}</td>
                                        <td style={{ fontWeight: 'bold' }}>${item.amount}</td>
                                        <td style={{ opacity: 0.7 }}>{item.date}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* Edit Budget Modal */}
            <GlassModal isOpen={showBudgetModal} onClose={() => setShowBudgetModal(false)} title="Update Budget">
                <form onSubmit={handleUpdateBudget}>
                    <div style={{ marginBottom: '1rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem' }}>Monthly Budget</label>
                        <input
                            type="number"
                            className="glass-input"
                            value={newBudget}
                            onChange={(e) => setNewBudget(e.target.value)}
                            autoFocus
                        />
                    </div>
                    <button type="submit" className="glass-button" style={{ width: '100%', background: 'rgba(130, 202, 157, 0.2)' }}>Save</button>
                </form>
            </GlassModal>

            {/* Add Transaction Modal */}
            <GlassModal isOpen={showTxModal} onClose={() => setShowTxModal(false)} title="Add Expense">
                <form onSubmit={handleAddTx}>
                    <div style={{ marginBottom: '1rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem' }}>Description</label>
                        <input
                            type="text"
                            className="glass-input"
                            value={newTx.name}
                            onChange={(e) => setNewTx({ ...newTx, name: e.target.value })}
                            required
                        />
                    </div>
                    <div style={{ marginBottom: '1rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem' }}>Amount</label>
                        <input
                            type="number"
                            className="glass-input"
                            value={newTx.amount}
                            onChange={(e) => setNewTx({ ...newTx, amount: e.target.value })}
                            required
                        />
                    </div>
                    <div style={{ marginBottom: '1rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem' }}>Category</label>
                        <select
                            className="glass-input"
                            value={newTx.category}
                            onChange={(e) => setNewTx({ ...newTx, category: e.target.value })}
                        >
                            <option value="Food" style={{ color: 'black' }}>Food</option>
                            <option value="Rent" style={{ color: 'black' }}>Rent</option>
                            <option value="Transport" style={{ color: 'black' }}>Transport</option>
                            <option value="Shopping" style={{ color: 'black' }}>Shopping</option>
                            <option value="Utilities" style={{ color: 'black' }}>Utilities</option>
                            <option value="Entertainment" style={{ color: 'black' }}>Entertainment</option>
                            <option value="Health" style={{ color: 'black' }}>Health</option>
                            <option value="Other" style={{ color: 'black' }}>Other</option>
                        </select>
                    </div>
                    <div style={{ marginBottom: '1.5rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem' }}>Date</label>
                        <input
                            type="date"
                            className="glass-input"
                            value={newTx.date}
                            onChange={(e) => setNewTx({ ...newTx, date: e.target.value })}
                        />
                    </div>
                    <button type="submit" className="glass-button" style={{ width: '100%', background: 'rgba(130, 202, 157, 0.2)' }}>Add Expense</button>
                </form>
            </GlassModal>
        </div>
    );
};

export default Planner;
