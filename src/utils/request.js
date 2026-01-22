import axios from 'axios'
import { Message } from 'element-ui'
import router from '@/router'

const baseURL = process.env.NODE_ENV === 'production' ? '/' : '/api'

const service = axios.create({
  baseURL: baseURL,
  // timeout: 10000, // 请求超时时间
  headers: {
    'Content-Type': 'application/json;charset=utf-8'
  }
})


service.interceptors.request.use(
  config => {
    // 可以在这里注入 Token
    const token = sessionStorage.getItem('token')
    if (token) {
      config.headers['Authorization'] = 'Bearer ' + token
    }
    return config
  },
  error => {
    console.error('请求发起失败:', error)
    return Promise.reject(error)
  }
)


service.interceptors.response.use(
  response => {
    // 检查响应类型（处理文件下载等特殊情况）
    if (response.config.responseType === 'blob' || response.config.responseType === 'arraybuffer') {
      return response
    }

    const res = response.data

    // 如果后端定义了统一的响应格式 (例如 { success: true, data: {}, msg: "" })
    if (res.success !== undefined) {
      if (res.success) {
        return res.data || res // 返回核心数据
      } else {
        // 业务逻辑错误处理
        Message.error(res.msg || '操作失败')
        return Promise.reject(new Error(res.msg || '操作失败'))
      }
    }
    
    // 如果没有统一格式，直接返回整个 data
    return res
  },
  error => {
    console.warn('网络请求拦截:', error) // 打印在控制台
    
    let message = error.message
    if (error.response) {
      const status = error.response.status
      switch (status) {
        case 401:
          message = '未授权，请重新登录'
          // 可以在这里触发退出登录逻辑
          sessionStorage.removeItem('token')
          router.push('/login')
          break
        case 403:
          message = '拒绝访问 (403)'
          break
        case 404:
          message = `请求地址不存在: ${error.config.url}`
          break
        case 500:
          message = '服务器内部错误 (500)'
          break
        default:
          message = `网络异常 (状态码:${status})`
      }
    } else if (message.includes('timeout')) {
      message = '请求超时，请检查网络'
    } else if (message.includes('Network Error')) {
      message = '服务器连接失败'
    }

    // 使用 Element UI 的 Message 弹出友好提示，而不是让浏览器抛出异常
    Message({
      message: message,
      type: 'error',
      duration: 5 * 1000
    })

    return Promise.reject(error)
  }
)


// 封装请求方法集合
export const request = {
  // GET请求
  get(url, params = {}) {
    return service.get(url, {
      params
    })
  },

  // POST请求
  post(url, data = {}) {
    return service.post(url, data)
  },

  // PUT请求
  put(url, data = {}) {
    return service.put(url, data)
  },

  // DELETE请求
  delete(url, params = {}) {
    return service.delete(url, {
      params
    })
  },
}

export default service