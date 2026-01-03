import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'

export default defineConfig({
  // base: '/static/',
    plugins: [
      vue({
        devTools: false // 关闭 Vue DevTools 注入
      })
    ],
    //设定默认submit网址
    server: {
      proxy: {
        '/api': {
          target: 'http://127.0.0.1:8000',  // Django 后端地址
          // target:'http://211.71.76.193:5018',
          changeOrigin: true,
          rewrite: path => path.replace(/^\/api/, '/api')
        }
      }
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src') // 确保路径正确
      }
    }

})
