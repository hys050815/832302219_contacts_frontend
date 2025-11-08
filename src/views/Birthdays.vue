<template>
  <div class="birthdays-container">
    <div class="toolbar">
      <h2>生日提醒</h2>
      <span class="subtitle">本月生日的联系人</span>
    </div>
    
    <el-card>
      <el-empty v-if="!loading && birthdayList.length === 0" description="本月没有过生日的联系人" />
      
      <div v-else class="birthday-list">
        <el-card
          v-for="contact in birthdayList"
          :key="contact.id"
          class="birthday-card"
          shadow="hover"
        >
          <div class="birthday-content">
            <el-avatar :src="contact.avatar" :size="60">
              {{ contact.name.charAt(0) }}
            </el-avatar>
            
            <div class="info">
              <h3>{{ contact.name }}</h3>
              <p><el-icon><Phone /></el-icon> {{ contact.phone }}</p>
              <p><el-icon><Calendar /></el-icon> {{ contact.birthday }}</p>
            </div>
            
            <div class="actions">
              <el-button type="primary" @click="handleView(contact)">
                查看详情
              </el-button>
            </div>
          </div>
        </el-card>
      </div>
    </el-card>
    
    <ContactDetail
      v-model="showDetailDialog"
      :contact-id="currentContactId"
    />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getBirthdayList } from '@/api/contact'
import ContactDetail from '@/components/ContactDetail.vue'
import { Phone, Calendar } from '@element-plus/icons-vue'

const loading = ref(false)
const birthdayList = ref([])
const showDetailDialog = ref(false)
const currentContactId = ref(null)

const loadBirthdays = async () => {
  loading.value = true
  try {
    const res = await getBirthdayList()
    birthdayList.value = res.data || []
  } catch (error) {
    console.error('加载失败：', error)
  } finally {
    loading.value = false
  }
}

const handleView = (contact) => {
  currentContactId.value = contact.id
  showDetailDialog.value = true
}

onMounted(() => {
  loadBirthdays()
})
</script>

<style scoped lang="scss">
.birthdays-container {
  .toolbar {
    margin-bottom: 20px;
    
    h2 {
      margin: 0;
      font-size: 24px;
      color: #333;
    }
    
    .subtitle {
      display: block;
      margin-top: 5px;
      font-size: 14px;
      color: #999;
    }
  }
  
  .birthday-list {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
    gap: 20px;
    
    .birthday-card {
      .birthday-content {
        display: flex;
        align-items: center;
        gap: 15px;
        
        .info {
          flex: 1;
          
          h3 {
            margin: 0 0 10px;
            font-size: 18px;
          }
          
          p {
            margin: 5px 0;
            font-size: 14px;
            color: #666;
            display: flex;
            align-items: center;
            gap: 5px;
          }
        }
      }
    }
  }
}
</style>

