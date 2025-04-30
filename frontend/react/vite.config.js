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
    base: '/', // Set the base URL to root
    server: {
      port: 3000,
      host: '0.0.0.0', // Listen on all addresses
      strictPort: false, // Don't fail if port is in use
      cors: true, // Enable CORS
      
      // Allow all hosts for Replit - use an array of specific hosts plus .replit.dev domains
      allowedHosts: [
        'all', 
        '24f450ef-5749-4eb6-9918-d6e7a6b79d30-00-1xfhkuj1w6ej3.kirk.replit.dev',
        '*.replit.dev',
        '*.repl.co',
        'localhost',
        '127.0.0.1',
      ],
      
      // For Replit, don't check hosts
      hmr: {
        clientPort: 3000, // Use the server port
        host: '0.0.0.0',
        protocol: 'ws',
      },
      
      // Headers to ensure proper content type
      headers: {
        'Access-Control-Allow-Origin': '*',
        'X-Content-Type-Options': 'nosniff',
      },
      
      // Required for Replit
      watch: {
        usePolling: true,
        interval: 1000,
      },
      
      // Proxy API requests to the Flask backend
      proxy: {
        '/api': {
          target: 'http://localhost:5000',
          changeOrigin: true,
          secure: false,
          ws: true,  // Support WebSockets
          rewrite: (path) => path.replace(/^\/api/, '/api'),
          configure: (proxy, _options) => {
            proxy.on('error', (err, _req, _res) => {
              console.log('proxy error', err);
            });
            // Log all requests for debugging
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
          manualChunks: {
            'react-vendor': ['react', 'react-dom', 'react-router-dom'],
            'ui-vendor': ['styled-components'],
            'icons-vendor': ['react-icons/bs', 'react-icons/fa', 'react-icons/fi']
          }
        }
      }
    },
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-router-dom', 'styled-components']
    },
    preview: {
      port: 3000,
      host: '0.0.0.0',
      strictPort: false,
    },
  };
});