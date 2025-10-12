'use client';

import { Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useEffect, useState } from 'react';

export const QuickCallButton = () => {
  const [hasMounted, setHasMounted] = useState(false);
  useEffect(() => {
    setHasMounted(true);
  }, []);

  const phoneNumber = '0868460008';

  const handleCall = () => {
    window.location.href = `tel:${phoneNumber}`;
  };

  if (!hasMounted) {
    return null;
  }

  return (
    <div className="fixed bottom-5 left-5 z-50">
      <Button
        variant="neon"
        size="icon"
        onClick={handleCall}
        className='relative h-12 w-12 rounded-full shadow-lg transition-opacity hover-glow animate-ripple'
        aria-label="Call Now"
      >
        <Phone className="h-6 w-6" />
      </Button>
    </div>
  );
};
