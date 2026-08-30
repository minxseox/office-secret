import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    open: true, // npm run dev 시 기본 브라우저(Chrome)로 자동 실행
    port: 5173,
  },
});
