// Supabase の「Project Settings → API」にある値を貼り付けてください。
// anon (public) キーは公開しても構いません（データはDB側のルールで守られます）。
// service_role キーは絶対にここへ書かないでください。
window.CHECKLIST_CONFIG = {
  SUPABASE_URL: "",
  SUPABASE_ANON_KEY: "",
  // ユーザー名から内部用の疑似メールアドレスを作るためのドメイン（実際にメールは送られません）
  EMAIL_DOMAIN: "users.checklist.example.com"
};
