export interface ChatMessage {
  id: string;
  username: string;
  message: string;
  timestamp: Date;
  type: 'normal' | 'sorteio' | 'interacao' | 'winner';
  winnerData?: {
    name: string;
    phone: string;
    telephone?: string;
  };
}

export interface Offer {
  id: string;
  image: string;
  title: string;
  buttonText: string;
  buttonLink: string;
  isVisible: boolean;
}

export interface Donate {
  id: string;
  username: string;
  amount: string;
  message: string;
  timestamp: Date;
}

export interface LiveSettings {
  userName: string;
  videoUrl: string;
  viewerCount: number;
  isLive: boolean;
  startTime: Date;
}

export interface RaffleParticipant {
  id: string;
  name: string;
  cpf: string;
  phone: string; // Celular/WhatsApp
  telephone?: string; // Telefone fixo (opcional)
  timestamp: Date;
}

export interface Winner {
  id: string;
  name: string;
  cpf: string;
  phone: string; // Celular/WhatsApp
  telephone?: string; // Telefone fixo (opcional)
  timestamp: Date;
  raffleDate: Date;
}

export interface ScheduledComment {
  id: string;
  username: string;
  message: string;
  scheduledTime: number; // Tempo em segundos desde o início da live
  sent: boolean;
  createdAt: Date;
}

export interface RaffleFormConfig {
  image?: string; // URL da imagem ou base64
  title: string;
  emoji?: string;
  description: string;
  buttonText: string;
  successTitle: string;
  successMessage: string;
  floatingButtonText: string;
  consentText: string;
}

export interface WinnerMessageConfig {
  chatMessage: string; // Mensagem que aparece no chat
  bannerTitle: string; // Título do banner
  bannerMessage: string; // Mensagem do banner
  bannerSubMessage?: string; // Mensagem secundária do banner
  showPurchaseButton: boolean; // Mostrar botão de compra
  purchaseButtonText: string; // Texto do botão de compra
  purchaseButtonLink: string; // Link do checkout externo
}
