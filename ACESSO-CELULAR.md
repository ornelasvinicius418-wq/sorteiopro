# 📱 Como Acessar o App no Celular

## Pré-requisitos
1. **Celular e computador devem estar na mesma rede Wi-Fi**
2. **Servidor deve estar rodando no computador**

## Passo a Passo

### 1. Iniciar o servidor no computador
```bash
npm run dev
```

### 2. Verificar o IP do seu computador
O IP local do seu computador é: **192.168.2.177**

> 💡 **Dica**: Se o IP mudar, você pode descobrir executando:
> ```bash
> ifconfig | grep "inet " | grep -v 127.0.0.1
> ```
> (Mac/Linux) ou `ipconfig` (Windows)

### 3. Acessar no celular
No navegador do celular, digite:

```
http://192.168.2.177:8080
```

ou

```
http://192.168.2.177:8080/
```

### 4. Se não funcionar

#### Verificar se o servidor está rodando
- Certifique-se de que o comando `npm run dev` está executando
- Você deve ver uma mensagem como: `Local: http://localhost:8080/`

#### Verificar firewall
- **Mac**: Vá em Preferências do Sistema > Segurança e Privacidade > Firewall
- Certifique-se de que o Terminal/Node está permitido

#### Verificar se estão na mesma rede
- Celular e computador devem estar conectados ao **mesmo Wi-Fi**
- Não use dados móveis no celular

#### Tentar outro dispositivo na mesma rede
- Teste primeiro com outro computador na mesma rede
- Se funcionar, o problema pode ser específico do celular

### 5. Acesso via QR Code (Opcional)
Você pode usar um gerador de QR Code online:
1. Acesse: https://www.qr-code-generator.com/
2. Cole a URL: `http://192.168.2.177:8080`
3. Escaneie o QR Code com o celular

## Problemas Comuns

### ❌ "Não é possível conectar"
- Verifique se o servidor está rodando
- Verifique se o IP está correto
- Verifique se estão na mesma rede Wi-Fi

### ❌ "Página não encontrada"
- Certifique-se de usar `http://` (não `https://`)
- Verifique se a porta é `:8080`

### ❌ "Conexão recusada"
- O firewall pode estar bloqueando
- Tente desabilitar temporariamente o firewall para testar

## Dica Extra
Para facilitar, você pode criar um bookmark no celular com a URL do app!

