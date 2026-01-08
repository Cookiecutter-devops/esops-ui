import request from '@/utils/request'

// 新增服务器
export function createServer(data) {
  return request({
    url: '/asset/servers/',
    method: 'post',
    data
  })
}

// 删除服务器
export function deleteServer(id) {
  return request({
    url: `/asset/servers/${id}/`,
    method: 'delete'
  })
}

// 批量删除服务器
export function deleteServers(ids) {
  ids = ids.join(",");
  return request({
    url: `/asset/servers/multiple_delete/?ids=${ids}`,
    method: 'delete'
    // data: { 'ids': ids }
  })
}

// 修改服务器
export function updateServer(id, data) {
  return request({
    url: `/asset/servers/${id}/`,
    method: 'put',
    data
  })
}

// 获取服务器列表
export function getServers(data) {
  return request({
    url: '/asset/servers/',
    method: 'get',
    params: data
  })
}

// 获取服务器详情
export function getServer(id) {
  return request({
    url: `/asset/servers/${id}/`,
    method: 'get'
  })
}

// 获取服务器类型列表
export function getServerType() {
  return request({
    url: '/asset/servers/type/',
    method: 'get'
  })
}

// 获取服务器
export function getServerStatus() {
  return request({
    url: "/asset/servers/status/",
    method: "get",
  })
}


export function getregionOptions() {
  return request({
    url: "/asset/servers/regionList/",
    method: "get",
  })
}

export function getIPOptions() {
  return request({
    url: "/asset/servers/ipList/",
    method: "get",
  })
}

 

// 获取资产管理员
export function getAssetsAdmin(data) {
  return request({
    url: `/assets/admin/?search=${data}`,
    method: 'get'
  })
}
