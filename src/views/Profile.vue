<template>
  <div class="profile-container">
    <div class="toolbar">
      <h2>个人中心</h2>
    </div>
    
    <el-row :gutter="20">
      <el-col :span="8">
        <el-card>
          <template #header>
            <div class="card-header">
              <span>个人信息</span>
            </div>
          </template>
          
          <div class="avatar-section">
            <div class="avatar-upload">
              <el-avatar :src="userInfo?.avatar" :size="100">
                {{ userInfo?.username?.charAt(0).toUpperCase() }}
              </el-avatar>
              <el-upload
                :show-file-list="false"
                :on-success="handleAvatarSuccess"
                :before-upload="beforeAvatarUpload"
                action="/api/file/upload"
                :headers="uploadHeaders"
                class="avatar-uploader"
              >
                <el-button size="small" type="primary" :icon="Upload">
                  更换头像
                </el-button>
              </el-upload>
            </div>
            <h3>{{ userInfo?.username }}</h3>
            <p>{{ userInfo?.email || '未设置邮箱' }}</p>
          </div>
        </el-card>
      </el-col>
      
      <el-col :span="16">
        <el-card>
          <template #header>
            <div class="card-header">
              <span>修改密码</span>
            </div>
          </template>
          
          <el-form
            ref="formRef"
            :model="form"
            :rules="rules"
            label-width="100px"
            style="max-width: 500px"
          >
            <el-form-item label="原密码" prop="oldPassword">
              <el-input
                v-model="form.oldPassword"
                type="password"
                placeholder="请输入原密码"
                show-password
              />
            </el-form-item>
            
            <el-form-item label="新密码" prop="newPassword">
              <el-input
                v-model="form.newPassword"
                type="password"
                placeholder="请输入新密码"
                show-password
              />
            </el-form-item>
            
            <el-form-item label="确认密码" prop="confirmPassword">
              <el-input
                v-model="form.confirmPassword"
                type="password"
                placeholder="请确认新密码"
                show-password
              />
            </el-form-item>
            
            <el-form-item>
              <el-button type="primary" :loading="loading" @click="handleSubmit">
                修改密码
              </el-button>
              <el-button @click="resetForm">重置</el-button>
            </el-form-item>
          </el-form>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { useUserStore } from '@/stores/user'
import { updatePassword, updateUserInfo } from '@/api/auth'
import Cookies from 'js-cookie'
import { Upload } from '@element-plus/icons-vue'

const userStore = useUserStore()
const userInfo = computed(() => userStore.userInfo)

const formRef = ref(null)
const loading = ref(false)

// 上传请求头（携带token）
const uploadHeaders = {
  'Authorization': 'Bearer ' + Cookies.get('token')
}

const form = reactive({
  oldPassword: '',
  newPassword: '',
  confirmPassword: ''
})

const validateConfirmPassword = (rule, value, callback) => {
  if (value === '') {
    callback(new Error('请再次输入密码'))
  } else if (value !== form.newPassword) {
    callback(new Error('两次输入的密码不一致'))
  } else {
    callback()
  }
}

const rules = {
  oldPassword: [
    { required: true, message: '请输入原密码', trigger: 'blur' }
  ],
  newPassword: [
    { required: true, message: '请输入新密码', trigger: 'blur' },
    { min: 6, max: 20, message: '密码长度为6-20个字符', trigger: 'blur' }
  ],
  confirmPassword: [
    { required: true, validator: validateConfirmPassword, trigger: 'blur' }
  ]
}

const handleSubmit = () => {
  formRef.value.validate(async (valid) => {
    if (valid) {
      loading.value = true
      try {
        await updatePassword({
          oldPassword: form.oldPassword,
          newPassword: form.newPassword
        })
        ElMessage.success('密码修改成功')
        resetForm()
      } catch (error) {
        console.error('修改失败：', error)
      } finally {
        loading.value = false
      }
    }
  })
}

const resetForm = () => {
  form.oldPassword = ''
  form.newPassword = ''
  form.confirmPassword = ''
  formRef.value?.resetFields()
}

// 头像上传前验证
const beforeAvatarUpload = (file) => {
  const isImage = file.type.startsWith('image/')
  const isLt2M = file.size / 1024 / 1024 < 2

  if (!isImage) {
    ElMessage.error('只能上传图片文件!')
    return false
  }
  if (!isLt2M) {
    ElMessage.error('图片大小不能超过 2MB!')
    return false
  }
  return true
}

// 头像上传成功
const handleAvatarSuccess = async (response) => {
  if (response.code === 200) {
    try {
      // 更新用户头像
      await updateUserInfo({ avatar: response.data.url })
      ElMessage.success('头像上传成功')
      // 刷新用户信息
      await userStore.getUserDetail()
    } catch (error) {
      console.error('更新头像失败：', error)
    }
  } else {
    ElMessage.error(response.message || '上传失败')
  }
}

onMounted(() => {
  if (!userInfo.value) {
    userStore.getUserDetail()
  }
})
</script>

<style scoped lang="scss">
.profile-container {
  .toolbar {
    margin-bottom: 20px;
    
    h2 {
      margin: 0;
      font-size: 24px;
      color: #333;
    }
  }
  
  .card-header {
    font-weight: bold;
  }
  
  .avatar-section {
    text-align: center;
    padding: 20px 0;
    
    .avatar-upload {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 15px;
      
      .avatar-uploader {
        .el-button {
          margin: 0;
        }
      }
    }
    
    h3 {
      margin: 15px 0 5px;
      font-size: 20px;
    }
    
    p {
      margin: 0;
      color: #999;
    }
  }
}
</style>

