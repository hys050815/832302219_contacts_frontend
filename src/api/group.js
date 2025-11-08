import request from '@/utils/request'

/**
 * 获取分组列表
 */
export function getGroupList() {
  return request({
    url: '/groups',
    method: 'get'
  })
}

/**
 * 添加分组
 */
export function addGroup(data) {
  return request({
    url: '/groups',
    method: 'post',
    data
  })
}

/**
 * 更新分组
 */
export function updateGroup(id, data) {
  return request({
    url: `/groups/${id}`,
    method: 'put',
    data
  })
}

/**
 * 删除分组
 */
export function deleteGroup(id) {
  return request({
    url: `/groups/${id}`,
    method: 'delete'
  })
}

