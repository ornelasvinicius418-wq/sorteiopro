#!/bin/bash

echo "🔍 DIAGNÓSTICO DE ACESSO DO APP"
echo "================================"
echo ""

# Verificar IP
echo "📱 IP do seu computador:"
IP=$(ifconfig | grep -A 1 "inet " | grep -v "127.0.0.1" | grep "inet " | awk '{print $2}' | head -1)
echo "   $IP"
echo ""

# Verificar se servidor está rodando
echo "🖥️  Status do servidor:"
if lsof -ti:8080 > /dev/null 2>&1; then
    echo "   ✅ Servidor está rodando na porta 8080"
    PID=$(lsof -ti:8080 | head -1)
    echo "   PID: $PID"
else
    echo "   ❌ Servidor NÃO está rodando"
    echo "   Execute: npm run dev"
fi
echo ""

# Verificar se porta está escutando
echo "🔌 Status da porta 8080:"
if netstat -an | grep -q "\.8080.*LISTEN"; then
    echo "   ✅ Porta 8080 está em LISTEN"
    netstat -an | grep "\.8080.*LISTEN"
else
    echo "   ❌ Porta 8080 NÃO está escutando"
fi
echo ""

# URL para acessar
echo "🌐 URL para acessar no celular:"
echo "   http://$IP:8080"
echo ""

# Verificar firewall
echo "🔥 Status do Firewall:"
FW_STATUS=$(/usr/libexec/ApplicationFirewall/socketfilterfw --getglobalstate 2>/dev/null | grep -i "enabled" || echo "Desabilitado")
echo "   $FW_STATUS"
echo ""

echo "📋 CHECKLIST:"
echo "   [ ] Celular e computador estão na mesma rede Wi-Fi?"
echo "   [ ] Servidor está rodando? (npm run dev)"
echo "   [ ] Você está usando http:// (não https://)?"
echo "   [ ] Você está usando a porta :8080?"
echo "   [ ] Firewall não está bloqueando?"
echo ""

echo "💡 DICA: Se ainda não funcionar, tente:"
echo "   1. Reiniciar o servidor (Ctrl+C e depois npm run dev)"
echo "   2. Desabilitar temporariamente o firewall para testar"
echo "   3. Verificar se o celular está na mesma rede Wi-Fi"
echo "   4. Tentar acessar de outro dispositivo na mesma rede primeiro"
echo ""

