<template>
  <div class="contacts-container">
    <div class="toolbar">
      <div class="toolbar-left">
        <h2>联系人列表</h2>
      </div>
      <div class="toolbar-right">
        <el-button type="primary" :icon="Plus" @click="handleAdd">
          添加联系人
        </el-button>
      </div>
    </div>
    
    <el-card class="contacts-card">
      <!-- 表格 -->
      <el-table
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
        
        <el-table-column prop="name" label="姓名" min-width="120">
          <template #default="{ row }">
            <div class="name-cell">
              <span class="name-text">{{ row.name }}</span>
              <el-icon
                v-if="row.isFavorite"
                class="star-icon"
                color="#f56c6c"
              >
                <StarFilled />
              </el-icon>
            </div>
          </template>
        </el-table-column>
        
        <el-table-column prop="phone" label="电话" min-width="140">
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
        
        <el-table-column label="标签" min-width="180">
          <template #default="{ row }">
            <div v-if="row.tags && row.tags.length > 0" class="tags-cell">
              <el-tag
                v-for="tag in row.tags"
                :key="tag.id"
                :style="{ backgroundColor: tag.color, borderColor: tag.color }"
                size="small"
                effect="dark"
              >
                {{ tag.name }}
              </el-tag>
            </div>
            <span v-else class="empty-text">无标签</span>
          </template>
        </el-table-column>
        
        <el-table-column label="操作" width="220" fixed="right" align="center">
          <template #default="{ row }">
            <div class="action-buttons">
              <el-button
                link
                type="primary"
                :icon="View"
                size="small"
                @click="handleView(row)"
              >
                查看
              </el-button>
              <el-button
                link
                type="success"
                :icon="Edit"
                size="small"
                @click="handleEdit(row)"
              >
                编辑
              </el-button>
              <el-button
                link
                type="danger"
                :icon="Delete"
                size="small"
                @click="handleDelete(row)"
              >
                删除
              </el-button>
            </div>
          </template>
        </el-table-column>
      </el-table>
      
      <!-- 分页 -->
      <div class="pagination">
        <el-pagination
          v-model:current-page="queryParams.current"
          v-model:page-size="queryParams.pageSize"
          :total="total"
          :page-sizes="[10, 20, 50, 100]"
          layout="total, sizes, prev, pager, next, jumper"
          @size-change="loadContacts"
          @current-change="loadContacts"
        />
      </div>
    </el-card>
    
    <!-- 联系人表单对话框 -->
    <ContactForm
      v-model="showFormDialog"
      :contact="currentContact"
      @success="handleFormSuccess"
    />
    
    <!-- 联系人详情对话框 -->
    <ContactDetail
      v-model="showDetailDialog"
      :contact-id="currentContactId"
    />
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { getContactList, deleteContact } from '@/api/contact'
import ContactForm from '@/components/ContactForm.vue'
import ContactDetail from '@/components/ContactDetail.vue'
import {
  Plus, View, Edit, Delete, StarFilled, Phone
} from '@element-plus/icons-vue'

const route = useRoute()

const loading = ref(false)
const contactList = ref([])
const total = ref(0)
const showFormDialog = ref(false)
const showDetailDialog = ref(false)
const currentContact = ref(null)
const currentContactId = ref(null)

const queryParams = reactive({
  current: 1,
  pageSize: 10,
  keyword: '',
  groupId: null,
  tagId: null,
  isFavorite: null
})

// 加载联系人列表
const loadContacts = async () => {
  loading.value = true
  try {
    const res = await getContactList(queryParams)
    contactList.value = res.data.records || []
    total.value = res.data.total || 0
  } catch (error) {
    console.error('加载联系人列表失败：', error)
  } finally {
    loading.value = false
  }
}

// 添加
const handleAdd = () => {
  currentContact.value = null
  showFormDialog.value = true
}

// 查看
const handleView = (row) => {
  currentContactId.value = row.id
  showDetailDialog.value = true
}

// 编辑
const handleEdit = (row) => {
  currentContact.value = { ...row }
  showFormDialog.value = true
}

// 删除
const handleDelete = (row) => {
  ElMessageBox.confirm(`确定要删除联系人"${row.name}"吗？`, '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(async () => {
    try {
      await deleteContact(row.id)
      ElMessage.success('删除成功')
      loadContacts()
    } catch (error) {
      console.error('删除失败：', error)
    }
  }).catch(() => {})
}

// 表单提交成功
const handleFormSuccess = () => {
  loadContacts()
}

// 监听路由参数变化
watch(() => route.query, (newQuery) => {
  queryParams.keyword = newQuery.keyword || ''
  queryParams.groupId = newQuery.groupId ? Number(newQuery.groupId) : null
  queryParams.tagId = newQuery.tagId ? Number(newQuery.tagId) : null
  queryParams.current = 1
  loadContacts()
}, { immediate: true })

onMounted(() => {
  loadContacts()
})
</script>

<style scoped lang="scss">
.contacts-container {
  .toolbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 20px;
    
    h2 {
      margin: 0;
      font-size: 24px;
      color: #333;
      font-weight: 600;
    }
  }
  
  .contacts-card {
    border-radius: 8px;
    
    .name-cell {
      display: flex;
      align-items: center;
      gap: 8px;
      
      .name-text {
        font-weight: 500;
        color: #303133;
      }
      
      .star-icon {
        font-size: 16px;
      }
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
    
    .tags-cell {
      display: flex;
      gap: 6px;
      flex-wrap: wrap;
      
      .el-tag {
        margin: 0;
      }
    }
    
    .pagination {
      display: flex;
      justify-content: flex-end;
      margin-top: 20px;
    }
    
    .action-buttons {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 4px;
      white-space: nowrap;
    }
  }
}

// 优化表格样式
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

