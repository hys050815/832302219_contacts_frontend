<template>
  <el-container class="layout-container">
    <!-- 侧边栏 -->
    <el-aside width="250px" class="sidebar">
      <div class="logo">
        <el-icon><Avatar /></el-icon>
        <span>联系人管理</span>
      </div>
      
      <el-menu
        :default-active="activeMenu"
        router
        class="sidebar-menu"
      >
        <el-menu-item index="/contacts">
          <el-icon><User /></el-icon>
          <span>全部联系人</span>
          <el-badge v-if="totalCount > 0" :value="totalCount" class="badge" />
        </el-menu-item>
        
        <el-menu-item index="/favorites">
          <el-icon><Star /></el-icon>
          <span>收藏联系人</span>
        </el-menu-item>
        
        <el-menu-item index="/birthdays">
          <el-icon><Present /></el-icon>
          <span>生日提醒</span>
        </el-menu-item>
        
        <el-divider />
        
        <div class="menu-title">
          <span>分组</span>
          <el-button
            text
            :icon="Plus"
            @click="showGroupDialog = true"
          />
        </div>
        
        <el-menu-item
          v-for="group in groups"
          :key="group.id"
          :index="`/contacts?groupId=${group.id}`"
          class="group-menu-item"
        >
          <div class="group-content" @click="filterByGroup(group.id)">
            <span class="group-icon">
              {{ getGroupIcon(group.icon) }}
            </span>
            <span class="group-name">{{ group.name }}</span>
          </div>
          <div class="group-actions">
            <el-badge v-if="group.count > 0" :value="group.count" />
            <el-icon 
              class="delete-icon" 
              @click.stop="handleDeleteGroup(group)"
              title="删除分组"
            >
              <Close />
            </el-icon>
          </div>
        </el-menu-item>
      </el-menu>
    </el-aside>
    
    <!-- 主内容区 -->
    <el-container>
      <!-- 顶部导航 -->
      <el-header class="header">
        <div class="header-left">
          <el-input
            v-model="searchKeyword"
            placeholder="搜索联系人..."
            :prefix-icon="Search"
            clearable
            style="width: 300px"
            @input="handleSearch"
          />
        </div>
        
        <div class="header-right">
          <el-button :icon="Download" @click="handleExport">导出</el-button>
          <el-button :icon="Upload" @click="showImportDialog = true">导入</el-button>
          
          <el-dropdown @command="handleCommand">
            <div class="user-avatar">
              <el-avatar :src="userInfo?.avatar">
                {{ userInfo?.username?.charAt(0).toUpperCase() }}
              </el-avatar>
              <span>{{ userInfo?.username }}</span>
            </div>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item command="profile">
                  <el-icon><User /></el-icon>
                  个人中心
                </el-dropdown-item>
                <el-dropdown-item command="logout" divided>
                  <el-icon><SwitchButton /></el-icon>
                  退出登录
                </el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </div>
      </el-header>
      
      <!-- 内容区域 -->
      <el-main class="main-content">
        <router-view @refresh="loadData" />
      </el-main>
    </el-container>
    
    <!-- 分组管理对话框 -->
    <el-dialog
      v-model="showGroupDialog"
      title="添加分组"
      width="500px"
    >
      <el-form :model="groupForm" label-width="80px">
        <el-form-item label="分组名称" required>
          <el-input 
            v-model="groupForm.name" 
            placeholder="例如：家人、朋友、同事、客户" 
            clearable
          />
        </el-form-item>
        
        <el-form-item label="分组图标">
          <el-select v-model="groupForm.icon" placeholder="选择图标" style="width: 100%">
            <el-option label="📁 文件夹（默认）" value="folder" />
            <el-option label="👨‍👩‍👧‍👦 家人" value="family" />
            <el-option label="👥 朋友" value="friends" />
            <el-option label="💼 同事" value="work" />
            <el-option label="🤝 客户" value="customer" />
            <el-option label="🎓 同学" value="student" />
            <el-option label="⭐ 重要" value="star" />
          </el-select>
        </el-form-item>
      </el-form>
      
      <template #footer>
        <el-button @click="showGroupDialog = false">取消</el-button>
        <el-button type="primary" @click="handleAddGroup">确定</el-button>
      </template>
    </el-dialog>
    
    <!-- 导入对话框 -->
    <ImportDialog
      v-model="showImportDialog"
      @success="handleImportSuccess"
    />
  </el-container>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { useUserStore } from '@/stores/user'
import { getGroupList, addGroup, deleteGroup } from '@/api/group'
import { exportContacts } from '@/api/file'
import ImportDialog from '@/components/ImportDialog.vue'
import Cookies from 'js-cookie'
import {
  Avatar, User, Star, Present, Folder, Plus,
  Search, Download, Upload, SwitchButton, Close
} from '@element-plus/icons-vue'

const router = useRouter()
const route = useRoute()
const userStore = useUserStore()

const userInfo = computed(() => userStore.userInfo)
const activeMenu = computed(() => route.path)

const searchKeyword = ref('')
const groups = ref([])
const totalCount = ref(0)
const showGroupDialog = ref(false)
const showImportDialog = ref(false)

const groupForm = reactive({
  name: '',
  icon: 'folder'
})

// 加载分组列表
const loadGroups = async () => {
  try {
    const res = await getGroupList()
    groups.value = res.data || []
  } catch (error) {
    console.error('加载分组失败：', error)
  }
}

// 加载数据
const loadData = () => {
  loadGroups()
}

// 搜索
const handleSearch = () => {
  router.push({ path: '/contacts', query: { keyword: searchKeyword.value } })
}

// 获取分组图标
const getGroupIcon = (icon) => {
  const iconMap = {
    'folder': '📁',
    'user': '👥',
    'family': '👨‍👩‍👧‍👦',
    'friends': '👥',
    'work': '💼',
    'customer': '🤝',
    'student': '🎓',
    'star': '⭐'
  }
  return iconMap[icon] || '📁'
}

// 按分组筛选
const filterByGroup = (groupId) => {
  router.push({ path: '/contacts', query: { groupId } })
}

// 添加分组
const handleAddGroup = async () => {
  if (!groupForm.name) {
    ElMessage.warning('请输入分组名称')
    return
  }
  
  try {
    await addGroup(groupForm)
    ElMessage.success('添加成功')
    showGroupDialog.value = false
    groupForm.name = ''
    groupForm.icon = 'folder'
    loadGroups()
  } catch (error) {
    console.error('添加分组失败：', error)
  }
}

// 删除分组
const handleDeleteGroup = (group) => {
  ElMessageBox.confirm(
    `确定要删除分组"${group.name}"吗？该分组下的联系人不会被删除。`, 
    '提示', 
    {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    }
  ).then(async () => {
    try {
      await deleteGroup(group.id)
      ElMessage.success('删除成功')
      loadGroups()
    } catch (error) {
      console.error('删除分组失败：', error)
    }
  }).catch(() => {})
}

// 导出
const handleExport = async () => {
  try {
    ElMessage.info('正在导出，请稍候...')
    
    const response = await exportContacts()
    
    // 创建Blob对象
    const blob = new Blob([response], {
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    })
    
    // 创建下载链接
    const url = window.URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = '联系人列表.xlsx'
    document.body.appendChild(link)
    link.click()
    
    // 清理
    document.body.removeChild(link)
    window.URL.revokeObjectURL(url)
    
    ElMessage.success('导出成功')
  } catch (error) {
    console.error('导出失败：', error)
    ElMessage.error('导出失败')
  }
}

// 导入成功
const handleImportSuccess = (count) => {
  ElMessage.success(`导入成功，共导入${count}条数据`)
  loadData()
}

// 下拉菜单命令
const handleCommand = (command) => {
  if (command === 'profile') {
    router.push('/profile')
  } else if (command === 'logout') {
    ElMessageBox.confirm('确定要退出登录吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    }).then(() => {
      userStore.logout()
      router.push('/login')
      ElMessage.success('已退出登录')
    }).catch(() => {})
  }
}

onMounted(() => {
  userStore.getUserDetail()
  loadData()
})
</script>

<style scoped lang="scss">
.layout-container {
  height: 100vh;
}

.sidebar {
  background: #fff;
  border-right: 1px solid #e6e6e6;
  
  .logo {
    display: flex;
    align-items: center;
    height: 60px;
    padding: 0 20px;
    font-size: 18px;
    font-weight: bold;
    color: #409eff;
    border-bottom: 1px solid #e6e6e6;
    
    .el-icon {
      font-size: 24px;
      margin-right: 10px;
    }
  }
  
  .sidebar-menu {
    border: none;
  }
  
  .menu-title {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 10px 20px;
    font-size: 14px;
    color: #999;
  }
  
  .badge {
    margin-left: auto;
  }
  
  .group-menu-item {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-right: 10px !important;
    
    .group-content {
      flex: 1;
      display: flex;
      align-items: center;
      cursor: pointer;
      
      .group-icon {
        font-size: 18px;
        margin-right: 8px;
        display: inline-block;
      }
      
      .group-name {
        flex: 1;
      }
    }
    
    .group-actions {
      display: flex;
      align-items: center;
      gap: 8px;
      height: 100%;
      
      .el-badge {
        line-height: 1;
      }
    }
    
    .delete-icon {
      opacity: 0;
      color: #f56c6c;
      cursor: pointer;
      padding: 4px;
      font-size: 16px;
      transition: opacity 0.3s;
      
      &:hover {
        background: #fee;
        border-radius: 4px;
      }
    }
    
    &:hover {
      background-color: #f5f7fa;
      
      .delete-icon {
        opacity: 1;
      }
    }
    
    &.is-active {
      background-color: #ecf5ff !important;
    }
  }
}

.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #fff;
  border-bottom: 1px solid #e6e6e6;
  padding: 0 20px;
  
  .header-right {
    display: flex;
    align-items: center;
    gap: 10px;
    
    .user-avatar {
      display: flex;
      align-items: center;
      gap: 10px;
      cursor: pointer;
      padding: 5px 10px;
      border-radius: 4px;
      transition: background 0.3s;
      
      &:hover {
        background: #f5f5f5;
      }
    }
  }
}

.main-content {
  background: #f5f5f5;
  padding: 20px;
}

// 对话框样式优化
:deep(.el-dialog) {
  border-radius: 8px;
}
</style>

