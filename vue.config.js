const { defineConfig } = require('@vue/cli-service')

module.exports = defineConfig({
  transpileDependencies: true,
  
  devServer: {
    port: 3000, 
    
    proxy: {
      '/api': {
        target: 'http://localhost:8080', // 后端接口地址
        changeOrigin: true,
        pathRewrite: {
          '^/api': '' // 如果后端接口本身不带 /api，则需要去掉
        }
      }
    },

    client: {
      overlay: {
        errors: false,
        warnings: false 
      }
    },
  },

  lintOnSave: false
})