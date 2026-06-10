'use client';

import { useState } from 'react';
import Sidebar from './Sidebar';

export default function Layout({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="flex min-h-screen" style={{ background: '#0d0d16' }}>
      <Sidebar collapsed={collapsed} onToggle={() => setCollapsed((c) => !c)} />
      <main
        className="flex-1 min-h-screen overflow-auto transition-all duration-300"
        style={{ marginLeft: collapsed ? 64 : 240 }}
      >
        {children}
      </main>
    </div>
  );
}
