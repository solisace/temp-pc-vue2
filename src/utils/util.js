/**
 * 深拷贝对象和数组
 * @param obj - 需要深拷贝的对象或数组
 * @returns 深拷贝后的结果
 */
import { debounce, throttle } from "./debounce";

export function deepClone(obj) {
  if (obj === null || typeof obj !== "object") {
    return obj;
  }

  if (obj instanceof Date) {
    return new Date(obj.getTime());
  }

  if (obj instanceof Array) {
    return obj.map((item) => deepClone(item));
  }

  if (obj instanceof Object) {
    const clonedObj = {};
    for (const key in obj) {
      if (Object.prototype.hasOwnProperty.call(obj, key)) {
        clonedObj[key] = deepClone(obj[key]);
      }
    }
    return clonedObj;
  }

  return obj;
}

// 透出防抖/节流，供全局挂载
export { debounce, throttle };
