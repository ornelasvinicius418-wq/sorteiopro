# Configuração do Banco de Dados Supabase

## 📋 Passo a Passo para Criar as Tabelas

### Opção 1: Via Dashboard (Recomendado)

1. **Acesse o Dashboard do Supabase:**
   - URL: https://supabase.com/dashboard/project/wkbbjoyygaoeuczlkryi
   - Ou acesse https://supabase.com/dashboard e selecione seu projeto

2. **Abra o SQL Editor:**
   - No menu lateral, clique em "SQL Editor"
   - Clique em "New query"

3. **Execute o SQL:**
   - Abra o arquivo `supabase-schema.sql` na raiz do projeto
   - Copie todo o conteúdo
   - Cole no SQL Editor
   - Clique em "Run" (ou pressione Ctrl+Enter / Cmd+Enter)

4. **Verifique as Tabelas:**
   - Vá em "Table Editor" no menu lateral
   - Você deve ver as seguintes tabelas:
     - `raffle_participants`
     - `winners`
     - `chat_messages`
     - `live_settings`
     - `scheduled_comments`
     - `raffle_form_config`

### Opção 2: Via Supabase CLI (Avançado)

Se você tem o Supabase CLI instalado:

```bash
# Instalar Supabase CLI (se não tiver)
npm install -g supabase

# Fazer login
supabase login

# Vincular ao projeto
supabase link --project-ref wkbbjoyygaoeuczlkryi

# Executar o SQL
supabase db execute -f supabase-schema.sql
```

## ✅ Verificar Conexão

Após criar as tabelas, você pode verificar a conexão executando:

```bash
npm run setup-db
```

O script irá verificar se as tabelas foram criadas corretamente.

## 🔐 Segurança

- **Chave Anônima (ANON_KEY)**: Usada no cliente para operações públicas (leitura, inserção de participantes e mensagens)
- **Chave de Serviço (SERVICE_KEY)**: Usada apenas no servidor/admin para operações administrativas

⚠️ **IMPORTANTE**: Nunca exponha a SERVICE_KEY no código do cliente!

## 📊 Estrutura das Tabelas

### `raffle_participants`
- Armazena os participantes do sorteio
- Campos: id, name, phone, cpf, telephone, created_at

### `winners`
- Armazena os ganhadores do sorteio
- Campos: id, participant_id, name, phone, cpf, telephone, raffle_date

### `chat_messages`
- Armazena as mensagens do chat
- Campos: id, username, message, message_type, winner_data, created_at

### `live_settings`
- Configurações da live
- Campos: id, user_name, video_url, viewer_count, is_live, start_time

### `scheduled_comments`
- Comentários agendados para envio automático
- Campos: id, username, message, scheduled_time, sent, created_at

### `raffle_form_config`
- Configuração do formulário de sorteio
- Campos: id, image, title, emoji, description, button_text, etc.

## 🔄 Próximos Passos

Após criar as tabelas, o próximo passo é integrar o Supabase no código da aplicação para substituir o localStorage.

