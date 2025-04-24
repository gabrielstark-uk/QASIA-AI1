import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5000,
    host: '0.0.0.0', // Listen on all addresses
    strictPort: true, // Fail if port is in use
    cors: true, // Enable CORS
    
    // Add specific Replit host
    allowedHosts: [
      'all',
      '24f450ef-5749-4eb6-9918-d6e7a6b79d30-00-1xfhkuj1w6ej3.kirk.replit.dev'
    ],
    
    // For Replit, don't check hosts
    hmr: {
      clientPort: 443, // Use the HTTPS port
      path: "hmr/", // Use a subpath for HMR
    },
    
    // Don't verify hostname for Replit
    headers: {
      'Access-Control-Allow-Origin': '*',
    },
    
    // Required for Replit
    watch: {
      usePolling: true,
      interval: 1000,
    },
    
    // Disable host checking for Replit
    origin: '*',
    
    // Proxy API requests to the Flask backend
    proxy: {
      '/api': {
        target: 'http://localhost:5001',  // Using localhost for proxy
        changeOrigin: true,
        secure: false,
        ws: true,  // Support WebSockets
        configure: (proxy, _options) => {
          proxy.on('error', (err, _req, _res) => {
            console.log('proxy error', err);
          });
          proxy.on('proxyReq', (proxyReq, req, _res) => {
            console.log('Sending Request:', req.method, req.url);
          });
          proxy.on('proxyRes', (proxyRes, req, _res) => {
            console.log('Received Response:', proxyRes.statusCode, req.url);
          });
        },
      },
    },
  },
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
    },
  },
  build: {
    outDir: 'dist',
    sourcemap: true,
    emptyOutDir: true,
  },
});