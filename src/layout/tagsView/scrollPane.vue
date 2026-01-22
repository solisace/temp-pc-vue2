<template>
  <el-scrollbar ref="scrollContainer" :vertical="false" class="scroll-container" @wheel.prevent="handleScroll">
    <slot />
  </el-scrollbar>
</template>

<script>
export default {
  name: 'ScrollPane',
  data() {
    return {
      tagAndTagSpacing: 4
    };
  },
  computed: {
    scrollWrapper() {
      return this.$refs.scrollContainer?.$refs?.wrap;
    }
  },
  mounted() {
    if (this.scrollWrapper) {
      this.scrollWrapper.addEventListener('scroll', this.emitScroll, true);
    }
  },
  beforeDestroy() {
    if (this.scrollWrapper) {
      this.scrollWrapper.removeEventListener('scroll', this.emitScroll);
    }
  },
  methods: {
    handleScroll(e) {
      if (!this.scrollWrapper) return;
      
      const eventDelta = e.wheelDelta || -e.deltaY * 40;
      this.scrollWrapper.scrollLeft = this.scrollWrapper.scrollLeft + eventDelta / 4;
    },
    emitScroll() {
      this.$emit('scroll');
    },
    moveToTarget(currentTag) {
      if (!this.scrollWrapper || !this.$refs.scrollContainer) return;
      
      const $container = this.$refs.scrollContainer.$el;
      const $containerWidth = $container.offsetWidth;
      const $scrollWrapper = this.scrollWrapper;
      
      // Get tags from parent component
      const parentComponent = this.$parent;
      const tagList = parentComponent.$refs.tags || [];

      let firstTag = null;
      let lastTag = null;

      // Find first tag and last tag
      if (tagList.length > 0) {
        firstTag = tagList[0];
        lastTag = tagList[tagList.length - 1];
      }

      if (firstTag === currentTag) {
        $scrollWrapper.scrollLeft = 0;
      } else if (lastTag === currentTag) {
        $scrollWrapper.scrollLeft = $scrollWrapper.scrollWidth - $containerWidth;
      } else {
        // Find preTag and nextTag
        const currentIndex = tagList.findIndex((item) => item === currentTag);
        const prevTag = tagList[currentIndex - 1];
        const nextTag = tagList[currentIndex + 1];

        if (!prevTag || !nextTag) return;

        // The tag's offsetLeft after of nextTag
        const afterNextTagOffsetLeft = nextTag.$el.offsetLeft + nextTag.$el.offsetWidth + this.tagAndTagSpacing;

        // The tag's offsetLeft before of prevTag
        const beforePrevTagOffsetLeft = prevTag.$el.offsetLeft - this.tagAndTagSpacing;

        if (afterNextTagOffsetLeft > $scrollWrapper.scrollLeft + $containerWidth) {
          $scrollWrapper.scrollLeft = afterNextTagOffsetLeft - $containerWidth;
        } else if (beforePrevTagOffsetLeft < $scrollWrapper.scrollLeft) {
          $scrollWrapper.scrollLeft = beforePrevTagOffsetLeft;
        }
      }
    }
  }
};
</script>

<style lang="scss" scoped>
.scroll-container {
  white-space: nowrap;
  position: relative;
  overflow: hidden;
  width: 100%;

  :deep(.el-scrollbar__bar) {
    bottom: 0;
  }

  :deep(.el-scrollbar__wrap) {
    height: 49px;
  }
}
</style>
