const state = {
  visitedViews: [],
  cachedViews: [],
};

const mutations = {
  ADD_VISITED_VIEW: (state, view) => {
    if (state.visitedViews.some((v) => v.path === view.path)) return;
    state.visitedViews.push(
      Object.assign({}, view, {
        title: view.meta.title || 'no-name',
      })
    );
  },
  
  ADD_CACHED_VIEW: (state, view) => {
    // 从路由的meta中获取组件名称，如果没有则使用路由名称
    const componentName = view.meta.componentName || view.name;
    if (!componentName || state.cachedViews.includes(componentName)) return;
    state.cachedViews.push(componentName);
  },
  
  DEL_VISITED_VIEW: (state, view) => {
    const index = state.visitedViews.findIndex((v) => v.path === view.path);
    if (index > -1) {
      state.visitedViews.splice(index, 1);
    }
  },
  
  DEL_CACHED_VIEW: (state, view) => {
    const componentName = view.meta.componentName || view.name;
    const index = state.cachedViews.indexOf(componentName);
    if (index > -1) {
      state.cachedViews.splice(index, 1);
    }
  },
  
  UPDATE_VISITED_VIEW: (state, view) => {
    const index = state.visitedViews.findIndex((v) => v.path === view.path);
    if (index > -1) {
      state.visitedViews.splice(index, 1, Object.assign({}, state.visitedViews[index], view));
    }
  },
  
  CLEAR_TAGS: (state) => {
    state.visitedViews = [];
    state.cachedViews = [];
  },
};

const actions = {
  addVisitedView({ commit }, view) {
    commit('ADD_VISITED_VIEW', view);
  },
  
  addCachedView({ commit }, view) {
    commit('ADD_CACHED_VIEW', view);
  },
  
  addView({ dispatch }, view) {
    dispatch('addVisitedView', view);
    dispatch('addCachedView', view);
  },
  
  delVisitedView({ commit, state }, view) {
    commit('DEL_VISITED_VIEW', view);
    return [...state.visitedViews];
  },
  
  delCachedView({ commit, state }, view) {
    commit('DEL_CACHED_VIEW', view);
    return [...state.cachedViews];
  },
  
  delView({ dispatch, state }, view) {
    dispatch('delVisitedView', view);
    dispatch('delCachedView', view);
    return {
      visitedViews: [...state.visitedViews],
      cachedViews: [...state.cachedViews],
    };
  },
  
  updateVisitedView({ commit }, view) {
    commit('UPDATE_VISITED_VIEW', view);
  },
  
  clearTags({ commit }) {
    commit('CLEAR_TAGS');
  },
};

export default {
  namespaced: true,
  state,
  mutations,
  actions,
};
