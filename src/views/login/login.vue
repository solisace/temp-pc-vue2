<!--
 * @Description: 登录
 * @Author: fal
 * @Date: 2026-01-20 17:45:32
 * @FilePath: \dams-pc\src\views\login\login.vue
 * @LastEditTime: 2026-01-21 14:13:51
-->
<template>
  <div class="login-container">
    <div class="login-form-wrapper">
      <div class="login-logo">
        <h1 class="logo-title">档案管理系统</h1>
      </div>

      <el-form
        :model="loginForm"
        :rules="loginRules"
        ref="loginFormRef"
        class="login-form"
      >
        <el-form-item prop="username">
          <el-input
            v-model="loginForm.username"
            placeholder="请输入用户名"
            prefix-icon="el-icon-user"
            clearable
            autocomplete="username"
          />
        </el-form-item>

        <el-form-item prop="password">
          <el-input
            v-model="loginForm.password"
            type="password"
            placeholder="请输入密码"
            prefix-icon="el-icon-lock"
            show-password
            clearable
            autocomplete="current-password"
          />
        </el-form-item>

        <el-form-item>
          <el-button
            type="primary"
            class="login-btn"
            :loading="loading"
            @click="handleLogin"
          >
            {{ loading ? "登录中..." : "登录" }}
          </el-button>
        </el-form-item>
      </el-form>

      <div class="login-footer">
        <p>&copy; {{ new Date().getFullYear() }} 档案管理系统</p>
      </div>
    </div>
  </div>
</template>

<script>
import { initEncrypt, rsaEncrypt } from "@/utils/encrypt";
import { URL } from "@/api";

export default {
  name: "Login",

  data() {
    return {
      // 加载状态
      loading: false,

      // 登录表单数据
      loginForm: {
        username: "",
        password: "",
      },

      // 登录表单验证规则
      loginRules: {
        username: [
          { required: true, message: "请输入用户名", trigger: "blur" },
          {
            min: 3,
            max: 20,
            message: "用户名长度在3到20个字符之间",
            trigger: "blur",
          },
        ],
        password: [
          { required: true, message: "请输入密码", trigger: "blur" },
          {
            min: 5,
            max: 20,
            message: "密码长度在5到20个字符之间",
            trigger: "blur",
          },
        ],
      },
    };
  },

  mounted() {
    this.initEncryptPromise();
  },

  methods: {
    // 处理登录
    handleLogin() {
      this.$refs.loginFormRef.validate((valid) => {
        if (valid) {
          this.loading = true;

          const loginData = {
            username: this.loginForm.username,
            password: rsaEncrypt(this.loginForm.password),
          };

          this.$api
            .post(URL.LOGIN, loginData)
            .then((res) => {
              console.log("登录成功:", res);
              return this.handleGetCurrentUserInfo();
            })
            .then((res) => {
              if (res && res.success) {
                this.handleLoginSuccess(res.o);
              }
            })
            .catch((err) => {
              this.$message.error(err.message || "登录失败");
            })
            .finally(() => {
              this.loading = false;
            });
        } else {
          this.$message.error("表单验证失败，请检查输入内容");
          return false;
        }
      });
    },

    // 获取当前用户信息
    handleGetCurrentUserInfo() {
      return this.$api.get(URL.GET_CURRENT_USER).then((res) => {
        if (res.success) return res;
      });
    },

    // 处理登录成功
    handleLoginSuccess(res) {
      // 保存用户信息
      sessionStorage.setItem("userInfo", JSON.stringify(res));

      this.$message.success("登录成功");

      // 跳转到首页
      this.$router.push("/");
    },

    // 初始化加密
    initEncryptPromise() {
      return this.$api.get(URL.GET_KEY).then((res) => {
        if (res.success) initEncrypt(res.msg);
      });
    },
  },
};
</script>

<style scoped>
.login-container {
  width: 100%;
  height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
}

.login-form-wrapper {
  width: 100%;
  max-width: 450px;
  background-color: white;
  border-radius: 12px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  padding: 40px;
  box-sizing: border-box;
}

.login-logo {
  text-align: center;
  margin-bottom: 30px;
}

.logo-img {
  width: 80px;
  height: 80px;
  margin-bottom: 15px;
}

.logo-title {
  font-size: 24px;
  color: #303133;
  margin: 0;
}

.login-form {
  width: 100%;
}

.captcha-item {
  display: flex;
  align-items: center;
  gap: 10px;
}

.captcha-img {
  flex: 1;
  text-align: right;
}

.captcha-img img {
  width: 100%;
  height: 40px;
  cursor: pointer;
  border-radius: 4px;
  border: 1px solid #dcdfe6;
}

.form-remember {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.login-btn {
  width: 100%;
  height: 40px;
  font-size: 16px;
}

.login-footer {
  text-align: center;
  margin-top: 30px;
  color: #909399;
  font-size: 14px;
}
</style>
