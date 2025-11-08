<template>
  <div class="favorites-container">
    <div class="toolbar">
      <h2>收藏联系人</h2>
    </div>
    
    <el-card>
      <el-empty v-if="!loading && contactList.length === 0" description="暂无收藏的联系人" />
      
      <el-table
        v-else
        v-loading="loading"
        :data="contactList"
        style="width: 100%"
        stripe
        :header-cell-style="{ background: '#f5f7fa', color: '#333' }"
      >
        <el-table-column width="80" align="center">
          <template #default="{ row }">
            <el-avatar :src="row.avatar" :size="45">
              {{ row.name.charAt(0) }}
            </el-avatar>
          </template>
        </el-table-column>
        
        <el-table-column prop="name" label="姓名" min-width="150">
          <template #default="{ row }">
            <span class="name-text">{{ row.name }}</span>
          </template>
        </el-table-column>
        
        <el-table-column prop="phone" label="电话" min-width="150">
          <template #default="{ row }">
            <div class="phone-cell">
              <el-icon><Phone /></el-icon>
              <span>{{ row.phone }}</span>
            </div>
          </template>
        </el-table-column>
        
        <el-table-column prop="email" label="邮箱" min-width="220" show-overflow-tooltip>
          <template #default="{ row }">
            <span v-if="row.email" class="email-text">{{ row.email }}</span>
            <span v-else class="empty-text">未设置</span>
          </template>
        </el-table-column>
        
        <el-table-column label="分组" width="120" align="center">
          <template #default="{ row }">
            <el-tag v-if="row.groupName" size="small" effect="plain">
              {{ row.groupName }}
            </el-tag>
            <span v-else class="empty-text">-</span>
          </template>
        </el-table-column>
        
        <el-table-column label="操作" width="220" fixed="right" align="center">
          <template #default="{ row }">
            <div class="action-buttons">
              <el-button link type="primary" @click="handleView(row)">
                查看详情
              </el-button>
              <el-button link type="warning" @click="handleUnfavorite(row)">
                取消收藏
              </el-button>
            </div>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
    
    <ContactDetail
      v-model="showDetailDialog"
      :contact-id="currentContactId"
    />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { getContactList, toggleFavorite } from '@/api/contact'
import ContactDetail from '@/components/ContactDetail.vue'
import { Phone } from '@element-plus/icons-vue'

const loading = ref(false)
const contactList = ref([])
const showDetailDialog = ref(false)
const currentContactId = ref(null)

const loadContacts = async () => {
  loading.value = true
  try {
    const res = await getContactList({ isFavorite: true, pageSize: 1000 })
    contactList.value = res.data.records || []
  } catch (error) {
    console.error('加载失败：', error)
  } finally {
    loading.value = false
  }
}

const handleView = (row) => {
  currentContactId.value = row.id
  showDetailDialog.value = true
}

const handleUnfavorite = async (row) => {
  try {
    await toggleFavorite(row.id)
    ElMessage.success('已取消收藏')
    loadContacts()
  } catch (error) {
    console.error('操作失败：', error)
  }
}

onMounted(() => {
  loadContacts()
})
</script>

<style scoped lang="scss">
.favorites-container {
  .toolbar {
    margin-bottom: 20px;
    
    h2 {
      margin: 0;
      font-size: 24px;
      color: #333;
      font-weight: 600;
    }
  }
  
  .name-text {
    font-weight: 500;
    color: #303133;
  }
  
  .phone-cell {
    display: flex;
    align-items: center;
    gap: 6px;
    
    .el-icon {
      color: #409eff;
      font-size: 14px;
    }
  }
  
  .email-text {
    color: #606266;
  }
  
  .empty-text {
    color: #c0c4cc;
    font-size: 12px;
  }
  
  .action-buttons {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    white-space: nowrap;
  }
}

:deep(.el-table) {
  .el-table__body-wrapper {
    .el-table__row {
      &:hover {
        background-color: #f5f7fa;
      }
    }
  }
  
  .el-table__cell {
    padding: 12px 0;
  }
}
</style>

