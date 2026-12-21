import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  TrendingUp, 
  HandCoins, 
  Home, 
  CreditCard, 
  PiggyBank 
} from 'lucide-react';

const Sidebar = () => {
  const navItems = [
    { path: '/', label: 'Planner', icon: <LayoutDashboard size={20} /> },
    { path: '/investment', label: 'Investment', icon: <TrendingUp size={20} /> },
    { path: '/borrow-lent', label: 'Borrow / Lent', icon: <HandCoins size={20} /> },
    { path: '/loans', label: 'EMI & Home Loan', icon: <Home size={20} /> },
    { path: '/payments', label: 'Payments', icon: <CreditCard size={20} /> },
  ];

  return (
    <div className="sidebar glass-panel" style={{ 
      width: '260px', 
      height: '100vh', 
      display: 'flex', 
      flexDirection: 'column', 
      padding: '2rem 1.5rem',
      borderRadius: '0 24px 24px 0',
      borderLeft: 'none',
      zIndex: 10
    }}>
      <div style={{ marginBottom: '3rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
        <PiggyBank size={32} color="#a5b4fc" />
        <h2 style={{ margin: 0,fontSize: '1.25rem', fontWeight: 'bold' }}>GlassExpense</h2>
      </div>

      <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => `glass-nav-item ${isActive ? 'active' : ''}`}
            style={({ isActive }) => isActive ? { 
              background: 'rgba(255, 255, 255, 0.2)', 
              boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
              fontWeight: 500
            } : {}}
          >
            {item.icon}
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div style={{ paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.1)', fontSize: '0.8rem', opacity: 0.6 }}>
        © 2026 GlassExpense
      </div>
    </div>
  );
};

export default Sidebar;
