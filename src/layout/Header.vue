<template>
  <div class="header">
    <!-- 左侧系统名称 -->
    <div class="header-left">
      <h1 class="system-name">数字档案管理系统</h1>
    </div>
    
    <!-- 右侧信息区 -->
    <div class="header-right">
      <!-- 主题切换 -->
      <!-- <div class="theme-switcher">
        <el-dropdown trigger="hover" @command="handleThemeChange">
          <span class="theme-text">
            <i class="el-icon-setting"></i>
            主题
            <i class="el-icon-arrow-down el-icon--right"></i>
          </span>
          <template slot="dropdown">
            <el-dropdown-menu>
              <el-dropdown-item v-for="theme in themeList" :key="theme.value" :command="theme.value">
                <span class="theme-item">
                  <span class="theme-color" :style="{ backgroundColor: theme.color }"></span>
                  <span>{{ theme.label }}</span>
                </span>
              </el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </div> -->
      
      <!-- 用户信息 -->
      <div class="user-info">
        <el-dropdown trigger="hover">
          <span class="user-name">
            <i class="el-icon-user"></i>
            {{ currentUser.name || '未知用户' }}
            <i class="el-icon-arrow-down el-icon--right"></i>
          </span>
          <template slot="dropdown">
            <el-dropdown-menu>
              <el-dropdown-item @click.native="handleUserInfo">
                <i class="el-icon-user"></i>个人中心
              </el-dropdown-item>
              <el-dropdown-item @click.native="handleChangePassword">
                <i class="el-icon-key"></i>修改密码
              </el-dropdown-item>
              <el-dropdown-item @click.native="handleLogout">
                <i class="el-icon-switch-button"></i>退出登录
              </el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </div>
    </div>
  </div>
</template>

<script>
import router from '@/router'
import { getThemeList, setTheme, getCurrentTheme } from '@/utils/theme'

export default {
  name: 'Header',
  
  data() {
    return {
      // 当前用户信息
      currentUser: {},
      
      // 主题相关
      themeList: getThemeList(),
      currentTheme: getCurrentTheme()
    }
  },
  
  methods: {
    // 处理主题切换
    handleThemeChange(themeName) {
      setTheme(themeName)
      this.currentTheme = themeName
      this.$message.success('主题切换成功')
    },
    
    // 获取当前用户信息
    getCurrentUser() {
      try {
        const response = JSON.parse(sessionStorage.getItem('userInfo')) || {}
        if (response.id) {
          this.currentUser = response
        }
      } catch (error) {
        console.error('获取用户信息失败:', error)
      }
    },
    
    // 处理退出登录
    handleLogout() {
      this.$confirm('确定要退出登录吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        // 清除本地存储
        sessionStorage.removeItem('userInfo')
        
        // 跳转到登录页面
        router.push('/login')
        this.$message.success('退出登录成功')
      }).catch(error => {})
    },
    
    // 处理个人中心
    handleUserInfo() {
      // TODO: 跳转到个人中心页面
      this.$message.info('个人中心功能待实现')
    },
    
    // 处理修改密码
    handleChangePassword() {
      // TODO: 跳转到修改密码页面
      this.$message.info('修改密码功能待实现')
    }
  },
  
  mounted() {
    this.getCurrentUser()
  }
}
</script>

<style scoped>
.header {
  height: 60px;
  background-color: var(--primary-color);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 20px;
  position: relative;
  z-index: 100;
  border-bottom: 1px solid var(--border-color);
}

.header-left {
  display: flex;
  align-items: center;
}

.system-name {
  font-size: 20px;
  font-weight: bold;
  color: var(--bgtxt-color);
  margin: 0;
}

.header-right {
  display: flex;
  align-items: center;
}

.user-info {
  display: flex;
  align-items: center;
}

.theme-switcher {
  margin-right: 20px;
}

.theme-text {
  display: flex;
  align-items: center;
  cursor: pointer;
  color: var(--bgtxt-color);
  font-size: 14px;
}

.theme-text .el-icon {
  margin-right: 5px;
  font-size: 16px;
}

.theme-text .el-icon--right {
  margin-left: 5px;
}

.theme-item {
  display: flex;
  align-items: center;
}

.theme-color {
  width: 16px;
  height: 16px;
  border-radius: 50%;
  margin-right: 8px;
  border: 1px solid var(--border-color);
}

.user-info {
  display: flex;
  align-items: center;
}

.user-name {
  display: flex;
  align-items: center;
  cursor: pointer;
  color: var(--bgtxt-color);
  font-size: 14px;
}

.user-name .el-icon {
  margin-right: 5px;
  font-size: 16px;
}

.user-name .el-icon--right {
  margin-left: 5px;
}
</style>