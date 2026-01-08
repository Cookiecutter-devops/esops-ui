<template>
  <div>
    <el-container style="height: 100vh">
      <!-- 侧边栏，定义默认宽度 -->
      <!-- <el-aside class="aside" :width="asideWidth"> -->
      <el-aside class="aside" :width="isCollapse ? '64px' : '200px'">
        <el-affix class="aside-affix" :z-index="999">
          <div class="aside-logo">
            <!-- logo图片 -->
            <el-image class="logo-image" :src="logo" />
            <!-- 平台名:折叠后不显示 -->
            <span class="logo-name" v-if="isTitle">EZOps platform</span>
          </div>
        </el-affix>
        <!-- 菜单导航栏 -->
        <!-- router，使用vue-router模式，启用该模式会在激活导航是以index作为path进行路由跳转 -->
        <!-- default-active 当前激活菜单的index，将菜单栏与访问路径做了对应关系 -->
        <!-- collapse 是否折叠 -->
        <el-menu
          class="aside-menu"
          router
          :default-active="$route.path"
          :collapse="isCollapse"
          background-color="#131b27"
          text-color="#bfcbd9"
          active-text-color="#20a0ff"
        >
          <!-- for循环路由规则 -->
          <div v-for="menu in $router.options.routes" :key="menu">
            <!-- <div v-for="menu in routers" :key="menu"> -->
            <!-- 处理子路由只有1条的情况，如概要、工作流 -->
            <el-menu-item
              class="aside-menu-item"
              v-if="menu.children && menu.children.length == 1"
              :index="menu.children[0].path"
            >
              <!-- 引入栏目图标 -->
              <!-- 全局导入组件的引入方式 -->
              <el-icon><component :is="menu.children[0].icon" /></el-icon>
              <!-- 引入栏目标题 -->
              <template #title>
                {{ menu.children[0].name }}
              </template>
            </el-menu-item>
            <!-- 处理有多个子路由的情况，如集群、工作负载、负载均衡等 -->
            <el-sub-menu
              class="aside-submenu"
              v-else-if="menu.children && menu.children.length > 1"
              :index="menu.path"
            >
              <!-- 处理父栏目的图标和标题 -->
              <template #title>
                <el-icon><component :is="menu.icon" /></el-icon>
                <span :class="[isCollapse ? 'is-collapse' : '']">{{
                  menu.name
                }}</span>
              </template>
              <!-- 子栏目展示 -->
              <el-menu-item
                class="aside-menu-childitem"
                v-for="child in menu.children"
                :key="child"
                :index="child.path"
              >
                <template #title>
                  <span>{{ child.name }}</span>
                </template>
              </el-menu-item>
            </el-sub-menu>
          </div>
        </el-menu>
      </el-aside>
      <el-container>
        <el-header class="header">
          <el-row :gutter="20">
            <el-col :span="1.2">
              <!-- 折叠按钮 -->
              <div class="header-collapse" @click="onCollapse">
                <el-icon
                  ><component :is="isCollapse ? 'expand' : 'fold'"
                /></el-icon>
              </div>
            </el-col>
            <el-col :span="10">
              <!-- 面包屑 -->
              <div class="header-breadcrumb">
                <el-breadcrumb separator="/">
                  <!-- 当点击了首页，直接跳转到/根路径 -->
                  <!-- <el-breadcrumb-item :to="{ path: '/' }"
                    >首页</el-breadcrumb-item> -->

                  <template
                    v-for="(item, index) in this.$route.matched"
                    :key="index">
                    <!-- 如果route定义有name  -->
                    <el-breadcrumb-item v-if="item.name">
                      {{ item.name }}
                    </el-breadcrumb-item>
                  </template>
                </el-breadcrumb>
              </div>
            </el-col>
            <el-col class="header-menu" :span="24">
              <!-- 用户信息 -->
              <el-dropdown>
                <!-- 头像及用户名 -->
                <div class="header-dropdown">
                  <el-image class="avator-image" :src="avator" />
                 <span >{{ username }}</span>
                  <el-icon class="el-icon--right">
                    <arrow-down />
                  </el-icon>
                </div>
                <!-- 下拉框内容 -->
                <template #dropdown>
                  <el-dropdown-menu>
                    <el-dropdown-item @click="UserPasswordDialog = true"
                      >修改密码</el-dropdown-item
                    >
                    <el-dropdown-item @click="logout"
                      >退出登录</el-dropdown-item
                    >
                  </el-dropdown-menu>
                </template>
              </el-dropdown>
            </el-col>
          </el-row>
        </el-header>
        <el-main class="main">
          <!-- 路由占位符 -->
          <router-view></router-view>
        </el-main>
        <el-footer class="footer">
          <el-icon style="font-size: 16px; top: 2px; right: 2px"
            ><Place
          /></el-icon>
          <a>2022 EZops</a>
        </el-footer>
      </el-container>
    </el-container>
  </div>



  <UserPassword v-model:visible="UserPasswordDialog"></UserPassword>
</template>

<script>
import UserPassword from "@/components/UserPassword";
export default {
  name: "EZOpsLayout",
  components: {
    UserPassword
  },
  data() {
    return {
      isTitle: true, // 是否显示标题,
      //导入头像图片
      avator: require("@/assets/header/anonymous.jpeg"),
      //导入logo图片
      logo: require("@/assets/kubernetes-cluster.png"),
      //控制侧边栏折叠
      isCollapse: false,
      //定义侧边栏宽度,
      asideWidth: "220px",
      //路由规则
      routers: [],
      UserPasswordDialog: false,
    };
  },
  beforeMount() {
    window.addEventListener("resize", this.handleResize);
    // 使用useRouter().options.routes方法来获取路由规则
    //  this.routers = useRouter().options.routes;
  },
  computed: {
    // 获取username
    username() {
      let username = sessionStorage.getItem("username");
      // 三元运算
      return username ? username : "未知";
    },
  },
  methods: {
    logout() {
      window.sessionStorage.clear();
      this.$router.push("/login");
    },
    
    //控制折叠
    onCollapse() {
      this.isCollapse = !this.isCollapse;
      this.isTitle = !this.isCollapse;
      console.log(this.isTitle);
    },
    handleResize() {
      this.fullWidth = document.documentElement.clientWidth;
      // 页面宽度小于1000px时，不显示地图
      if (this.fullWidth < 1000) {
        this.isCollapse = true;
        this.isTitle = !this.isCollapse; // 如果折叠则不显示标题
        console.log(
          "%c%s",
          "color: red; font-size: 8px;",
          "Windows resize小于1000: ",
          this.fullWidth
        );
      } else {
        this.isCollapse = false;
        this.isTitle = !this.isCollapse; // 如果折叠则不显示标题
        console.log(
          "%c%s",
          "color: red; font-size: 8px;",
          "Windows resize大于1000: ",
          this.fullWidth
        );
      }
    },
  },
};
</script>

<style scoped>
.aside {
  /* 控制侧边栏折叠速度 */
  transition: all 0.5s;
  background-color: #131b27;
}
/* 固钉、以及logo图片和平台名的属性 */
.aside-logo {
  background-color: #131b27;
  height: 60px;
  color: white;
}
/* logo图片属性 */
.logo-image {
  width: 40px;
  height: 40px;
  top: 12px;
  padding-left: 12px;
}
/* 平台名属性 */
.logo-name {
  font-size: 10px;
  font-weight: bold;
  padding: 10px;
}
/* 滚动条不展示 */
.aside::-webkit-scrollbar {
  display: none;
}
/* 修正边框，让边框不要有溢出 */
.aside-affix {
  border-bottom-width: 0;
}
.aside-menu {
  border-right-width: 0;
}
/* 菜单栏的位置以及颜色 */
/* is-active表示被选中 */
.aside-menu-item.is-active {
  background-color: #1f2a3a;
}
.aside-menu-item:hover {
  background-color: #142c4e;
}
.aside-menu-childitem {
  padding-left: 40px !important;
}
.aside-menu-childitem.is-active {
  background-color: #1f2a3a;
}
.aside-menu-childitem:hover {
  background-color: #142c4e;
}
/* header的属性 */
.header {
  z-index: 999;
  line-height: 60px;
  font-size: 24px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.12), 0 0 6px rgba(0, 0, 0, 0.04);
}
.header-collapse {
  cursor: pointer;
}
/* 面包屑 */
.header-breadcrumb {
  padding-top: 0.9em;
}
/* 用户信息 */
.header-menu {
  text-align: right;
  margin-top: -50px;
}
/* 折叠属性 */
.is-collapse {
  display: none;
}
/* 用户信息下拉框 */
.header-dropdown {
  line-height: 60px;
  cursor: pointer;
  /* font-size: 12px;
  text-align: center; */

}

/* 处理头像 */
.avator-image {
  /* top: 12px; */
  width: 40px;
  height: 40px;
  border-radius: 20%;
  margin-right: 8px;
}
.main {
  padding: 10px;
}
.footer {
  z-index: 999;
  color: rgb(185, 183, 183);
  font-size: 14px;
  text-align: center;
  line-height: 60px;
}
</style>
