import Vue from 'vue'
import Vuex from 'vuex'
import tagsView from './modules/tagsView'

Vue.use(Vuex)

export default new Vuex.Store({
  state: {
    activeNav: null,
    activeMenu: '',
    isCollapse: false, // 菜单是否收起
  },
  
  modules: {
    tagsView
  },
  
  mutations: {
    setActiveNav(state, data) {
      state.activeNav = data;
    },
    
    set_activeMenu(state, value) {
      state.activeMenu = value;
    },
    
    set_collapse(state, value) {
      state.isCollapse = value;
    },
    
    // 清除所有数据
    clearAll(state) {
      state.activeMenu = '';
      state.isCollapse = false;
      state.searchObj = null;
      state.activeNav = null;
      
      // Clear tags view data
      state.tagsView.visitedViews = [];
      state.tagsView.cachedViews = [];
    },
  },
  
  actions: {
    setActiveNav({ commit }, data) {
      commit('setActiveNav', data);
    },
    
    setActiveMenu({ commit }, value) {
      commit('set_activeMenu', value);
    },
    
    setCollapse({ commit }, value) {
      commit('set_collapse', value);
    },
  },
})
