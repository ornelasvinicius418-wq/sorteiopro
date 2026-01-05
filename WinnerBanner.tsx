import { Trophy, X, ShoppingCart } from 'lucide-react';
import { Winner, WinnerMessageConfig } from '@/types/live';

interface WinnerBannerProps {
  winner: Winner;
  config: WinnerMessageConfig;
  onClose: () => void;
}

export const WinnerBanner = ({ winner, config, onClose }: WinnerBannerProps) => {
  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in-0">
      <div className="relative bg-gradient-to-br from-yellow-500 via-yellow-400 to-yellow-500 rounded-3xl shadow-2xl overflow-hidden max-w-lg w-full border-4 border-yellow-300 animate-in zoom-in-95 duration-500">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/20 hover:bg-black/30 transition-colors"
        >
          <X className="w-6 h-6 text-white" />
        </button>

        <div className="p-10 text-center">
          {/* Trophy icon */}
          <div className="mb-8 animate-bounce">
            <Trophy className="w-32 h-32 text-yellow-700 mx-auto drop-shadow-2xl" />
          </div>

          {/* Title */}
          <h2 className="text-5xl font-black text-white mb-6 drop-shadow-2xl">
            {config.bannerTitle}
          </h2>
          
          {/* Winner info box */}
          <div className="bg-black/30 backdrop-blur-md rounded-2xl p-8 mb-6 border-3 border-white/40 shadow-xl">
            <p className="text-3xl font-black text-white mb-4 drop-shadow-2xl">
              {winner.name}
            </p>
            <div className="h-px bg-white/30 my-4"></div>
            <p className="text-2xl font-bold text-white mb-3 drop-shadow-lg">
              {config.bannerMessage}
            </p>
            <p className="text-xl text-white/90 drop-shadow">
              Celular: <span className="font-bold">{winner.phone}</span>
            </p>
          </div>

          {/* Message */}
          {config.bannerSubMessage && (
            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-5 mb-6 border-2 border-white/30">
              <p className="text-lg text-white font-bold drop-shadow-lg">
                {config.bannerSubMessage}
              </p>
            </div>
          )}

          {/* Purchase Button */}
          {config.showPurchaseButton && config.purchaseButtonLink && (
            <a
              href={config.purchaseButtonLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full mb-4 py-5 bg-gradient-to-r from-green-500 to-green-600 text-white font-black rounded-xl hover:opacity-90 transition-opacity text-xl shadow-2xl transform hover:scale-105 flex items-center justify-center gap-3"
            >
              <ShoppingCart className="w-6 h-6" />
              {config.purchaseButtonText}
            </a>
          )}

          {/* Close button */}
          <button
            onClick={onClose}
            className="w-full py-5 bg-white text-yellow-600 font-black rounded-xl hover:opacity-90 transition-opacity text-xl shadow-2xl transform hover:scale-105"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
};

