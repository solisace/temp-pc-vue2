/**
 * 防抖函数
 * @param {Function} fn - 需要防抖的函数
 * @param {number} delay - 延迟时间(毫秒)
 * @param {boolean} immediate - 是否立即执行
 * @returns {Function} 防抖处理后的函数
 */
export function debounce(fn, delay = 1000, immediate = false) {
  let timer = null
  let isInvoked = false
  
  const debounced = function(...args) {
    const context = this
    
    // 立即执行模式
    if (immediate && !isInvoked) {
      fn.apply(context, args)
      isInvoked = true
      return
    }
    
    // 清除之前的定时器
    if (timer) {
      clearTimeout(timer)
    }
    
    // 设置新的定时器
    timer = setTimeout(() => {
      // 非立即执行模式
      if (!immediate) {
        fn.apply(context, args)
      }
      timer = null
      isInvoked = false
    }, delay)
  }
  
  // 添加取消方法
  debounced.cancel = function() {
    if (timer) {
      clearTimeout(timer)
      timer = null
      isInvoked = false
    }
  }
  
  // 添加刷新方法（立即执行并重置计时器）
  debounced.flush = function(...args) {
    if (timer) {
      clearTimeout(timer)
      timer = null
    }
    fn.apply(this, args)
    isInvoked = false
  }
  
  return debounced
}

/**
 * 节流函数
 * @param {Function} fn - 需要节流的函数
 * @param {number} interval - 间隔时间(毫秒)
 * @param {Object} options - 配置选项
 * @param {boolean} options.leading - 是否立即执行第一次
 * @param {boolean} options.trailing - 是否执行最后一次
 * @returns {Function} 节流处理后的函数
 */
export function throttle(fn, interval = 1000, options = {}) {
  const { leading = true, trailing = true } = options
  let lastTime = 0
  let timer = null
  
  const throttled = function(...args) {
    const context = this
    const now = Date.now()
    
    // leading 控制是否立即执行第一次
    if (!lastTime && !leading) {
      lastTime = now
    }
    
    const remaining = interval - (now - lastTime)
    
    if (remaining <= 0) {
      if (timer) {
        clearTimeout(timer)
        timer = null
      }
      fn.apply(context, args)
      lastTime = now
    } else if (trailing && !timer) {
      // trailing 控制是否执行最后一次
      timer = setTimeout(() => {
        fn.apply(context, args)
        lastTime = leading ? Date.now() : 0
        timer = null
      }, remaining)
    }
  }
  
  // 添加取消方法
  throttled.cancel = function() {
    if (timer) {
      clearTimeout(timer)
      timer = null
    }
    lastTime = 0
  }
  
  // 添加刷新方法（立即执行）
  throttled.flush = function(...args) {
    if (timer) {
      clearTimeout(timer)
      timer = null
    }
    fn.apply(this, args)
    lastTime = Date.now()
  }
  
  return throttled
}

/**
 * 创建防抖指令配置
 * @param {Function} fn - 需要防抖的函数
 * @param {Object} options - 指令选项
 * @returns {Object} 防抖指令配置对象
 */
export function createDebounceDirective(fn, options = {}) {
  const { delay = 1000, immediate = false, event = 'click' } = options
  return {
    event,
    handler: debounce(fn, delay, immediate)
  }
}

/**
 * 创建节流指令配置
 * @param {Function} fn - 需要节流的函数
 * @param {Object} options - 指令选项
 * @returns {Object} 节流指令配置对象
 */
export function createThrottleDirective(fn, options = {}) {
  const { interval = 1000, leading = true, trailing = true, event = 'scroll' } = options
  return {
    event,
    handler: throttle(fn, interval, { leading, trailing })
  }
}

export default {
  debounce,
  throttle,
  createDebounceDirective,
  createThrottleDirective
}