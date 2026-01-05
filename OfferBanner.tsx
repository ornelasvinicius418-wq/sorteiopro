import { ChevronUp, ArrowUpCircle, X } from 'lucide-react';
import { Offer } from '@/types/live';
import { useState } from 'react';

interface OfferBannerProps {
  offer: Offer | null;
  onClose: () => void;
}

export const OfferBanner = ({ offer, onClose }: OfferBannerProps) => {
  const [isExpanded, setIsExpanded] = useState(false);

  if (!offer) return null;

  return (
    <>
      {/* Collapsed state - banner na parte inferior */}
      {!isExpanded && (
        <div className="fixed bottom-0 left-0 right-0 z-50 offer-slide">
          <button
            onClick={() => setIsExpanded(true)}
            className="w-full bg-primary text-primary-foreground py-3 px-4 flex items-center justify-between"
          >
            <div className="flex items-center gap-2">
              <ArrowUpCircle className="w-5 h-5" />
              <span className="font-semibold">Oferta Especial</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-live animate-pulse" />
              <ChevronUp className="w-5 h-5" />
            </div>
          </button>
        </div>
      )}

      {/* Expanded state - modal centralizado */}
      {isExpanded && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Overlay */}
          <div 
            className="absolute inset-0 bg-black/30 backdrop-blur-sm"
            onClick={() => setIsExpanded(false)}
          />
          
          {/* Modal centralizado */}
          <div className="relative bg-white rounded-2xl shadow-2xl overflow-hidden max-w-md w-full animate-in fade-in-0 zoom-in-95 duration-200 border border-border/50">
            {/* Botão fechar no canto superior direito */}
            <button
              onClick={() => setIsExpanded(false)}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-background/80 hover:bg-background transition-colors"
            >
              <X className="w-5 h-5 text-foreground" />
            </button>
            
            <div className="p-6">
              <div className="flex flex-col gap-4 items-center text-center">
                {offer.image && (
                  <img
                    src={offer.image}
                    alt={offer.title}
                    className="w-32 h-32 object-cover rounded-xl"
                  />
                )}
                <div className="w-full">
                  <h3 className="font-bold text-chat-foreground text-xl mb-4">
                    {offer.title}
                  </h3>
                  <a
                    href={offer.buttonLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full py-3 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground font-bold text-center rounded-xl hover:opacity-90 transition-opacity"
                  >
                    {offer.buttonText}
                  </a>
                </div>
              </div>
            </div>

            <button
              onClick={onClose}
              className="w-full py-3 text-sm text-muted-foreground hover:text-foreground transition-colors border-t border-border/20"
            >
              Fechar oferta
            </button>
          </div>
        </div>
      )}
    </>
  );
};
