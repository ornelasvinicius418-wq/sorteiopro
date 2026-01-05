// Script para criar tabelas usando a API REST do Supabase
// Execute: node scripts/create-tables.js

const SUPABASE_URL = 'https://wkbbjoyygaoeuczlkryi.supabase.co';
const SUPABASE_SERVICE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndrYmJqb3l5Z2FvZXVjemxrcnlpIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2NzY0MTEwMywiZXhwIjoyMDgzMjE3MTAzfQ.58kVQsWpbP455FgazkZwSDODIbev_L66-QsUCKct3Jk';

const fs = require('fs');
const path = require('path');

async function createTables() {
  try {
    console.log('🔌 Conectando ao Supabase...');
    
    // Ler o arquivo SQL
    const sqlPath = path.join(__dirname, '..', 'supabase-schema.sql');
    const sql = fs.readFileSync(sqlPath, 'utf-8');
    
    // Dividir em comandos individuais
    const commands = sql
      .split(';')
      .map(cmd => cmd.trim())
      .filter(cmd => cmd.length > 0 && !cmd.startsWith('--') && !cmd.toLowerCase().includes('create policy') && !cmd.toLowerCase().includes('drop policy'));
    
    console.log(`📝 Encontrados ${commands.length} comandos SQL para executar...`);
    console.log('\n⚠️  O Supabase não permite executar SQL arbitrário via API por segurança.');
    console.log('📋 Por favor, execute o SQL manualmente no dashboard:');
    console.log('\n1. Acesse: https://supabase.com/dashboard/project/wkbbjoyygaoeuczlkryi');
    console.log('2. Vá em "SQL Editor"');
    console.log('3. Clique em "New query"');
    console.log('4. Cole o conteúdo do arquivo: supabase-schema.sql');
    console.log('5. Clique em "Run" (ou Ctrl+Enter)');
    console.log('\n📄 Arquivo SQL: supabase-schema.sql');
    
  } catch (error) {
    console.error('❌ Erro:', error.message);
    console.log('\n📋 Execute o SQL manualmente no dashboard do Supabase.');
  }
}

createTables();

