module.exports = {
  root: true,
  env: {
    node: true,
    browser: true,
    es6: true, 
  },
  'extends': [
    'plugin:vue/essential', 
    'eslint:recommended'
  ],
  globals: {
    defineProps: 'readonly',
    defineEmits: 'readonly',
    defineExpose: 'readonly',
    withDefaults: 'readonly'
  },
  parserOptions: {
    parser: 'babel-eslint',
    ecmaVersion: 2018,
    sourceType: 'module'
  },
  rules: {
    'vue/multi-word-component-names': 'off', 
    
    'no-unused-vars': 'warn',
    
    'no-console': process.env.NODE_ENV === 'production' ? 'warn' : 'off',
    'no-debugger': process.env.NODE_ENV === 'production' ? 'warn' : 'off'
  }
}