import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://wkbbjoyygaoeuczlkryi.supabase.co';
const SUPABASE_SERVICE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndrYmJqb3l5Z2FvZXVjemxrcnlpIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2NzY0MTEwMywiZXhwIjoyMDgzMjE3MTAzfQ.58kVQsWpbP455FgazkZwSDODIbev_L66-QsUCKct3Jk';

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_KEY, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
});

async function setupDatabase() {
  try {
    console.log('🔌 Conectando ao Supabase...');
    
    // Testar conexão
    const { data, error } = await supabase.from('raffle_participants').select('count').limit(1);
    
    if (error && error.code === '42P01') {
      // Tabela não existe
      console.log('⚠️  Tabelas não encontradas. Execute o SQL manualmente.');
    } else if (error) {
      console.log('⚠️  Erro ao conectar:', error.message);
    } else {
      console.log('✅ Conexão estabelecida com sucesso!');
      console.log('✅ Tabelas já existem no banco de dados.');
      return;
    }

    console.log('\n📋 Para criar as tabelas, execute o SQL no dashboard do Supabase:');
    console.log('\n1. Acesse: https://supabase.com/dashboard/project/wkbbjoyygaoeuczlkryi');
    console.log('2. Vá em "SQL Editor" no menu lateral');
    console.log('3. Clique em "New query"');
    console.log('4. Cole o conteúdo do arquivo: supabase-schema.sql');
    console.log('5. Clique em "Run" para executar');
    console.log('\n📄 O arquivo supabase-schema.sql está na raiz do projeto.');
    
  } catch (error) {
    console.error('❌ Erro:', error);
    console.log('\n📋 Execute o SQL manualmente no dashboard do Supabase.');
  }
}

setupDatabase();
