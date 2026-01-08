/*
 * @Author: admin@attacker.club
 * @Date: 2022-06-27 09:58:39
 * @LastEditTime: 2022-11-11 15:30:06
 * @Description:
 */
import axios from "axios"; // 引入axios模块
import { ElMessage} from "element-plus";
import { ElMessageBox } from "element-plus";
// import router from '@/router'
// 创建实例
const instance = axios.create({
  baseURL: process.env.VUE_APP_BASE_API, // 根据不同环境提供地址
  timeout: 50000, // 设置请求超时连接时间
});


// request拦截器：请求拦截
instance.interceptors.request.use(
    config => {

    console.log("请求接口:", process.env.VUE_APP_BASE_API + config.url);
    // 在请求被发送之前做些什么
    if (config.url !== "/user/login/") {
      let token = window.sessionStorage.getItem("token");
      if (token) {
        config.headers = {
          Authorization: "Bearer " + token,
          // 根据后端认证规则拼接token
        };
      }
    }
    config.headers["Content-Type"] = "application/json";
    return config;
  },
  (error) => {
    // 处理请求错误
    return Promise.reject(error);
  }
);

// 拦截器：响应拦截
instance.interceptors.response.use(
  (response) => {
    
    console.log("请求URL:", response.config.url,"状态码:", response.data.code);
    console.log("响应拦截处理:", response);
    const code = response.data.code;

    if (code == 20000) {
      return response.data;
    } else if (response.status == 204){
        return response
    } 
    else {
      ElMessage.error({
        message: response.data.errors,
        type: "error",
        duration: 3 * 1000,
      }); // 这里应根据后端返回消息显示
      return Promise.reject("error");
    }
  },
  (error) => {
    if (error.code == "ERR_NETWORK"  || error.name== "AxiosError") {
        console.log("error.response:",error)
      ElMessage.error("请求服务端异常：" + error.message);
      return Promise.reject(error);
    }
    // 处理响应错误（catch）
    if ( error.response.status === 401  && error.response.config.url === "/user/login/") {
        console.log("401", error)
        ElMessage.error("登录失败: " + error.response.data.errors);
    
    } else if  ( error.response.status === 401 && error.response.config.url !== "/user/login/") {
        console.log("401", error)
        ElMessageBox.confirm(
        '登录状态过期了哦，您可以继续留在该页面，或者重新登录',
        '系统提示',
        {
          confirmButtonText: '重新登录',
          cancelButtonText: '取消',
          type: 'warning'
        }
      ).then(() => {
        window.sessionStorage.clear() // 释放存储会话
        location.reload() 
      })
    }  else{
         ElMessage.error("请求服务端异常：" + error.message);
    }
    return Promise.reject(error);
  }
);

// 暴露函数
export default instance;
