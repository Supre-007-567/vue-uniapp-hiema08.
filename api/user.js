import { request } from "@/utils/request.js"

//登录
export const apiLogin = (data={}) =>{
  return request({
    url:'/Wechat/login',
    method:'post',
    data
  })
}