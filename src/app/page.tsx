'use client';

import { useState } from 'react';
import Dashboard from '@/components/Dashboard';
import AppLock from '@/components/AppLock';

export default function Home() {
  const [isLocked, setIsLocked] = useState(true);

  if (isLocked) {
    return <AppLock onUnlock={() => setIsLocked(false)} />;
  }

  return <Dashboard />;
}