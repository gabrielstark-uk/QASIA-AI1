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
      port: 5000,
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
        clientPort: 5000, // Use the server port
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
        '/api/street': {
          target: 'http://localhost:5006',
          changeOrigin: true,
          secure: false,
          ws: true,
          rewrite: (path) => path.replace(/^\/api/, '/api'),
          configure: (proxy, _options) => {
            proxy.on('error', (err, _req, _res) => {
              // Silent error handling for street view
            });
          },
        },
        '/api/satellite': {
          target: 'http://localhost:5005',
          changeOrigin: true,
          secure: false,
          ws: true,
          rewrite: (path) => path.replace(/^\/api/, '/api'),
          configure: (proxy, _options) => {
            proxy.on('error', (err, _req, _res) => {
              // Silent error handling for satellite
            });
          },
        },
        '/api': {
          target: 'http://localhost:5002',
          changeOrigin: true,
          secure: false,
          ws: true,  // Support WebSockets
          rewrite: (path) => path.replace(/^\/api/, '/api'),
          configure: (proxy, _options) => {
            proxy.on('error', (err, _req, _res) => {
              // Silent error handling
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
      sourcemap: false, // Disable sourcemaps in all builds to reduce size
      emptyOutDir: true,
      // Production optimizations
      minify: 'terser', // Always use terser for minification
      target: 'es2018', // Target older browsers for better compatibility
      cssMinify: true, // Ensure CSS is minified
      reportCompressedSize: false, // Skip reporting compressed size for faster builds
      chunkSizeWarningLimit: 1000, // Increase warning limit to avoid noise
      
      // Advanced terser options to maximize compression
      terserOptions: {
        compress: {
          drop_console: isProd, // Remove console.logs in production
          drop_debugger: isProd,
          pure_funcs: isProd ? ['console.log', 'console.debug', 'console.info'] : [],
          passes: 2, // Multiple compression passes
          ecma: 2018,
          unsafe: true, // Allow unsafe optimizations
          keep_fargs: false // Remove unused function arguments
        },
        mangle: {
          properties: false // Don't mangle property names to avoid breaking code
        },
        format: {
          comments: false // Remove comments
        }
      },
      
      // Optimize rollup options for smaller bundles
      rollupOptions: {
        output: {
          manualChunks: {
            'react-vendor': ['react', 'react-dom'],
            'router-vendor': ['react-router-dom'],
            'ui-vendor': ['styled-components'],
            'icons-bs': ['react-icons/bs'],
            'icons-fa': ['react-icons/fa'],
            'icons-fi': ['react-icons/fi'],
            'chart': ['chart.js', 'react-chartjs-2']
          },
          entryFileNames: 'assets/[name]-[hash].js',
          chunkFileNames: 'assets/[name]-[hash].js',
          assetFileNames: 'assets/[name]-[hash].[ext]'
        }
      }
    },
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-router-dom', 'styled-components']
    },
    preview: {
      port: 5000,
      host: '0.0.0.0',
      strictPort: false,
    },
  };
});