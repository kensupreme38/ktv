'use client';

import { Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const QuickCallButton = () => {
  const phoneNumber = '0868460008';

  const handleCall = () => {
    window.location.href = `tel:${phoneNumber}`;
  };

  return (
    <div className="fixed bottom-5 left-5 z-50">
      <Button
        variant="neon"
        size="icon"
        onClick={handleCall}
        className='h-12 w-12 rounded-full shadow-lg transition-opacity hover-glow bg-green-500 hover:bg-green-600 animate-ring-bell'
        aria-label="Call Now"
      >
        <Phone className="h-6 w-6" />
      </Button>
    </div>
  );
};
