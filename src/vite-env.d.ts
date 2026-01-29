
interface ImportMetaEnv {
  readonly VITE_API_BASE_URL: string;
  // Tambahkan environment variables lain di sini jika diperlukan
  // readonly VITE_APP_TITLE: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
