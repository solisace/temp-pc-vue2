<template>
  <div
    id="tags-view-container"
    class="tags-view-container"
    v-if="filteredVisitedViews.length"
  >
    <scroll-pane ref="scrollPane" class="tags-view-wrapper">
      <div class="linkes">
        <router-link
          v-for="tag in filteredVisitedViews"
          ref="tags"
          :key="tag.path"
          :class="isActive(tag) ? 'active' : ''"
          :to="{ path: tag.path, query: tag.query, fullPath: tag.fullPath }"
          tag="span"
          class="tags-view-item"
          @click="linkClick(tag)"
        >
          {{ tag.title }}
          <i class="el-icon-close" @click.stop="closeSelectedTag(tag)" />
        </router-link>
      </div>
    </scroll-pane>
  </div>
</template>

<script>
import scrollPane from "./scrollPane.vue";
import { menuData } from "../nav.js";

export default {
  name: "TagsView",
  components: {
    scrollPane,
  },
  data() {
    return {
      defaultUrl: "",
      affixTags: [],
      routes: menuData,
    };
  },
  computed: {
    filteredVisitedViews() {
      return this.$store.state.tagsView.visitedViews.filter((view) =>
        this.routes.find((route) => route.path === view.path),
      );
    },
  },
  watch: {
    $route: {
      handler() {
        const routeExists = this.routes.find(
          (route) => route.path === this.$route.path,
        );
        if (!routeExists) {
          this.$router.push(this.defaultUrl);
          return;
        } else {
          this.addTags();
          this.moveToCurrentTag();
        }
      },
      immediate: true,
    },
  },
  mounted() {
    this.init();
  },
  methods: {
    init() {
      this.initRoutes();
      this.initTags();
      this.addTags();
    },
    initRoutes() {
      this.defaultUrl =
        this.routes[0].submenus.length == 0
          ? this.routes[0].submenus[0].path
          : this.routes[0].path; // 默认借阅申请页面
      this.routes = [];

      // 扁平化菜单数据
      const flattenMenuData = (menuItems) => {
        menuItems.forEach((menu) => {
          if (menu.submenus && menu.submenus.length > 0) {
            menu.submenus.forEach((submenu) => {
              this.routes.push({
                path: submenu.path,
                name: submenu.path.replace(/\//g, "-"),
                meta: {
                  title: submenu.title,
                },
              });
            });
          }
        });
      };

      flattenMenuData(menuData);
    },
    addTags() {
      const { name, meta } = this.$route;
      if (name) {
        this.$store.dispatch("tagsView/addVisitedView", this.$route);
        if (meta.keepAlive) {
          this.$store.dispatch("tagsView/addCachedView", this.$route);
        }
      }
      return false;
    },
    moveToCurrentTag() {
      const tags = this.$refs.tags;
      if (!tags || tags.length === 0) return;

      this.$nextTick(() => {
        for (const tag of tags) {
          if (tag.to.path === this.$route.path) {
            if (this.$refs.scrollPane) {
              this.$refs.scrollPane.moveToTarget(tag);
            }
            if (tag.to.fullPath !== this.$route.fullPath) {
              this.$store.dispatch("tagsView/updateVisitedView", this.$route);
            }
            break;
          }
        }
      });
    },
    initTags() {
      const affixTagsList = (this.affixTags = this.filterAffixTags(
        this.routes,
      ));
      for (const tag of affixTagsList) {
        if (tag.name) {
          this.$store.dispatch("tagsView/addVisitedView", tag);
        }
      }
    },
    filterAffixTags(routes) {
      let tags = [];
      routes.forEach((route) => {
        if (route.children) {
          const tempTags = this.filterAffixTags(route.children);
          if (tempTags.length >= 1) {
            tags = [...tags, ...tempTags];
          }
        }
      });
      return tags;
    },
    linkClick(tag) {
      if (this.$route.path === tag.path) {
        return;
      }

      // 先更新 activeMenu，确保侧边栏高亮正确
      this.$store.dispatch("setActiveMenu", tag.path);

      this.$nextTick(() => {
        this.$router.replace({
          path: tag.path,
          query: tag.query,
          fullPath: tag.fullPath,
        });
      });
    },
    isActive(route) {
      return route.path === this.$route.path;
    },
    closeSelectedTag(view) {
      this.$store
        .dispatch("tagsView/delView", view)
        .then(({ visitedViews }) => {
          if (this.isActive(view)) {
            this.toLastView(visitedViews, view);
          } else {
            if (visitedViews.length === 0) {
              this.$router.push(this.defaultUrl);
              this.$store.dispatch("main/setActiveMenu", this.defaultUrl);
            }
          }
        });
    },
    toLastView(visitedViews, view) {
      const latestView = visitedViews.slice(-1)[0];
      if (latestView) {
        this.$router.push(latestView.fullPath);
      } else {
        this.$router.push(this.defaultUrl);
        this.$store.dispatch("setActiveMenu", this.defaultUrl);
      }
    },
  },
};
</script>

<style lang="scss" scoped>
.tags-view-container {
  height: 30px;
  width: 100%;
  background: transparent;
  border-top: 2px solid #fff;
  box-sizing: border-box;

  .tags-view-wrapper {
    .linkes {
      display: inline-block;
    }

    .tags-view-item {
      display: inline-block;
      position: relative;
      cursor: pointer;
      height: 29px;
      line-height: 26px;
      border-radius: 2px;
      color: #6b6b6b;
      background: rgba(255, 255, 255, 0.4);
      padding: 0 8px;
      font-size: 12px;
      box-sizing: border-box;
      margin-right: 1px;

      &:first-of-type {
        margin-left: 0px;
      }

      &:last-of-type {
        margin-right: 0px;
      }

      &.active {
        background-color: #fff;
        color: var(--primary-color);
        line-height: 26px;
      }
    }
  }

  .contextmenu {
    margin: 0;
    background: #fff;
    z-index: 3000;
    position: absolute;
    list-style-type: none;
    padding: 5px 0;
    border-radius: 4px;
    font-size: 12px;
    font-weight: 400;
    color: #333;
    box-shadow: 2px 2px 3px 0 rgba(0, 0, 0, 0.3);

    li {
      margin: 0;
      padding: 7px 16px;
      cursor: pointer;

      &:hover {
        background: #eee;
      }
    }
  }
}

//reset element css of el-icon-close
.tags-view-wrapper {
  .tags-view-item {
    .el-icon-close {
      width: 16px;
      height: 16px;
      vertical-align: 2px;
      border-radius: 50%;
      text-align: center;
      transition: all 0.3s cubic-bezier(0.645, 0.045, 0.355, 1);
      transform-origin: 100% 50%;

      &::before {
        font-size: 12px;
        display: inline-block;
        vertical-align: -2px;
      }

      &:hover {
        background-color: #b4bccc;
        color: #fff;
      }
    }
  }
}
</style>
