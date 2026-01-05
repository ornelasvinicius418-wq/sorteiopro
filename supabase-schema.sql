-- Schema SQL para criar as tabelas no Supabase
-- Execute este SQL no SQL Editor do Supabase

-- Tabela de participantes do sorteio
CREATE TABLE IF NOT EXISTS raffle_participants (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  cpf TEXT,
  telephone TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabela de ganhadores
CREATE TABLE IF NOT EXISTS winners (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  participant_id UUID REFERENCES raffle_participants(id),
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  cpf TEXT,
  telephone TEXT,
  raffle_date TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabela de mensagens do chat
CREATE TABLE IF NOT EXISTS chat_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  username TEXT NOT NULL,
  message TEXT NOT NULL,
  message_type TEXT NOT NULL DEFAULT 'normal', -- 'normal', 'sorteio', 'interacao', 'winner'
  winner_data JSONB, -- Para armazenar dados do ganhador quando type = 'winner'
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabela de configurações da live
CREATE TABLE IF NOT EXISTS live_settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_name TEXT DEFAULT 'Visitante',
  video_url TEXT,
  viewer_count INTEGER DEFAULT 0,
  is_live BOOLEAN DEFAULT false,
  start_time TIMESTAMP WITH TIME ZONE,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(id)
);

-- Tabela de comentários agendados
CREATE TABLE IF NOT EXISTS scheduled_comments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  username TEXT NOT NULL,
  message TEXT NOT NULL,
  scheduled_time INTEGER NOT NULL, -- Tempo em segundos desde o início da live
  sent BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabela de configuração do formulário
CREATE TABLE IF NOT EXISTS raffle_form_config (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  image TEXT,
  title TEXT NOT NULL,
  emoji TEXT,
  description TEXT NOT NULL,
  button_text TEXT NOT NULL,
  floating_button_text TEXT NOT NULL,
  success_title TEXT NOT NULL,
  success_message TEXT NOT NULL,
  consent_text TEXT,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(id)
);

-- Índices para melhor performance
CREATE INDEX IF NOT EXISTS idx_raffle_participants_created_at ON raffle_participants(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_winners_raffle_date ON winners(raffle_date DESC);
CREATE INDEX IF NOT EXISTS idx_chat_messages_created_at ON chat_messages(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_scheduled_comments_scheduled_time ON scheduled_comments(scheduled_time);

-- RLS (Row Level Security) - Permitir leitura pública, escrita apenas com autenticação
ALTER TABLE raffle_participants ENABLE ROW LEVEL SECURITY;
ALTER TABLE winners ENABLE ROW LEVEL SECURITY;
ALTER TABLE chat_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE live_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE scheduled_comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE raffle_form_config ENABLE ROW LEVEL SECURITY;

-- Políticas RLS - Permitir leitura pública
CREATE POLICY "Allow public read access" ON raffle_participants FOR SELECT USING (true);
CREATE POLICY "Allow public read access" ON winners FOR SELECT USING (true);
CREATE POLICY "Allow public read access" ON chat_messages FOR SELECT USING (true);
CREATE POLICY "Allow public read access" ON live_settings FOR SELECT USING (true);
CREATE POLICY "Allow public read access" ON scheduled_comments FOR SELECT USING (true);
CREATE POLICY "Allow public read access" ON raffle_form_config FOR SELECT USING (true);

-- Políticas RLS - Permitir inserção pública (para participantes e mensagens)
CREATE POLICY "Allow public insert" ON raffle_participants FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public insert" ON chat_messages FOR INSERT WITH CHECK (true);

-- Políticas RLS - Permitir atualização pública apenas para live_settings
CREATE POLICY "Allow public update" ON live_settings FOR UPDATE USING (true);

-- Nota: Para operações administrativas (inserir ganhadores, atualizar configurações, etc),
-- use o cliente admin (supabaseAdmin) que usa a service_role key

