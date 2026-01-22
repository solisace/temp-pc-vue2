import { 
  vDebounce, 
  vThrottle, 
  vDebounceAdvance, 
  vThrottleOrDebounce 
} from './debounce'

/**
 * 防抖节流指令插件
 */
const DebounceDirectivesPlugin = {
  install(Vue, options = {}) {
    // 配置默认参数
    const defaultConfig = {
      debounceDelay: 1000,
      throttleInterval: 1000,
      prefix: ''
    }
    
    const config = { ...defaultConfig, ...options }
    const { prefix } = config
    
    // 注册指令 (Vue 2 直接使用 Vue.directive)
    Vue.directive(`${prefix}debounce`, vDebounce)
    Vue.directive(`${prefix}throttle`, vThrottle)
    Vue.directive(`${prefix}debounce-advance`, vDebounceAdvance)
    Vue.directive(`${prefix}throttle-or-debounce`, vThrottleOrDebounce)
    
    // 提供全局方法 (Vue 2 使用 Vue.prototype)
    Vue.prototype.$debounceDirectives = {
      config,
      getDirectiveConfig(element, directiveName) {
        if (!element || !element[`_${directiveName}Data`]) return null
        return element[`_${directiveName}Data`]
      },
      cancel(element, directiveName) {
        const data = this.getDirectiveConfig(element, directiveName)
        if (data && data.handler && data.handler.cancel) {
          data.handler.cancel()
        }
      },
      flush(element, directiveName) {
        const data = this.getDirectiveConfig(element, directiveName)
        if (data && data.handler && data.handler.flush) {
          data.handler.flush()
        }
      }
    }
  }
}

// 导出所有指令
export {
  vDebounce,
  vThrottle,
  vDebounceAdvance,
  vThrottleOrDebounce
}

export default DebounceDirectivesPlugin