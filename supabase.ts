import { createClient } from '@supabase/supabase-js';

// Tokens do Supabase
const SUPABASE_URL = 'https://wkbbjoyygaoeuczlkryi.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndrYmJqb3l5Z2FvZXVjemxrcnlpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njc2NDExMDMsImV4cCI6MjA4MzIxNzEwM30.SY6E_bwUqYBpPZmcAgiVdBi9Db7WJgotG6gU97-OAcM';
const SUPABASE_SERVICE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndrYmJqb3l5Z2FvZXVjemxrcnlpIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2NzY0MTEwMywiZXhwIjoyMDgzMjE3MTAzfQ.58kVQsWpbP455FgazkZwSDODIbev_L66-QsUCKct3Jk';

// Cliente público (para operações do usuário)
export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Cliente de serviço (para operações administrativas - usar apenas no servidor/admin)
export const supabaseAdmin = createClient(SUPABASE_URL, SUPABASE_SERVICE_KEY, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
});

