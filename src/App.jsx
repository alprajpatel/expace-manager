import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { GlobalProvider } from './context/GlobalContext';
import Sidebar from './components/Sidebar';
import Planner from './pages/Planner';
import Investment from './pages/Investment';
import BorrowLent from './pages/BorrowLent';
import Loans from './pages/Loans';
import Payments from './pages/Payments';

function App() {
  return (
    <GlobalProvider>
      <BrowserRouter>
        <div id="root" style={{ display: 'flex' }}>
          <Sidebar />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Planner />} />
              <Route path="/investment" element={<Investment />} />
              <Route path="/borrow-lent" element={<BorrowLent />} />
              <Route path="/loans" element={<Loans />} />
              <Route path="/payments" element={<Payments />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </GlobalProvider>
  );
}

export default App;
