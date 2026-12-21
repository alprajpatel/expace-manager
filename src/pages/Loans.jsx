import React, { useState } from 'react';
import { Calculator, DollarSign, Calendar, Percent, PlusCircle } from 'lucide-react';
import { useGlobal } from '../context/GlobalContext';
import GlassModal from '../components/GlassModal';

const Loans = () => {
    const { loans, addLoan } = useGlobal();
    const [loanAmount, setLoanAmount] = useState(500000);
    const [interestRate, setInterestRate] = useState(8.5);
    const [tenureYears, setTenureYears] = useState(20);
    const [showModal, setShowModal] = useState(false);

    // New Loan State
    const [newLoan, setNewLoan] = useState({ type: 'Home Loan', distinct: '', emi: '', outstanding: '' });

    const calculateEMI = () => {
        const principal = parseFloat(loanAmount);
        const rate = parseFloat(interestRate) / 12 / 100;
        const time = parseFloat(tenureYears) * 12;

        if (principal && rate && time) {
            const emi = (principal * rate * Math.pow(1 + rate, time)) / (Math.pow(1 + rate, time) - 1);
            return emi.toFixed(2);
        }
        return 0;
    };

    const emi = calculateEMI();
    const totalPayment = (emi * tenureYears * 12).toFixed(2);
    const totalInterest = (totalPayment - loanAmount).toFixed(2);

    const handleAddLoan = (e) => {
        e.preventDefault();
        if (newLoan.type && newLoan.emi) {
            addLoan({
                ...newLoan,
                emi: Number(newLoan.emi),
                outstanding: Number(newLoan.outstanding)
            });
            setNewLoan({ type: 'Home Loan', distinct: '', emi: '', outstanding: '' });
            setShowModal(false);
        }
    };

    return (
        <div className="loans-page">
            <div className="page-header">
                <h1>EMI & Home Loans</h1>
            </div>

            <div className="grid-cols-2" style={{ gap: '2rem', alignItems: 'start' }}>

                {/* EMI Calculator */}
                <div className="glass-panel" style={{ padding: '2rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
                        <Calculator size={24} color="#a5b4fc" />
                        <h3>EMI Calculator</h3>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        <div className="input-group">
                            <label style={{ display: 'block', marginBottom: '0.5rem', opacity: 0.8 }}>Loan Amount</label>
                            <div className="glass-input-wrapper" style={{ position: 'relative' }}>
                                <DollarSign size={16} style={{ position: 'absolute', top: '50%', left: '10px', transform: 'translateY(-50%)', opacity: 0.5 }} />
                                <input
                                    type="number"
                                    className="glass-input"
                                    style={{ paddingLeft: '35px' }}
                                    value={loanAmount}
                                    onChange={(e) => setLoanAmount(e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="grid-cols-2" style={{ gap: '1rem' }}>
                            <div className="input-group">
                                <label style={{ display: 'block', marginBottom: '0.5rem', opacity: 0.8 }}>Interest Rate (%)</label>
                                <div className="glass-input-wrapper" style={{ position: 'relative' }}>
                                    <Percent size={16} style={{ position: 'absolute', top: '50%', left: '10px', transform: 'translateY(-50%)', opacity: 0.5 }} />
                                    <input
                                        type="number"
                                        className="glass-input"
                                        style={{ paddingLeft: '35px' }}
                                        value={interestRate}
                                        onChange={(e) => setInterestRate(e.target.value)}
                                    />
                                </div>
                            </div>

                            <div className="input-group">
                                <label style={{ display: 'block', marginBottom: '0.5rem', opacity: 0.8 }}>Tenure (Years)</label>
                                <div className="glass-input-wrapper" style={{ position: 'relative' }}>
                                    <Calendar size={16} style={{ position: 'absolute', top: '50%', left: '10px', transform: 'translateY(-50%)', opacity: 0.5 }} />
                                    <input
                                        type="number"
                                        className="glass-input"
                                        style={{ paddingLeft: '35px' }}
                                        value={tenureYears}
                                        onChange={(e) => setTenureYears(e.target.value)}
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="result-card glass-card" style={{ marginTop: '1rem', background: 'rgba(130, 202, 157, 0.1)' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                <span style={{ opacity: 0.8 }}>Monthly EMI</span>
                                <span style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>${emi}</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
                                <span style={{ opacity: 0.7 }}>Total Interest</span>
                                <span>${totalInterest}</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                                <span style={{ opacity: 0.7 }}>Total Amount</span>
                                <span>${totalPayment}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Existing Loans */}
                <div className="glass-panel" style={{ padding: '2rem' }}>
                    <h3>Your Active Loans</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1.5rem' }}>
                        {loans.map((loan) => (
                            <div key={loan.id} className="glass-card" style={{ padding: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div>
                                    <h4 style={{ margin: '0 0 0.25rem 0' }}>{loan.type}</h4>
                                    <span style={{ fontSize: '0.8rem', opacity: 0.6 }}>{loan.distinct}</span>
                                </div>
                                <div style={{ textAlign: 'right' }}>
                                    <div style={{ color: '#ff4d4f', fontWeight: 'bold' }}>-${Number(loan.emi).toLocaleString()}/mo</div>
                                    <div style={{ fontSize: '0.8rem', opacity: 0.6 }}>O/S: ${Number(loan.outstanding).toLocaleString()}</div>
                                </div>
                            </div>
                        ))}
                        <button className="glass-button" style={{ width: '100%', marginTop: '1rem', textAlign: 'center', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px' }} onClick={() => setShowModal(true)}>
                            <PlusCircle size={16} /> Add New Loan
                        </button>
                    </div>
                </div>
            </div>

            {/* Add Loan Modal */}
            <GlassModal isOpen={showModal} onClose={() => setShowModal(false)} title="Add Active Loan">
                <form onSubmit={handleAddLoan}>
                    <div style={{ marginBottom: '1rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem' }}>Loan Type</label>
                        <select
                            className="glass-input"
                            value={newLoan.type}
                            onChange={(e) => setNewLoan({ ...newLoan, type: e.target.value })}
                        >
                            <option value="Home Loan" style={{ color: 'black' }}>Home Loan</option>
                            <option value="Car Loan" style={{ color: 'black' }}>Car Loan</option>
                            <option value="Personal Loan" style={{ color: 'black' }}>Personal Loan</option>
                            <option value="Education Loan" style={{ color: 'black' }}>Education Loan</option>
                        </select>
                    </div>
                    <div style={{ marginBottom: '1rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem' }}>Bank / Lender Name</label>
                        <input
                            type="text"
                            className="glass-input"
                            value={newLoan.distinct}
                            onChange={(e) => setNewLoan({ ...newLoan, distinct: e.target.value })}
                            required
                        />
                    </div>
                    <div style={{ marginBottom: '1rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem' }}>Monthly EMI ($)</label>
                        <input
                            type="number"
                            className="glass-input"
                            value={newLoan.emi}
                            onChange={(e) => setNewLoan({ ...newLoan, emi: e.target.value })}
                            required
                        />
                    </div>
                    <div style={{ marginBottom: '1.5rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem' }}>Outstanding Amount ($)</label>
                        <input
                            type="number"
                            className="glass-input"
                            value={newLoan.outstanding}
                            onChange={(e) => setNewLoan({ ...newLoan, outstanding: e.target.value })}
                            required
                        />
                    </div>
                    <button type="submit" className="glass-button" style={{ width: '100%', background: 'rgba(130, 202, 157, 0.2)' }}>Save Loan</button>
                </form>
            </GlassModal>
        </div>
    );
};

export default Loans;
