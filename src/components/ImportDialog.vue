<template>
  <el-dialog
    v-model="visible"
    title="导入联系人"
    width="500px"
    @close="handleClose"
  >
    <div class="import-content">
      <el-alert
        title="导入说明"
        type="info"
        :closable="false"
        style="margin-bottom: 20px"
      >
        <template #default>
          <p>1. 请先下载导入模板</p>
          <p>2. 按模板格式填写联系人信息</p>
          <p>3. 姓名和电话为必填项</p>
        </template>
      </el-alert>
      
      <div class="template-download">
        <el-button :icon="Download" @click="handleDownloadTemplate">
          下载导入模板
        </el-button>
      </div>
      
      <el-upload
        ref="uploadRef"
        :auto-upload="false"
        :limit="1"
        accept=".xlsx,.xls"
        :on-change="handleFileChange"
        drag
      >
        <el-icon class="el-icon--upload"><UploadFilled /></el-icon>
        <div class="el-upload__text">
          将Excel文件拖到此处，或<em>点击上传</em>
        </div>
        <template #tip>
          <div class="el-upload__tip">
            只能上传 xlsx/xls 文件
          </div>
        </template>
      </el-upload>
    </div>
    
    <template #footer>
      <el-button @click="handleClose">取消</el-button>
      <el-button
        type="primary"
        :loading="loading"
        :disabled="!file"
        @click="handleImport"
      >
        开始导入
      </el-button>
    </template>
  </el-dialog>
</template>

<script setup>
import { ref, watch } from 'vue'
import { ElMessage } from 'element-plus'
import { importContacts, downloadTemplate } from '@/api/file'
import { Download, UploadFilled } from '@element-plus/icons-vue'

const props = defineProps({
  modelValue: Boolean
})

const emit = defineEmits(['update:modelValue', 'success'])

const visible = ref(false)
const loading = ref(false)
const uploadRef = ref(null)
const file = ref(null)

// 文件选择
const handleFileChange = (uploadFile) => {
  file.value = uploadFile.raw
}

// 下载模板
const handleDownloadTemplate = async () => {
  try {
    ElMessage.info('正在下载模板...')
    
    const response = await downloadTemplate()
    
    // 创建Blob对象
    const blob = new Blob([response], {
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    })
    
    // 创建下载链接
    const url = window.URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = '联系人导入模板.xlsx'
    document.body.appendChild(link)
    link.click()
    
    // 清理
    document.body.removeChild(link)
    window.URL.revokeObjectURL(url)
    
    ElMessage.success('模板下载成功')
  } catch (error) {
    console.error('下载失败：', error)
    ElMessage.error('模板下载失败')
  }
}

// 导入
const handleImport = async () => {
  if (!file.value) {
    ElMessage.warning('请选择文件')
    return
  }
  
  loading.value = true
  try {
    const res = await importContacts(file.value)
    ElMessage.success(res.message)
    emit('success', res.data.count)
    handleClose()
  } catch (error) {
    console.error('导入失败：', error)
  } finally {
    loading.value = false
  }
}

// 关闭
const handleClose = () => {
  visible.value = false
  emit('update:modelValue', false)
  file.value = null
  uploadRef.value?.clearFiles()
}

// 监听显示状态
watch(() => props.modelValue, (val) => {
  visible.value = val
})
</script>

<style scoped lang="scss">
.import-content {
  .template-download {
    margin-bottom: 20px;
    text-align: center;
  }
}
</style>

