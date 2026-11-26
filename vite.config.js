import { defineConfig } from 'vite';
import { resolve } from 'path';

function stripStylesheetCrossorigin() {
  return {
    name: 'strip-stylesheet-crossorigin',
    enforce: 'post',
    transformIndexHtml(html) {
      return html.replace(/<link rel="stylesheet" crossorigin /g, '<link rel="stylesheet" ');
    },
  };
}

export default defineConfig({
  base: './',
  root: resolve(__dirname, 'src'),
  publicDir: resolve(__dirname, 'public'),
  plugins: [stripStylesheetCrossorigin()],
  server: {
    port: 5173,
    strictPort: false,
    proxy: {
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true,
      },
    },
  },
  build: {
    outDir: resolve(__dirname, 'dist'),
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'src/index.html'),
        login: resolve(__dirname, 'src/login.html'),
        register: resolve(__dirname, 'src/register.html'),
        dashboard: resolve(__dirname, 'src/pages/dashboard.html'),
        doctors: resolve(__dirname, 'src/pages/doctors.html'),
        appointments: resolve(__dirname, 'src/pages/appointments.html'),
        consultation: resolve(__dirname, 'src/pages/consultation.html'),
        medicalRecords: resolve(__dirname, 'src/pages/medical-records.html'),
        prescriptions: resolve(__dirname, 'src/pages/prescriptions.html'),
        healthTracker: resolve(__dirname, 'src/pages/health-tracker.html'),
        profile: resolve(__dirname, 'src/pages/profile.html'),
      },
    },
  },
});
