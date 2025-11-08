<template>
  <el-dialog
    v-model="visible"
    title="联系人详情"
    width="500px"
    @close="handleClose"
  >
    <div v-loading="loading" class="contact-detail">
      <div v-if="contact" class="detail-content">
        <div class="avatar-section">
          <el-avatar :src="contact.avatar" :size="80">
            {{ contact.name?.charAt(0) }}
          </el-avatar>
          <h3>{{ contact.name }}</h3>
          <el-button
            v-if="contact.isFavorite"
            text
            type="danger"
            :icon="StarFilled"
            @click="handleToggleFavorite"
          >
            已收藏
          </el-button>
          <el-button
            v-else
            text
            :icon="Star"
            @click="handleToggleFavorite"
          >
            收藏
          </el-button>
        </div>
        
        <el-descriptions :column="1" border>
          <el-descriptions-item label="电话">
            <el-link :href="`tel:${contact.phone}`">
              {{ contact.phone }}
            </el-link>
          </el-descriptions-item>
          
          <el-descriptions-item v-if="contact.email" label="邮箱">
            <el-link :href="`mailto:${contact.email}`">
              {{ contact.email }}
            </el-link>
          </el-descriptions-item>
          
          <el-descriptions-item v-if="contact.company" label="公司">
            {{ contact.company }}
          </el-descriptions-item>
          
          <el-descriptions-item v-if="contact.position" label="职位">
            {{ contact.position }}
          </el-descriptions-item>
          
          <el-descriptions-item v-if="contact.address" label="地址">
            {{ contact.address }}
          </el-descriptions-item>
          
          <el-descriptions-item v-if="contact.birthday" label="生日">
            {{ contact.birthday }}
          </el-descriptions-item>
          
          <el-descriptions-item v-if="contact.groupName" label="分组">
            <el-tag>{{ contact.groupName }}</el-tag>
          </el-descriptions-item>
          
          <el-descriptions-item v-if="contact.tags?.length" label="标签">
            <el-tag
              v-for="tag in contact.tags"
              :key="tag.id"
              :style="{ backgroundColor: tag.color, borderColor: tag.color, color: '#fff' }"
              style="margin-right: 8px"
              effect="dark"
            >
              {{ tag.name }}
            </el-tag>
          </el-descriptions-item>
          
          <el-descriptions-item v-if="contact.notes" label="备注">
            {{ contact.notes }}
          </el-descriptions-item>
        </el-descriptions>
      </div>
    </div>
  </el-dialog>
</template>

<script setup>
import { ref, watch } from 'vue'
import { ElMessage } from 'element-plus'
import { getContactDetail, toggleFavorite } from '@/api/contact'
import { Star, StarFilled } from '@element-plus/icons-vue'

const props = defineProps({
  modelValue: Boolean,
  contactId: Number
})

const emit = defineEmits(['update:modelValue'])

const visible = ref(false)
const loading = ref(false)
const contact = ref(null)

// 加载详情
const loadDetail = async () => {
  if (!props.contactId) return
  
  loading.value = true
  try {
    const res = await getContactDetail(props.contactId)
    contact.value = res.data
  } catch (error) {
    console.error('加载详情失败：', error)
  } finally {
    loading.value = false
  }
}

// 切换收藏
const handleToggleFavorite = async () => {
  try {
    await toggleFavorite(props.contactId)
    contact.value.isFavorite = !contact.value.isFavorite
    ElMessage.success(contact.value.isFavorite ? '已收藏' : '已取消收藏')
  } catch (error) {
    console.error('操作失败：', error)
  }
}

// 关闭
const handleClose = () => {
  visible.value = false
  emit('update:modelValue', false)
  contact.value = null
}

// 监听显示状态
watch(() => props.modelValue, (val) => {
  visible.value = val
  if (val) {
    loadDetail()
  }
})
</script>

<style scoped lang="scss">
.contact-detail {
  .detail-content {
    .avatar-section {
      text-align: center;
      padding: 20px 0;
      border-bottom: 1px solid #eee;
      margin-bottom: 20px;
      
      h3 {
        margin: 10px 0;
        font-size: 20px;
      }
    }
  }
}
</style>

