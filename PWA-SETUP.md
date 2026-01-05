# Configuração PWA - SorteioPro

## ✅ Funcionalidades Implementadas

### 1. **Manifest.json**
- ✅ Configurado via vite-plugin-pwa
- ✅ Nome: "SorteioPro - Sorteios e Lives"
- ✅ Short name: "SorteioPro"
- ✅ Theme color: #14b8a6 (verde água)
- ✅ Background color: #0f0f0f (preto)
- ✅ Display: standalone
- ✅ Orientation: portrait

### 2. **Service Worker**
- ✅ Configurado automaticamente pelo vite-plugin-pwa
- ✅ Cache de assets estáticos
- ✅ Cache de fontes do Google
- ✅ Funciona offline após primeira visita

### 3. **Prompt de Instalação**
- ✅ Componente InstallPrompt criado
- ✅ Detecta Android/Chrome automaticamente
- ✅ Detecta iOS/Safari automaticamente
- ✅ Mostra instruções específicas para iOS
- ✅ Lembra preferência do usuário (24h)

### 4. **Meta Tags**
- ✅ Viewport configurado para mobile
- ✅ Apple mobile web app tags
- ✅ Theme color
- ✅ Open Graph tags
- ✅ Twitter cards

### 5. **Ícones**
⚠️ **AÇÃO NECESSÁRIA**: Você precisa criar os seguintes ícones na pasta `public/`:

- `pwa-192x192.png` (192x192px) - Ícone PWA pequeno
- `pwa-512x512.png` (512x512px) - Ícone PWA grande
- `apple-touch-icon.png` (180x180px) - Ícone iOS
- `favicon-32x32.png` (32x32px) - Favicon médio
- `favicon-16x16.png` (16x16px) - Favicon pequeno
- `mask-icon.svg` - SVG para Safari (cor #14b8a6)

**Como gerar os ícones:**
1. Use seu logo/ícone principal (recomendado: 512x512px ou maior)
2. Acesse https://realfavicongenerator.net/
3. Faça upload do seu logo
4. Baixe todos os ícones gerados
5. Coloque na pasta `public/`

## 🚀 Como Testar

### Desenvolvimento
```bash
npm run dev
```
O PWA funciona em desenvolvimento também!

### Build de Produção
```bash
npm run build
npm run preview
```

### Testar Instalação

#### Android/Chrome:
1. Abra o app no Chrome
2. Aguarde 3-5 segundos
3. O prompt de instalação aparecerá automaticamente
4. Ou clique no menu (3 pontos) > "Instalar app"

#### iOS/Safari:
1. Abra o app no Safari
2. Toque no botão de compartilhar (□↑)
3. Role para baixo e toque em "Adicionar à Tela de Início"
4. Toque em "Adicionar"

## 📱 Funcionalidades PWA

- ✅ **Instalável**: Pode ser instalado como app nativo
- ✅ **Offline**: Funciona offline após primeira visita
- ✅ **Responsivo**: Layout adaptado para mobile
- ✅ **Fast**: Carregamento rápido com cache
- ✅ **App-like**: Experiência similar a app nativo

## 🔧 Configurações Avançadas

O PWA está configurado no arquivo `vite.config.ts`. Você pode ajustar:
- Cores do tema
- Nome do app
- Ícones
- Estratégias de cache
- E muito mais

## 📝 Notas Importantes

1. **HTTPS obrigatório**: PWAs só funcionam em HTTPS (ou localhost)
2. **Ícones necessários**: Sem os ícones, o PWA não funcionará corretamente
3. **Service Worker**: Gerado automaticamente no build
4. **Manifest**: Gerado automaticamente no build

## 🐛 Troubleshooting

### Prompt não aparece?
- Verifique se está em HTTPS ou localhost
- Limpe o cache do navegador
- Verifique se já não está instalado

### Ícones não aparecem?
- Certifique-se de que os arquivos estão na pasta `public/`
- Verifique os nomes dos arquivos (devem ser exatos)
- Faça um novo build após adicionar os ícones

### Service Worker não funciona?
- Verifique o console do navegador
- Certifique-se de que está em HTTPS
- Limpe o cache e recarregue

