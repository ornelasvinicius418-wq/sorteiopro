import { useState, useEffect } from 'react';

interface LiveIndicatorProps {
  isLive: boolean;
  viewerCount: number;
  startTime: Date;
  isAdmin: boolean;
  onViewerCountChange: (count: number) => void;
}

export const LiveIndicator = ({
  isLive,
  viewerCount,
  startTime,
  isAdmin,
  onViewerCountChange,
}: LiveIndicatorProps) => {
  const [elapsed, setElapsed] = useState('00:00:00');
  const [isEditingViewers, setIsEditingViewers] = useState(false);
  const [tempViewers, setTempViewers] = useState(viewerCount.toString());

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const diff = Math.floor((now.getTime() - new Date(startTime).getTime()) / 1000);
      const hours = Math.floor(diff / 3600).toString().padStart(2, '0');
      const minutes = Math.floor((diff % 3600) / 60).toString().padStart(2, '0');
      const seconds = (diff % 60).toString().padStart(2, '0');
      setElapsed(`${hours}:${minutes}:${seconds}`);
    }, 1000);

    return () => clearInterval(interval);
  }, [startTime]);

  const handleSaveViewers = () => {
    const count = parseInt(tempViewers);
    if (!isNaN(count) && count > 0) {
      onViewerCountChange(count);
    }
    setIsEditingViewers(false);
  };

  return (
    <div className="flex items-center justify-between py-2 px-1">
      <div className="flex items-center gap-3">
        {isLive && (
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-live live-pulse" />
            <span className="text-live font-semibold text-sm">AO VIVO</span>
          </div>
        )}
        
        {isAdmin && isEditingViewers ? (
          <div className="flex items-center gap-2">
            <input
              type="number"
              value={tempViewers}
              onChange={(e) => setTempViewers(e.target.value)}
              className="w-20 px-2 py-1 bg-secondary border border-border rounded text-foreground text-sm focus:outline-none focus:ring-1 focus:ring-primary"
              onKeyDown={(e) => e.key === 'Enter' && handleSaveViewers()}
              autoFocus
            />
            <button
              onClick={handleSaveViewers}
              className="px-2 py-1 bg-primary text-primary-foreground rounded text-xs"
            >
              OK
            </button>
          </div>
        ) : (
          <span
            className={`text-foreground text-sm ${isAdmin ? 'cursor-pointer hover:text-primary' : ''}`}
            onClick={() => isAdmin && setIsEditingViewers(true)}
          >
            <strong>{viewerCount}</strong> assistindo
          </span>
        )}
      </div>
      
      <span className="text-muted-foreground text-sm font-mono">{elapsed}</span>
    </div>
  );
};
