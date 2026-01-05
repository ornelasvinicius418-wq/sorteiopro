import { Heart } from 'lucide-react';
import { Donate } from '@/types/live';

interface DonateNotificationProps {
  donate: Donate | null;
}

export const DonateNotification = ({ donate }: DonateNotificationProps) => {
  if (!donate) return null;

  return (
    <div className="fixed top-20 right-4 left-4 z-50 donate-animation">
      <div className="bg-gradient-to-r from-donate/20 to-orange-500/20 border-2 border-donate rounded-xl p-4 backdrop-blur-sm">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-donate/20 flex items-center justify-center">
            <Heart className="w-6 h-6 text-donate" fill="currentColor" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <span className="font-bold text-donate">{donate.username}</span>
              <span className="text-foreground text-sm">doou</span>
              <span className="font-bold text-donate">{donate.amount}</span>
            </div>
            <p className="text-foreground/80 text-sm mt-1">{donate.message}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
