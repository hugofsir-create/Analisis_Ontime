/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Header } from './components/layout/Header';
import { Navbar } from './components/layout/Navbar';
import { Dashboard } from './components/screens/Dashboard';
import { Reports } from './components/screens/Reports';
import { Upload } from './components/screens/Upload';
import { Insights } from './components/screens/Insights';
import { Vouchers } from './components/screens/Vouchers';
import { Screen } from './constants';
import { AnimatePresence } from 'motion/react';

export default function App() {
  const [activeScreen, setActiveScreen] = useState<Screen>('dashboard');
  const [selectedVoucherId, setSelectedVoucherId] = useState<string | null>(null);

  const handleVoucherClick = (id: string) => {
    setSelectedVoucherId(id);
    setActiveScreen('vouchers');
  };

  const renderScreen = () => {
    switch (activeScreen) {
      case 'dashboard':
        return <Dashboard key="dashboard" onVoucherClick={handleVoucherClick} />;
      case 'vouchers':
        return <Vouchers key="vouchers" selectedId={selectedVoucherId} />;
      case 'reports':
        return <Reports key="reports" />;
      case 'upload':
        return <Upload key="upload" />;
      case 'insights':
        return <Insights key="insights" />;
      default:
        return <Dashboard key="dashboard" onVoucherClick={handleVoucherClick} />;
    }
  };

  return (
    <div className="min-h-screen bg-surface">
      <Header />
      
      <main className="pt-24 pb-32 px-6 max-w-7xl mx-auto">
        <AnimatePresence mode="wait">
          {renderScreen()}
        </AnimatePresence>
      </main>

      <Navbar 
        activeScreen={activeScreen} 
        onNavigate={setActiveScreen} 
      />
    </div>
  );
}
