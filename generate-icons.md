# Gerador de Ícones PWA

Para gerar os ícones PWA necessários, você pode usar uma das seguintes opções:

## Opção 1: Usar ferramenta online
1. Acesse https://realfavicongenerator.net/ ou https://www.pwabuilder.com/imageGenerator
2. Faça upload do seu logo/ícone (recomendado: 512x512px ou maior)
3. Baixe os ícones gerados
4. Coloque os seguintes arquivos na pasta `public/`:
   - `pwa-192x192.png` (192x192px)
   - `pwa-512x512.png` (512x512px)
   - `apple-touch-icon.png` (180x180px)
   - `favicon-32x32.png` (32x32px)
   - `favicon-16x16.png` (16x16px)
   - `mask-icon.svg` (SVG com cor #14b8a6)

## Opção 2: Usar ImageMagick (se instalado)
```bash
# Converter favicon.ico para PNGs
convert public/favicon.ico -resize 192x192 public/pwa-192x192.png
convert public/favicon.ico -resize 512x512 public/pwa-512x512.png
convert public/favicon.ico -resize 180x180 public/apple-touch-icon.png
convert public/favicon.ico -resize 32x32 public/favicon-32x32.png
convert public/favicon.ico -resize 16x16 public/favicon-16x16.png
```

## Opção 3: Criar manualmente
Use qualquer editor de imagens (Photoshop, GIMP, Figma, etc.) para criar os ícones nos tamanhos especificados acima.

## Nota
O vite-plugin-pwa irá gerar automaticamente o manifest e service worker quando você fizer o build do projeto.

