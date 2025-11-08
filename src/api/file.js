import request from '@/utils/request'

/**
 * 上传文件
 */
export function uploadFile(file) {
  const formData = new FormData()
  formData.append('file', file)
  return request({
    url: '/file/upload',
    method: 'post',
    data: formData,
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  })
}

/**
 * 导入联系人
 */
export function importContacts(file) {
  const formData = new FormData()
  formData.append('file', file)
  return request({
    url: '/file/import',
    method: 'post',
    data: formData,
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  })
}

/**
 * 导出联系人
 */
export function exportContacts() {
  return request({
    url: '/file/export',
    method: 'get',
    responseType: 'blob'
  })
}

/**
 * 下载模板
 */
export function downloadTemplate() {
  return request({
    url: '/file/template',
    method: 'get',
    responseType: 'blob'
  })
}

