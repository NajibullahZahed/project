'use client';

import { useState, useEffect } from 'react';
import { Lock, Delete } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function AppLock({ onUnlock }: { onUnlock: () => void }) {
  const [pin, setPin] = useState('');
  const [error, setError] = useState(false);

  const correctPin = '1234'; // Simulated pin

  useEffect(() => {
    if (pin.length === 4) {
      if (pin === correctPin) {
        onUnlock();
      } else {
        setError(true);
        setTimeout(() => {
          setPin('');
          setError(false);
        }, 500);
      }
    }
  }, [pin, onUnlock]);

  const handlePress = (num: string) => {
    if (pin.length < 4) setPin(prev => prev + num);
  };

  const handleBackspace = () => {
    setPin(prev => prev.slice(0, -1));
  };

  return (
    <div className="fixed inset-0 z-[100] bg-background flex flex-col items-center justify-between p-8">
      <div className="flex flex-col items-center mt-12 space-y-4 animate-in fade-in slide-in-from-top duration-700">
        <div className="p-4 bg-primary/10 rounded-3xl">
          <Lock className="w-12 h-12 text-primary" />
        </div>
        <h1 className="text-2xl font-headline text-center">Enter PIN</h1>
        <p className="text-muted-foreground">Unlock ZenNotes Premium</p>
        
        <div className="flex space-x-4 mt-8">
          {[0, 1, 2, 3].map((i) => (
            <div 
              key={i} 
              className={`w-4 h-4 rounded-full border-2 border-primary transition-all duration-300 ${
                pin.length > i ? 'bg-primary scale-110' : 'bg-transparent'
              } ${error ? 'border-destructive bg-destructive animate-bounce' : ''}`}
            />
          ))}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6 w-full max-w-xs mb-12 animate-in fade-in slide-in-from-bottom duration-700">
        {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((num) => (
          <Button 
            key={num} 
            variant="ghost" 
            className="h-16 w-16 text-2xl rounded-full hover:bg-primary/10 active:scale-90 transition-transform"
            onClick={() => handlePress(num)}
          >
            {num}
          </Button>
        ))}
        <div />
        <Button 
          variant="ghost" 
          className="h-16 w-16 text-2xl rounded-full hover:bg-primary/10 active:scale-90 transition-transform"
          onClick={() => handlePress('0')}
        >
          0
        </Button>
        <Button 
          variant="ghost" 
          className="h-16 w-16 text-2xl rounded-full hover:bg-primary/10 active:scale-90 transition-transform flex items-center justify-center"
          onClick={handleBackspace}
        >
          <Delete className="w-6 h-6" />
        </Button>
      </div>

      <div className="mb-4 text-center">
        <p className="text-xs font-medium tracking-widest uppercase text-muted-foreground/50 animate-pulse">
          Made by Teacher Najibullah Zahed
        </p>
      </div>
    </div>
  );
}