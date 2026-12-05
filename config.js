// Configuração do Supabase (projeto organograma-picaps da conta de Fernanda Machiner).
// A chave anon é pública por natureza: quem protege os dados são as regras de acesso (RLS) do banco.
// Com os dois campos vazios, a aplicação roda em MODO DEMONSTRAÇÃO, com os dados de data/seed.js.
window.APP_CONFIG = {
  SUPABASE_URL: 'https://cetnuuauhdcsokwtoubc.supabase.co',
  // true: sem login; qualquer pessoa com o link vê e edita.
  ACESSO_LIVRE: true,
  SUPABASE_ANON_KEY: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNldG51dWF1aGRjc29rd3RvdWJjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY0MzUyMzQsImV4cCI6MjExMjAxMTIzNH0.Gms78wf3si5G0oQZh1Q8qiG0yCBvBSjRPl2W1Tg6U0g',
};
