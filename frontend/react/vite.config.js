import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

// https://vitejs.dev/config/
export default defineConfig(({ command, mode }) => {
  // Load environment variables
  const env = loadEnv(mode, process.cwd(), '');
  const isProd = mode === 'production';

  return {
    plugins: [react()],
    server: {
      port: 3000,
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
          target: isProd ? (env.VITE_API_URL || 'https://api.audify-ai.com') : 'http://127.0.0.1:5000',
          changeOrigin: true,
          secure: isProd, // Use secure in production
          ws: true,  // Support WebSockets
          configure: (proxy, _options) => {
            proxy.on('error', (err, _req, _res) => {
              console.log('proxy error', err);
            });
            // Only log requests in development
            if (!isProd) {
              proxy.on('proxyReq', (proxyReq, req, _res) => {
                console.log('Sending Request:', req.method, req.url);
              });
              proxy.on('proxyRes', (proxyRes, req, _res) => {
                console.log('Received Response:', proxyRes.statusCode, req.url);
              });
            }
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
      sourcemap: !isProd, // Only generate sourcemaps in development
      emptyOutDir: true,
      // Production optimizations
      minify: isProd ? 'terser' : false,
      terserOptions: isProd ? {
        compress: {
          drop_console: true, // Remove console.logs in production
          drop_debugger: true
        }
      } : undefined,
      rollupOptions: {
        output: {
          manualChunks: isProd ? {
            'react-vendor': ['react', 'react-dom', 'react-router-dom'],
            'chart-vendor': ['chart.js', 'react-chartjs-2'],
            'ui-vendor': ['styled-components', 'react-icons']
          } : undefined
        }
      }
    },
  };
});