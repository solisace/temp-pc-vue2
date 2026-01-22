import { debounce, throttle } from '@/utils/debounce'

/**
 * 防抖指令
 * 使用方式:
 * 1. v-debounce:事件名.修饰符="处理函数"
 * 2. v-debounce="{ handler: 处理函数, delay: 延迟时间, immediate: 是否立即执行 }"
 * 
 * 示例:
 * v-debounce:click.1000="handleClick"
 * v-debounce:click.1000.immediate="handleClick"
 * v-debounce:input.1000="handleInput"
 * v-debounce="{ handler: handleClick, delay: 1000, event: 'click' }"
 */
export const vDebounce = {
  beforeMount(el, binding) {
    const { arg: eventName = 'click', modifiers, value } = binding
    
    let handler, delay = 1000, immediate = false
    
    // 解析绑定值
    if (typeof value === 'function') {
      // 简单用法: v-debounce:click="handleClick"
      handler = value
      
      // 从修饰符中提取延迟时间
      const delayModifier = Object.keys(modifiers).find(key => !isNaN(key))
      if (delayModifier) {
        delay = parseInt(delayModifier)
      }
      
      // 检查是否立即执行
      immediate = modifiers.immediate || false
    } else if (value && typeof value === 'object') {
      // 对象用法: v-debounce="{ handler: handleClick, delay: 1000 }"
      handler = value.handler
      delay = value.delay || 1000
      immediate = value.immediate || false
      eventName = value.event || eventName
    } else {
      console.warn('v-debounce 指令需要有效的处理函数')
      return
    }
    
    if (typeof handler !== 'function') {
      console.warn('v-debounce 指令的 handler 必须是一个函数')
      return
    }
    
    // 创建防抖函数
    const debouncedHandler = debounce(handler, delay, immediate)
    
    // 存储到元素上以便后续操作
    el._debounceData = {
      eventName,
      handler: debouncedHandler,
      originalHandler: handler,
      delay,
      immediate
    }
    
    // 绑定事件
    el.addEventListener(eventName, debouncedHandler)
  },
  
  updated(el, binding) {
    const { arg: eventName = 'click', modifiers, value } = binding
    const oldData = el._debounceData
    
    let handler, delay = 1000, immediate = false
    
    // 解析新的绑定值
    if (typeof value === 'function') {
      handler = value
      const delayModifier = Object.keys(modifiers).find(key => !isNaN(key))
      if (delayModifier) {
        delay = parseInt(delayModifier)
      }
      immediate = modifiers.immediate || false
    } else if (value && typeof value === 'object') {
      handler = value.handler
      delay = value.delay || 1000
      immediate = value.immediate || false
      eventName = value.event || eventName
    }
    
    // 检查是否需要更新（handler 变化或配置变化）
    if (
      oldData &&
      (
        oldData.originalHandler !== handler ||
        oldData.delay !== delay ||
        oldData.immediate !== immediate ||
        oldData.eventName !== eventName
      )
    ) {
      // 移除旧的事件监听
      el.removeEventListener(oldData.eventName, oldData.handler)
      
      // 创建新的防抖函数
      const debouncedHandler = debounce(handler, delay, immediate)
      
      // 更新存储
      el._debounceData = {
        eventName,
        handler: debouncedHandler,
        originalHandler: handler,
        delay,
        immediate
      }
      
      // 绑定新的事件
      el.addEventListener(eventName, debouncedHandler)
    }
  },
  
  beforeUnmount(el) {
    const data = el._debounceData
    if (data && data.handler && data.eventName) {
      // 取消防抖函数
      if (data.handler.cancel) {
        data.handler.cancel()
      }
      
      // 移除事件监听
      el.removeEventListener(data.eventName, data.handler)
      delete el._debounceData
    }
  }
}

/**
 * 节流指令
 * 使用方式:
 * 1. v-throttle:事件名.修饰符="处理函数"
 * 2. v-throttle="{ handler: 处理函数, interval: 间隔时间, leading: 是否立即执行, trailing: 是否执行最后一次 }"
 * 
 * 示例:
 * v-throttle:scroll.1000="handleScroll"
 * v-throttle:scroll.1000.no-leading="handleScroll" (不立即执行第一次)
 * v-throttle:resize.1000="handleResize"
 * v-throttle="{ handler: handleScroll, interval: 1000, leading: false }"
 */
export const vThrottle = {
  beforeMount(el, binding) {
    const { arg: eventName = 'scroll', modifiers, value } = binding
    
    let handler, interval = 1000, leading = true, trailing = true
    
    // 解析绑定值
    if (typeof value === 'function') {
      // 简单用法: v-throttle:scroll="handleScroll"
      handler = value
      
      // 从修饰符中提取间隔时间
      const intervalModifier = Object.keys(modifiers).find(key => !isNaN(key))
      if (intervalModifier) {
        interval = parseInt(intervalModifier)
      }
      
      // 检查是否立即执行
      leading = modifiers['no-leading'] ? false : true
      trailing = modifiers['no-trailing'] ? false : true
    } else if (value && typeof value === 'object') {
      // 对象用法
      handler = value.handler
      interval = value.interval || 1000
      leading = value.leading !== undefined ? value.leading : true
      trailing = value.trailing !== undefined ? value.trailing : true
      eventName = value.event || eventName
    } else {
      console.warn('v-throttle 指令需要有效的处理函数')
      return
    }
    
    if (typeof handler !== 'function') {
      console.warn('v-throttle 指令的 handler 必须是一个函数')
      return
    }
    
    // 创建节流函数
    const throttledHandler = throttle(handler, interval, { leading, trailing })
    
    // 存储到元素上
    el._throttleData = {
      eventName,
      handler: throttledHandler,
      originalHandler: handler,
      interval,
      leading,
      trailing
    }
    
    // 绑定事件
    el.addEventListener(eventName, throttledHandler)
  },
  
  updated(el, binding) {
    const { arg: eventName = 'scroll', modifiers, value } = binding
    const oldData = el._throttleData
    
    let handler, interval = 1000, leading = true, trailing = true
    
    // 解析新的绑定值
    if (typeof value === 'function') {
      handler = value
      const intervalModifier = Object.keys(modifiers).find(key => !isNaN(key))
      if (intervalModifier) {
        interval = parseInt(intervalModifier)
      }
      leading = modifiers['no-leading'] ? false : true
      trailing = modifiers['no-trailing'] ? false : true
    } else if (value && typeof value === 'object') {
      handler = value.handler
      interval = value.interval || 1000
      leading = value.leading !== undefined ? value.leading : true
      trailing = value.trailing !== undefined ? value.trailing : true
      eventName = value.event || eventName
    }
    
    // 检查是否需要更新
    if (
      oldData &&
      (
        oldData.originalHandler !== handler ||
        oldData.interval !== interval ||
        oldData.leading !== leading ||
        oldData.trailing !== trailing ||
        oldData.eventName !== eventName
      )
    ) {
      // 移除旧的事件监听
      el.removeEventListener(oldData.eventName, oldData.handler)
      
      // 创建新的节流函数
      const throttledHandler = throttle(handler, interval, { leading, trailing })
      
      // 更新存储
      el._throttleData = {
        eventName,
        handler: throttledHandler,
        originalHandler: handler,
        interval,
        leading,
        trailing
      }
      
      // 绑定新的事件
      el.addEventListener(eventName, throttledHandler)
    }
  },
  
  beforeUnmount(el) {
    const data = el._throttleData
    if (data && data.handler && data.eventName) {
      // 取消节流函数
      if (data.handler.cancel) {
        data.handler.cancel()
      }
      
      // 移除事件监听
      el.removeEventListener(data.eventName, data.handler)
      delete el._throttleData
    }
  }
}

/**
 * 高级防抖指令（支持多个事件）
 * 使用方式: v-debounce-advance="配置对象"
 * 配置对象格式: {
 *   events: ['click', 'mouseenter'],
 *   handler: 处理函数,
 *   delay: 1000,
 *   immediate: false
 * }
 */
export const vDebounceAdvance = {
  beforeMount(el, binding) {
    const config = binding.value
    
    if (!config || typeof config !== 'object') {
      console.warn('v-debounce-advance 指令需要配置对象')
      return
    }
    
    const { events = ['click'], handler, delay = 1000, immediate = false } = config
    
    if (typeof handler !== 'function') {
      console.warn('v-debounce-advance 指令的 handler 必须是一个函数')
      return
    }
    
    // 创建防抖函数
    const debouncedHandler = debounce(handler, delay, immediate)
    
    // 存储到元素上
    el._debounceAdvanceData = {
      events,
      handler: debouncedHandler,
      originalHandler: handler,
      delay,
      immediate
    }
    
    // 绑定多个事件
    events.forEach(event => {
      el.addEventListener(event, debouncedHandler)
    })
  },
  
  updated(el, binding) {
    const config = binding.value
    const oldData = el._debounceAdvanceData
    
    if (!config || typeof config !== 'object') return
    
    const { events = ['click'], handler, delay = 1000, immediate = false } = config
    
    // 检查是否需要更新
    if (
      oldData &&
      (
        oldData.originalHandler !== handler ||
        oldData.delay !== delay ||
        oldData.immediate !== immediate ||
        JSON.stringify(oldData.events) !== JSON.stringify(events)
      )
    ) {
      // 移除旧的事件监听
      oldData.events.forEach(event => {
        el.removeEventListener(event, oldData.handler)
      })
      
      // 创建新的防抖函数
      const debouncedHandler = debounce(handler, delay, immediate)
      
      // 更新存储
      el._debounceAdvanceData = {
        events,
        handler: debouncedHandler,
        originalHandler: handler,
        delay,
        immediate
      }
      
      // 绑定新的事件
      events.forEach(event => {
        el.addEventListener(event, debouncedHandler)
      })
    }
  },
  
  beforeUnmount(el) {
    const data = el._debounceAdvanceData
    if (data && data.handler && data.events) {
      // 取消防抖函数
      if (data.handler.cancel) {
        data.handler.cancel()
      }
      
      // 移除所有事件监听
      data.events.forEach(event => {
        el.removeEventListener(event, data.handler)
      })
      delete el._debounceAdvanceData
    }
  }
}

/**
 * 组合指令（防抖和节流）
 * 使用方式: v-throttle-or-debounce="配置对象"
 * 配置对象格式: {
 *   type: 'debounce' | 'throttle',
 *   event: 'click',
 *   handler: 处理函数,
 *   delay: 1000,
 *   options: {}
 * }
 */
export const vThrottleOrDebounce = {
  beforeMount(el, binding) {
    const config = binding.value
    
    if (!config || typeof config !== 'object') {
      console.warn('v-throttle-or-debounce 指令需要配置对象')
      return
    }
    
    const { type = 'debounce', event = 'click', handler, delay = 1000, options = {} } = config
    
    if (typeof handler !== 'function') {
      console.warn('v-throttle-or-debounce 指令的 handler 必须是一个函数')
      return
    }
    
    let processedHandler
    
    // 根据类型创建不同的处理函数
    if (type === 'debounce') {
      processedHandler = debounce(handler, delay, options.immediate || false)
    } else if (type === 'throttle') {
      processedHandler = throttle(handler, delay, options)
    } else {
      console.warn('v-throttle-or-debounce 指令的 type 必须是 "debounce" 或 "throttle"')
      return
    }
    
    // 存储到元素上
    el._throttleOrDebounceData = {
      type,
      event,
      handler: processedHandler,
      originalHandler: handler,
      delay,
      options
    }
    
    // 绑定事件
    el.addEventListener(event, processedHandler)
  },
  
  updated(el, binding) {
    const config = binding.value
    const oldData = el._throttleOrDebounceData
    
    if (!config || typeof config !== 'object') return
    
    const { type = 'debounce', event = 'click', handler, delay = 1000, options = {} } = config
    
    // 检查是否需要更新
    if (
      oldData &&
      (
        oldData.originalHandler !== handler ||
        oldData.type !== type ||
        oldData.delay !== delay ||
        oldData.event !== event ||
        JSON.stringify(oldData.options) !== JSON.stringify(options)
      )
    ) {
      // 移除旧的事件监听
      el.removeEventListener(oldData.event, oldData.handler)
      
      let processedHandler
      
      // 根据类型创建新的处理函数
      if (type === 'debounce') {
        processedHandler = debounce(handler, delay, options.immediate || false)
      } else if (type === 'throttle') {
        processedHandler = throttle(handler, delay, options)
      }
      
      // 更新存储
      el._throttleOrDebounceData = {
        type,
        event,
        handler: processedHandler,
        originalHandler: handler,
        delay,
        options
      }
      
      // 绑定新的事件
      el.addEventListener(event, processedHandler)
    }
  },
  
  beforeUnmount(el) {
    const data = el._throttleOrDebounceData
    if (data && data.handler && data.event) {
      // 取消函数
      if (data.handler.cancel) {
        data.handler.cancel()
      }
      
      // 移除事件监听
      el.removeEventListener(data.event, data.handler)
      delete el._throttleOrDebounceData
    }
  }
}

// 默认导出所有指令
export default {
  vDebounce,
  vThrottle,
  vDebounceAdvance,
  vThrottleOrDebounce
}