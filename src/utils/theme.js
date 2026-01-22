/**
 * 主题管理工具
 */
import { themes } from "../constant/themes";

const THEME_STORAGE_KEY = "dams-theme";

export function getCurrentTheme() {
  return sessionStorage.getItem(THEME_STORAGE_KEY) || "default";
}

export function setTheme(themeName) {
  const body = document.body;
  const theme = themes.find((t) => t.value === themeName) || themes[0];

  // 切换 Class
  themes.forEach((t) => body.classList.remove(`theme-${t.value}`));
  body.classList.add(`theme-${themeName}`);

  // 动态更新全局 CSS 变量 (包括 Element Plus)
  updateThemeVariables(theme);

  sessionStorage.setItem(THEME_STORAGE_KEY, themeName);
}

function updateThemeVariables(theme) {
  const el = document.documentElement;
  const { primary, bgtxt, text, mbg } = theme;

  // 设置基础主色
  el.style.setProperty("--el-color-primary", primary);
  el.style.setProperty("--primary-color", primary);
  // 根据主色自动计算悬停色（较为柔和的提亮）
  el.style.setProperty("--primary-hover-color", lightenColor(primary, 0.15));
  el.style.setProperty("--bg-color", bgtxt);
  el.style.setProperty("--text-color", text);
  el.style.setProperty("--mbg-color", mbg);

  // 自动生成 Element Plus 的 1-9 级亮色和暗色
  for (let i = 1; i <= 9; i++) {
    el.style.setProperty(
      `--el-color-primary-light-${i}`,
      lightenColor(primary, i / 10),
    );
    el.style.setProperty(
      `--el-primary-light-${i}`,
      lightenColor(primary, i / 10),
    );
    el.style.setProperty(
      `--el-color-primary-dark-${i}`,
      darkenColor(primary, i / 10),
    );
    el.style.setProperty(
      `--el-primary-dark-${i}`,
      darkenColor(primary, i / 10),
    );
  }

  // 兼容 body 上的样式
  document.body.style.backgroundColor = bgtxt;
  document.body.style.color = text;
}

/**
 * 颜色变亮
 * @param {string} color 颜色值（十六进制）
 * @param {number} amount 变亮程度（0-1）
 * @returns {string} 变亮后的颜色值
 */
function lightenColor(color, amount) {
  let hex = color.replace("#", "");
  if (hex.length === 3) {
    hex = hex[0] + hex[0] + hex[1] + hex[1] + hex[2] + hex[2];
  }

  let r = parseInt(hex.substring(0, 2), 16);
  let g = parseInt(hex.substring(2, 4), 16);
  let b = parseInt(hex.substring(4, 6), 16);

  r = Math.min(255, Math.floor(r + (255 - r) * amount));
  g = Math.min(255, Math.floor(g + (255 - g) * amount));
  b = Math.min(255, Math.floor(b + (255 - b) * amount));

  return `#${r.toString(16).padStart(2, "0")}${g.toString(16).padStart(2, "0")}${b.toString(16).padStart(2, "0")}`;
}

/**
 * 颜色变暗
 * @param {string} color 颜色值（十六进制）
 * @param {number} amount 变暗程度（0-1）
 * @returns {string} 变暗后的颜色值
 */
function darkenColor(color, amount) {
  let hex = color.replace("#", "");
  if (hex.length === 3) {
    hex = hex[0] + hex[0] + hex[1] + hex[1] + hex[2] + hex[2];
  }

  let r = parseInt(hex.substring(0, 2), 16);
  let g = parseInt(hex.substring(2, 4), 16);
  let b = parseInt(hex.substring(4, 6), 16);

  r = Math.max(0, Math.floor(r * (1 - amount)));
  g = Math.max(0, Math.floor(g * (1 - amount)));
  b = Math.max(0, Math.floor(b * (1 - amount)));

  return `#${r.toString(16).padStart(2, "0")}${g.toString(16).padStart(2, "0")}${b.toString(16).padStart(2, "0")}`;
}

/**
 * 初始化主题
 */
export function initTheme() {
  const themeName = getCurrentTheme();
  setTheme(themeName);
}

/**
 * 获取主题列表
 * @returns {Array} 主题列表
 */
export function getThemeList() {
  return themes;
}
