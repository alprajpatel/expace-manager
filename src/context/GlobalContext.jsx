import React, { createContext, useContext, useState, useEffect } from 'react';

const GlobalContext = createContext();

export const useGlobal = () => useContext(GlobalContext);

export const GlobalProvider = ({ children }) => {
    // Load initial state from localStorage or use defaults
    const loadState = (key, fallback) => {
        const stored = localStorage.getItem(key);
        return stored ? JSON.parse(stored) : fallback;
    };

    // --- State Definitions ---
    const [budget, setBudget] = useState(() => loadState('budget', 2500));

    const [transactions, setTransactions] = useState(() => loadState('transactions', [
        { id: 1, name: 'Rent', amount: 400, category: 'Rent', date: '2026-02-15' },
        { id: 2, name: 'Groceries', amount: 150, category: 'Food', date: '2026-02-16' },
        { id: 3, name: 'Bus Pass', amount: 80, category: 'Transport', date: '2026-02-17' },
    ]));

    const [investments, setInvestments] = useState(() => loadState('investments', [
        { id: 1, name: 'Apple Stock', type: 'Stock', amount: 1500, gain: 120 },
        { id: 2, name: 'Bitcoin', type: 'Crypto', amount: 3000, gain: -200 },
    ]));

    const [borrowed, setBorrowed] = useState(() => loadState('borrowed', [
        { id: 1, who: 'Mike', amount: 50, date: '2025-12-01', status: 'Pending', type: 'borrowed' },
    ]));

    const [lent, setLent] = useState(() => loadState('lent', [
        { id: 1, who: 'John', amount: 100, date: '2025-11-20', status: 'Pending', type: 'lent' },
    ]));

    const [loans, setLoans] = useState(() => loadState('loans', [
        { id: 1, type: 'Home Loan', distinct: 'SBI', active: true, emi: 25000, outstanding: 4500000 },
    ]));

    const [payments, setPayments] = useState(() => loadState('payments', [
        { id: 1, to: 'Netflix', status: 'Upcoming', amount: 15.99, date: '2026-02-20', category: 'Subscription' },
    ]));

    // --- Persistence ---
    useEffect(() => { localStorage.setItem('budget', JSON.stringify(budget)); }, [budget]);
    useEffect(() => { localStorage.setItem('transactions', JSON.stringify(transactions)); }, [transactions]);
    useEffect(() => { localStorage.setItem('investments', JSON.stringify(investments)); }, [investments]);
    useEffect(() => { localStorage.setItem('borrowed', JSON.stringify(borrowed)); }, [borrowed]);
    useEffect(() => { localStorage.setItem('lent', JSON.stringify(lent)); }, [lent]);
    useEffect(() => { localStorage.setItem('loans', JSON.stringify(loans)); }, [loans]);
    useEffect(() => { localStorage.setItem('payments', JSON.stringify(payments)); }, [payments]);

    // --- Actions ---
    // Planner Actions
    const addTransaction = (transaction) => {
        setTransactions(prev => [{ id: Date.now(), ...transaction }, ...prev]);
    };
    const updateBudget = (amount) => setBudget(amount);

    // Investment Actions
    const addInvestment = (inv) => setInvestments(prev => [...prev, { id: Date.now(), ...inv }]);
    const removeInvestment = (id) => setInvestments(prev => prev.filter(i => i.id !== id));

    // Borrow/Lent Actions
    const addBorrowLent = (record) => {
        const newRecord = { id: Date.now(), ...record, status: 'Pending' };
        if (record.type === 'borrowed') setBorrowed(prev => [...prev, newRecord]);
        else setLent(prev => [...prev, newRecord]);
    };
    const markAsPaid = (id, type) => {
        if (type === 'borrowed') {
            setBorrowed(prev => prev.map(item => item.id === id ? { ...item, status: 'Paid' } : item));
        } else {
            setLent(prev => prev.map(item => item.id === id ? { ...item, status: 'Paid' } : item));
        }
    };

    // Loan Actions
    const addLoan = (loan) => setLoans(prev => [...prev, { id: Date.now(), active: true, ...loan }]);

    // Payment Actions
    const addPayment = (payment) => setPayments(prev => [...prev, { id: Date.now(), status: 'Upcoming', ...payment }]);
    const payBill = (id) => setPayments(prev => prev.map(p => p.id === id ? { ...p, status: 'Paid' } : p));


    return (
        <GlobalContext.Provider value={{
            budget, updateBudget,
            transactions, addTransaction,
            investments, addInvestment, removeInvestment,
            borrowed, lent, addBorrowLent, markAsPaid,
            loans, addLoan,
            payments, addPayment, payBill
        }}>
            {children}
        </GlobalContext.Provider>
    );
};
