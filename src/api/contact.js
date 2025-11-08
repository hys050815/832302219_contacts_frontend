import request from '@/utils/request'

/**
 * 获取联系人列表
 */
export function getContactList(params) {
  return request({
    url: '/contacts',
    method: 'get',
    params
  })
}

/**
 * 获取联系人详情
 */
export function getContactDetail(id) {
  return request({
    url: `/contacts/${id}`,
    method: 'get'
  })
}

/**
 * 添加联系人
 */
export function addContact(data) {
  return request({
    url: '/contacts',
    method: 'post',
    data
  })
}

/**
 * 更新联系人
 */
export function updateContact(id, data) {
  return request({
    url: `/contacts/${id}`,
    method: 'put',
    data
  })
}

/**
 * 删除联系人
 */
export function deleteContact(id) {
  return request({
    url: `/contacts/${id}`,
    method: 'delete'
  })
}

/**
 * 切换收藏状态
 */
export function toggleFavorite(id) {
  return request({
    url: `/contacts/${id}/favorite`,
    method: 'put'
  })
}

/**
 * 获取生日列表
 */
export function getBirthdayList() {
  return request({
    url: '/contacts/birthdays',
    method: 'get'
  })
}

