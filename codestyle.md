# Vue 3 代码规范

## 规范来源

本项目遵循 **Vue.js 官方风格指南** 和 **Airbnb JavaScript Style Guide**。

参考文档：
- [Vue.js 风格指南](https://cn.vuejs.org/style-guide/)
- [Airbnb JavaScript Style Guide](https://github.com/airbnb/javascript)

## 命名规范

### 组件命名
- **规则：** 使用 PascalCase（大驼峰）
- **示例：** `ContactForm.vue`, `ImportDialog.vue`, `UserAvatar.vue`

### 文件命名
- **组件文件：** PascalCase
- **工具文件：** camelCase
- **示例：** `ContactForm.vue`, `request.js`, `userStore.js`

### 变量命名
- **规则：** 使用 camelCase（小驼峰）
- **示例：** `userName`, `contactList`, `isLoading`

### 常量命名
- **规则：** 全部大写，单词间用下划线分隔
- **示例：** `API_BASE_URL`, `MAX_FILE_SIZE`, `TOKEN_KEY`

### Props 命名
- **模板中：** kebab-case
- **JavaScript中：** camelCase

```vue
<!-- 模板 -->
<ContactForm :contact-id="id" />

<!-- Script -->
defineProps({
  contactId: Number
})
```

## 组件规范

### 组件选项顺序

使用 Composition API 时的推荐顺序：

```vue
<script setup>
// 1. 导入
import { ref, reactive, computed, watch, onMounted } from 'vue'
import { useRouter } from 'vue-router'

// 2. Props
const props = defineProps({...})

// 3. Emits
const emit = defineEmits([...])

// 4. 响应式数据
const count = ref(0)
const form = reactive({...})

// 5. 计算属性
const doubleCount = computed(() => count.value * 2)

// 6. 方法
const handleClick = () => {...}

// 7. 监听器
watch(count, (newVal) => {...})

// 8. 生命周期
onMounted(() => {...})
</script>
```

### 单文件组件顺序

```vue
<template>
  <!-- 模板内容 -->
</template>

<script setup>
// JavaScript 代码
</script>

<style scoped lang="scss">
/* 样式代码 */
</style>
```

### Props 定义

```javascript
// 完整的 Props 定义
const props = defineProps({
  // 基础类型检查
  name: String,
  
  // 多种类型
  id: [String, Number],
  
  // 必传且有默认值
  title: {
    type: String,
    required: true,
    default: '默认标题'
  },
  
  // 对象/数组默认值使用工厂函数
  user: {
    type: Object,
    default: () => ({})
  },
  
  // 自定义验证
  age: {
    type: Number,
    validator: (value) => value >= 0
  }
})
```

### Emits 定义

```javascript
const emit = defineEmits([
  'update:modelValue',
  'success',
  'error'
])

// 或带验证
const emit = defineEmits({
  'update:modelValue': (value) => typeof value === 'boolean',
  'success': null,
  'error': (error) => error instanceof Error
})
```

## 模板规范

### 指令缩写
- 使用 `:` 代替 `v-bind:`
- 使用 `@` 代替 `v-on:`
- 使用 `#` 代替 `v-slot:`

```vue
<!-- 正确 -->
<el-button :type="type" @click="handleClick">
  点击
</el-button>

<template #header>
  <div>标题</div>
</template>

<!-- 错误 -->
<el-button v-bind:type="type" v-on:click="handleClick">
  点击
</el-button>
```

### 属性顺序

```vue
<el-input
  v-model="form.name"
  v-if="show"
  ref="inputRef"
  :placeholder="placeholder"
  :disabled="disabled"
  @input="handleInput"
  @change="handleChange"
/>
```

顺序：
1. `v-if/v-show/v-for`
2. `ref`
3. `v-model`
4. 其他属性
5. 事件监听

### v-for 必须带 key

```vue
<!-- 正确 -->
<div v-for="item in list" :key="item.id">
  {{ item.name }}
</div>

<!-- 错误 -->
<div v-for="item in list">
  {{ item.name }}
</div>
```

### 避免 v-if 和 v-for 同时使用

```vue
<!-- 正确 -->
<template v-if="show">
  <div v-for="item in list" :key="item.id">
    {{ item.name }}
  </div>
</template>

<!-- 或使用 computed -->
<div v-for="item in visibleList" :key="item.id">
  {{ item.name }}
</div>

<!-- 错误 -->
<div v-for="item in list" v-if="item.visible" :key="item.id">
  {{ item.name }}
</div>
```

## JavaScript 规范

### 使用 const 和 let

```javascript
// 正确
const MAX_COUNT = 100
let count = 0

// 错误
var count = 0
```

### 响应式数据

```javascript
// ref - 基本类型
const count = ref(0)
const name = ref('')

// reactive - 对象
const form = reactive({
  username: '',
  password: ''
})

// 访问 ref 值
console.log(count.value)
count.value++

// 访问 reactive 值
console.log(form.username)
form.username = 'admin'
```

### 函数声明

```javascript
// 推荐：箭头函数
const handleClick = () => {
  console.log('clicked')
}

// 普通函数
function handleSubmit() {
  console.log('submitted')
}

// async 函数
const loadData = async () => {
  const res = await api.getData()
  return res
}
```

### 解构赋值

```javascript
// Props 解构
const { name, age } = props

// 对象解构
const { data, message } = response

// 数组解构
const [first, second] = list
```

### 模板引用

```javascript
// 定义 ref
const inputRef = ref(null)

// 使用
onMounted(() => {
  inputRef.value.focus()
})
```

## 样式规范

### 使用 scoped

```vue
<style scoped lang="scss">
.container {
  padding: 20px;
}
</style>
```

### BEM 命名

```scss
.contact-form {
  &__header {
    font-size: 18px;
  }
  
  &__body {
    padding: 20px;
  }
  
  &__footer {
    text-align: right;
  }
  
  &--active {
    background: #f0f0f0;
  }
}
```

### 嵌套层级

```scss
// 最多 3 层嵌套
.container {
  .header {
    .title {
      font-size: 18px;
    }
  }
}
```

### 变量使用

```scss
// 定义变量
$primary-color: #409eff;
$border-radius: 4px;

// 使用变量
.button {
  background: $primary-color;
  border-radius: $border-radius;
}
```

## API 调用规范

### 错误处理

```javascript
const loadData = async () => {
  loading.value = true
  try {
    const res = await api.getData()
    list.value = res.data
  } catch (error) {
    console.error('加载失败：', error)
    ElMessage.error('加载失败')
  } finally {
    loading.value = false
  }
}
```

### 请求取消

```javascript
import { ref, onBeforeUnmount } from 'vue'

const controller = ref(null)

const loadData = async () => {
  // 取消之前的请求
  controller.value?.abort()
  
  controller.value = new AbortController()
  
  try {
    const res = await api.getData({
      signal: controller.value.signal
    })
    list.value = res.data
  } catch (error) {
    if (error.name !== 'AbortError') {
      console.error('加载失败：', error)
    }
  }
}

onBeforeUnmount(() => {
  controller.value?.abort()
})
```

## 性能优化

### 使用 v-show vs v-if

```vue
<!-- 频繁切换使用 v-show -->
<div v-show="isVisible">内容</div>

<!-- 很少切换使用 v-if -->
<div v-if="isLoggedIn">用户信息</div>
```

### 计算属性缓存

```javascript
// 使用计算属性（有缓存）
const fullName = computed(() => {
  return `${firstName.value} ${lastName.value}`
})

// 避免使用方法（每次都计算）
const getFullName = () => {
  return `${firstName.value} ${lastName.value}`
}
```

### 组件懒加载

```javascript
// 路由懒加载
const routes = [
  {
    path: '/contacts',
    component: () => import('@/views/Contacts.vue')
  }
]
```

## 注释规范

### 组件注释

```vue
<template>
  <!-- 联系人列表容器 -->
  <div class="contacts-container">
    <!-- ... -->
  </div>
</template>

<script setup>
/**
 * 联系人列表组件
 * 
 * @description 展示和管理联系人列表，支持搜索、筛选、分页等功能
 */

/**
 * 加载联系人列表
 * @returns {Promise<void>}
 */
const loadContacts = async () => {
  // ...
}
</script>
```

### 复杂逻辑注释

```javascript
// 处理表单提交
const handleSubmit = async () => {
  // 1. 验证表单
  const valid = await formRef.value.validate()
  if (!valid) return
  
  // 2. 构建提交数据
  const submitData = {
    ...form,
    tags: form.tagIds.map(id => ({ id }))
  }
  
  // 3. 提交到服务器
  await api.submit(submitData)
}
```

## 工具推荐

- **VSCode插件：** Volar, ESLint, Prettier
- **代码格式化：** Prettier
- **代码检查：** ESLint

## 参考资料

1. [Vue.js 官方文档](https://cn.vuejs.org/)
2. [Vue.js 风格指南](https://cn.vuejs.org/style-guide/)
3. [Element Plus 文档](https://element-plus.org/)
4. [Vite 文档](https://cn.vitejs.dev/)

