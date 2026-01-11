import { useState, useEffect } from 'react';
import { formatTimeRemaining } from '@/utils/time-utils';

interface UnblockTimerProps {
  expiresAt: number;
}

export default function UnblockTimer({ expiresAt }: UnblockTimerProps) {
  const [timeRemaining, setTimeRemaining] = useState(
    formatTimeRemaining(expiresAt)
  );

  useEffect(() => {
    const interval = setInterval(() => {
      const remaining = expiresAt - Date.now();

      if (remaining <= 0) {
        clearInterval(interval);
        setTimeout(() => {
          window.location.reload();
        }, 1000);
      } else {
        setTimeRemaining(formatTimeRemaining(expiresAt));
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [expiresAt]);

  return (
    <div className="fixed top-4 right-4 bg-white border-2 border-gray-300 rounded-lg px-4 py-2">
      <div className="text-sm text-gray-600">Time remaining</div>
      <div className="text-2xl font-bold text-gray-800">{timeRemaining}</div>
    </div>
  );
}
