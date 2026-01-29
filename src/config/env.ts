export const env = {
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || 'https://forum-api.dicoding.dev/v1',
} as const;

// Validasi env variables saat development
if (import.meta.env.DEV) {
  if (!import.meta.env.VITE_API_BASE_URL) {
    console.warn('⚠️ VITE_API_BASE_URL tidak didefinisikan di file .env');
  }
}
