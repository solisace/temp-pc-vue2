<!--
 * @Description: 按钮组公用组件
 * @Author: fal
 * @Date: 2026-01-21 16:38:52
 * @FilePath: \dams-pc\src\components\TempBtn.vue
 * @LastEditTime: 2026-01-22 11:38:40
-->
<template>
  <div class="temp-btn" :style="{ justifyContent: alineMap[aline] }">
    <button
      v-for="btn in buttons"
      :key="btn.id"
      :class="['btn', `btn-${btn.type}`, `btn--${size}`]"
      @click="handleClick(btn.id)"
    >
      <i v-if="btn.icon" :class="btn.icon"></i>
      <span>{{ btn.text }}</span>
    </button>
  </div>
</template>

<script>
export default {
  name: "TempBtn",
  props: {
    buttons: {
      type: Array,
      required: true,
      validator: (arr) => {
        return arr.every(
          (btn) =>
            btn.id &&
            btn.text &&
            (btn.type === "primary" ||
              btn.type === "success" ||
              btn.type === "warning" ||
              btn.type === "danger" ||
              btn.type === "default"),
        );
      },
    },
    size: {
      type: String,
      default: "small",
    },
    aline: {
      type: String,
      default: "left", //左：left  中：center  右：right
      validator: (val) => ["left", "center", "right"].includes(val),
    },
  },
  computed: {
    alineMap() {
      return {
        left: "flex-start",
        center: "center",
        right: "flex-end",
      };
    },
  },
  methods: {
    handleClick(btnId) {
      const btn = this.buttons.find((b) => b.id === btnId);
      if (btn && btn.onClick) {
        btn.onClick();
      }
      this.$emit("button-click", btnId);
    },
  },
};
</script>

<style scoped>
.temp-btn {
  display: flex;
  gap: 8px;
  width: 100%;
}

.btn {
  padding: 8px 16px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 6px;
}

/* Size variants */
.btn--mini {
  padding: 4px 10px;
  font-size: 12px;
}

.btn--small {
  padding: 6px 12px;
  font-size: 13px;
}

.btn--medium {
  padding: 8px 16px;
  font-size: 14px;
}

.btn--large {
  padding: 10px 20px;
  font-size: 16px;
}

.btn-primary {
  background-color: var(--primary-color);
  color: var(--bgtxt-color);
}

.btn-primary:hover {
  /* 优先使用 Element 计算色，逐级回退 */
  background-color: var(
    --el-color-primary-light-3,
    var(--primary-hover-color, var(--primary-color))
  );
}

.btn-success {
  background-color: var(--success-color);
  color: var(--bgtxt-color);
}

.btn-success:hover {
  background-color: var(--success-color);
  opacity: 0.8;
}

.btn-warning {
  background-color: var(--warning-color);
  color: var(--bgtxt-color);
}

.btn-warning:hover {
  background-color: var(--warning-color);
  opacity: 0.8;
}

.btn-danger {
  background-color: var(--error-color);
  color: var(--bgtxt-color);
}

.btn-danger:hover {
  background-color: var(--error-color);
  opacity: 0.8;
}

.btn-default {
  background-color: var(--bg-color);
  color: var(--text-color);
  border: 1px solid var(--border-color);
}

.btn-default:hover {
  color: var(--primary-color);
  border-color: var(--primary-color);
  background-color: var(--mbg-color);
}
</style>
