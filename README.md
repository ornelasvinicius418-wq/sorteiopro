# Configuração do Formulário de Sorteio

Este arquivo permite personalizar completamente o formulário de sorteio sem precisar modificar o código do componente.

## 📁 Arquivo de Configuração

O arquivo `raffleForm.config.ts` está localizado em `src/config/raffleForm.config.ts`

## 🎨 Opções de Personalização

### 1. **Imagem do Sorteio**
```typescript
image: '/images/iphone-sorteio.jpg'
```
- Adicione o caminho da imagem na pasta `public/images/`
- Deixe vazio (`''`) para usar o ícone padrão (Gift)
- Formatos suportados: JPG, PNG, GIF, WebP

### 2. **Título**
```typescript
title: 'Sorteio de iPhone!'
```
- Título principal que aparece no topo do formulário

### 3. **Emoji/Ícone**
```typescript
emoji: '🍎'
```
- Emoji ou ícone que aparece junto com o título
- Pode ser qualquer emoji ou deixar vazio

### 4. **Descrição**
```typescript
description: 'Preencha seus dados para garantir sua vaga no sorteio'
```
- Texto descritivo que aparece abaixo do título

### 5. **Texto do Botão**
```typescript
buttonText: 'Garantir Minha Vaga 🍀'
```
- Texto que aparece no botão de cadastro

### 6. **Mensagens de Sucesso**
```typescript
successTitle: 'Cadastro realizado!'
successMessage: 'Você está participando do sorteio. Boa sorte! 🍀'
```
- Título e mensagem exibidos após o cadastro bem-sucedido

### 7. **Texto do Botão Flutuante**
```typescript
floatingButtonText: 'Garantir Vaga no Sorteio'
```
- Texto do botão flutuante que abre o formulário

### 8. **Texto de Consentimento**
```typescript
consentText: 'Ao se cadastrar, você concorda em receber comunicações sobre o sorteio'
```
- Texto de termos/consentimento que aparece abaixo do botão
- Deixe vazio (`''`) para não exibir

## 📸 Como Adicionar Imagem

1. Coloque sua imagem na pasta `public/images/`
   - Exemplo: `public/images/iphone-sorteio.jpg`

2. Atualize o arquivo de configuração:
   ```typescript
   image: '/images/iphone-sorteio.jpg'
   ```

3. A imagem será exibida automaticamente no formulário

## 💡 Exemplo de Configuração Completa

```typescript
export const raffleFormConfig: RaffleFormConfig = {
  image: '/images/premio-iphone.jpg',
  title: 'Sorteio Especial de iPhone 15 Pro!',
  emoji: '📱',
  description: 'Cadastre-se agora e concorra a um iPhone 15 Pro Max de 256GB',
  buttonText: 'Quero Participar! 🎉',
  successTitle: 'Parabéns! Você está participando!',
  successMessage: 'Fique atento ao nosso sorteio. Boa sorte! 🍀',
  floatingButtonText: 'Participar do Sorteio',
  consentText: 'Ao participar, você concorda em receber comunicações sobre sorteios e promoções',
};
```

## 🔄 Após Alterar a Configuração

Após modificar o arquivo `raffleForm.config.ts`, o formulário será atualizado automaticamente. Não é necessário reiniciar o servidor, apenas recarregue a página no navegador.

## 📝 Notas

- Todas as alterações são feitas apenas no arquivo `raffleForm.config.ts`
- Não é necessário modificar o componente `RaffleForm.tsx`
- As imagens devem estar na pasta `public/images/` para serem acessíveis
- Use caminhos relativos começando com `/` para imagens na pasta public

