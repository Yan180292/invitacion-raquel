import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/invitacion-raquel/', // <-- Agrega el nombre exacto de tu repositorio aquí
})