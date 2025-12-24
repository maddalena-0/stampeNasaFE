import { defineConfig } from 'vite';
import { angular } from '@angular-devkit/vite-plugin-angular';

export default defineConfig({
  plugins: [angular()],
  resolve: {
    alias: {
      crypto: 'crypto-browserify'
    }
  }
});