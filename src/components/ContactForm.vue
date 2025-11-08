<template>
  <el-dialog
    v-model="visible"
    :title="isEdit ? '编辑联系人' : '添加联系人'"
    width="600px"
    @close="handleClose"
  >
    <el-form
      ref="formRef"
      :model="form"
      :rules="rules"
      label-width="80px"
    >
      <el-form-item label="头像">
        <div class="avatar-upload-wrapper">
          <el-avatar :src="form.avatar" :size="60">
            {{ form.name ? form.name.charAt(0) : '?' }}
          </el-avatar>
          <el-upload
            :show-file-list="false"
            :on-success="handleAvatarSuccess"
            :before-upload="beforeAvatarUpload"
            action="/api/file/upload"
            :headers="uploadHeaders"
          >
            <el-button size="small" type="primary">上传头像</el-button>
          </el-upload>
        </div>
      </el-form-item>
      
      <el-form-item label="姓名" prop="name">
        <el-input v-model="form.name" placeholder="请输入姓名" />
      </el-form-item>
      
      <el-form-item label="电话" prop="phone">
        <el-input v-model="form.phone" placeholder="请输入电话" />
      </el-form-item>
      
      <el-form-item label="邮箱">
        <el-input v-model="form.email" placeholder="请输入邮箱" />
      </el-form-item>
      
      <el-form-item label="公司">
        <el-input v-model="form.company" placeholder="请输入公司" />
      </el-form-item>
      
      <el-form-item label="职位">
        <el-input v-model="form.position" placeholder="请输入职位" />
      </el-form-item>
      
      <el-form-item label="地址">
        <el-input v-model="form.address" placeholder="请输入地址" />
      </el-form-item>
      
      <el-form-item label="生日">
        <el-date-picker
          v-model="form.birthday"
          type="date"
          placeholder="选择生日"
          style="width: 100%"
          format="YYYY-MM-DD"
          value-format="YYYY-MM-DD"
        />
      </el-form-item>
      
      <el-form-item label="分组">
        <el-select v-model="form.groupId" placeholder="请选择分组" clearable style="width: 100%">
          <el-option
            v-for="group in groups"
            :key="group.id"
            :label="group.name"
            :value="group.id"
          />
        </el-select>
      </el-form-item>
      
      <el-form-item label="标签">
        <el-select
          v-model="form.tagIds"
          multiple
          filterable
          allow-create
          default-first-option
          placeholder="选择标签或输入创建新标签"
          style="width: 100%"
          @change="handleTagChange"
        >
          <el-option
            v-for="tag in tags"
            :key="tag.id"
            :label="tag.name"
            :value="tag.id"
          >
            <span :style="{ color: tag.color }">● </span>
            <span>{{ tag.name }}</span>
          </el-option>
        </el-select>
        <div class="tag-tip">
          💡 可以选择已有标签，也可以输入新标签名称快速创建
        </div>
      </el-form-item>
      
      <el-form-item label="收藏">
        <el-switch v-model="form.isFavorite" />
      </el-form-item>
      
      <el-form-item label="备注">
        <el-input
          v-model="form.notes"
          type="textarea"
          :rows="3"
          placeholder="请输入备注"
        />
      </el-form-item>
    </el-form>
    
    <template #footer>
      <el-button @click="handleClose">取消</el-button>
      <el-button type="primary" :loading="loading" @click="handleSubmit">
        确定
      </el-button>
    </template>
  </el-dialog>
</template>

<script setup>
import { ref, reactive, watch, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { addContact, updateContact } from '@/api/contact'
import { getGroupList } from '@/api/group'
import { getTagList, addTag } from '@/api/tag'
import Cookies from 'js-cookie'

const props = defineProps({
  modelValue: Boolean,
  contact: Object
})

const emit = defineEmits(['update:modelValue', 'success'])

const visible = ref(false)
const loading = ref(false)
const formRef = ref(null)
const isEdit = ref(false)
const groups = ref([])
const tags = ref([])

// 上传请求头
const uploadHeaders = {
  'Authorization': 'Bearer ' + Cookies.get('token')
}

const form = reactive({
  name: '',
  phone: '',
  email: '',
  company: '',
  position: '',
  address: '',
  birthday: null,
  avatar: '',
  groupId: null,
  tagIds: [],
  isFavorite: false,
  notes: ''
})

const rules = {
  name: [{ required: true, message: '请输入姓名', trigger: 'blur' }],
  phone: [{ required: true, message: '请输入电话', trigger: 'blur' }]
}

// 加载分组和标签
const loadData = async () => {
  try {
    const [groupRes, tagRes] = await Promise.all([
      getGroupList(),
      getTagList()
    ])
    groups.value = groupRes.data || []
    tags.value = tagRes.data || []
  } catch (error) {
    console.error('加载数据失败：', error)
  }
}

// 标签变化处理（支持快速创建新标签）
const handleTagChange = async (values) => {
  // 检查是否有新创建的标签（字符串类型）
  const newTags = values.filter(v => typeof v === 'string')
  
  if (newTags.length > 0) {
    try {
      // 创建新标签
      for (const tagName of newTags) {
        const colors = ['#F56C6C', '#409EFF', '#67C23A', '#E6A23C', '#909399', '#FF69B4', '#9370DB', '#00CED1']
        const randomColor = colors[Math.floor(Math.random() * colors.length)]
        
        const res = await addTag({ name: tagName, color: randomColor })
        const newTagId = res.data
        
        // 替换form.tagIds中的字符串为新标签的ID
        const index = form.tagIds.indexOf(tagName)
        if (index > -1) {
          form.tagIds[index] = newTagId
        }
      }
      
      // 重新加载标签列表
      await loadData()
      ElMessage.success('新标签创建成功')
    } catch (error) {
      console.error('创建标签失败：', error)
    }
  }
}

// 重置表单
const resetForm = () => {
  Object.assign(form, {
    name: '',
    phone: '',
    email: '',
    company: '',
    position: '',
    address: '',
    birthday: null,
    avatar: '',
    groupId: null,
    tagIds: [],
    isFavorite: false,
    notes: ''
  })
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
const handleAvatarSuccess = (response) => {
  if (response.code === 200) {
    form.avatar = response.data.url
    ElMessage.success('头像上传成功')
  } else {
    ElMessage.error(response.message || '上传失败')
  }
}

// 提交
const handleSubmit = () => {
  formRef.value.validate(async (valid) => {
    if (valid) {
      loading.value = true
      try {
        if (isEdit.value) {
          await updateContact(props.contact.id, form)
          ElMessage.success('修改成功')
        } else {
          await addContact(form)
          ElMessage.success('添加成功')
        }
        emit('success')
        handleClose()
      } catch (error) {
        console.error('提交失败：', error)
      } finally {
        loading.value = false
      }
    }
  })
}

// 关闭
const handleClose = () => {
  visible.value = false
  emit('update:modelValue', false)
  resetForm()
}

// 监听显示状态
watch(() => props.modelValue, (val) => {
  visible.value = val
  if (val) {
    loadData()
    if (props.contact) {
      isEdit.value = true
      Object.assign(form, {
        ...props.contact,
        tagIds: props.contact.tags?.map(t => t.id) || []
      })
    } else {
      isEdit.value = false
      resetForm()
    }
  }
})

onMounted(() => {
  loadData()
})
</script>

<style scoped lang="scss">
.avatar-upload-wrapper {
  display: flex;
  align-items: center;
  gap: 15px;
}

.tag-tip {
  margin-top: 8px;
  font-size: 12px;
  color: #909399;
  line-height: 1.6;
  padding: 8px;
  background: #f5f7fa;
  border-radius: 4px;
}
</style>

