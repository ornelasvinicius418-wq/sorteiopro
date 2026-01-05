/**
 * ============================================
 * CONFIGURAÇÃO DO FORMULÁRIO DE SORTEIO
 * ============================================
 * 
 * Personalize o formulário de sorteio alterando os valores abaixo.
 * 
 * 📸 ADICIONAR IMAGEM:
 * 1. Coloque sua imagem na pasta: public/images/
 * 2. Use o caminho: '/images/nome-da-imagem.jpg'
 * 3. Exemplo: image: '/images/iphone-sorteio.jpg'
 * 
 * 💡 DICAS:
 * - Deixe image vazio ('') para usar o ícone padrão
 * - Todos os textos podem ser personalizados
 * - Use emojis nos textos para deixar mais atrativo
 * 
 * 📖 Veja o README.md para mais detalhes
 */

export interface RaffleFormConfig {
  // Imagem do sorteio (opcional)
  image?: string;
  
  // Título do sorteio
  title: string;
  
  // Descrição/Subtítulo
  description: string;
  
  // Texto do botão de cadastro
  buttonText: string;
  
  // Texto de sucesso após cadastro
  successTitle: string;
  successMessage: string;
  
  // Texto do botão flutuante
  floatingButtonText: string;
  
  // Texto de consentimento/termos
  consentText: string;
  
  // Emoji/ícone do sorteio (aparece no título)
  emoji?: string;
}

export const raffleFormConfig: RaffleFormConfig = {
  // Imagem do sorteio (opcional)
  // Exemplo: '/images/iphone-sorteio.jpg'
  // Deixe vazio para não mostrar imagem
  image: '',

  // Título principal
  title: 'Sorteio de iPhone!',

  // Emoji/ícone (aparece junto com o título)
  emoji: '🍎',

  // Descrição/Subtítulo
  description: 'Preencha seus dados para garantir sua vaga no sorteio',

  // Texto do botão de cadastro
  buttonText: 'Garantir Minha Vaga 🍀',

  // Texto de sucesso
  successTitle: 'Cadastro realizado!',
  successMessage: 'Você está participando do sorteio. Boa sorte! 🍀',

  // Texto do botão flutuante
  floatingButtonText: 'Garantir Vaga no Sorteio',

  // Texto de consentimento (aparece abaixo do botão)
  consentText: 'Ao se cadastrar, você concorda em receber comunicações sobre o sorteio',
};

