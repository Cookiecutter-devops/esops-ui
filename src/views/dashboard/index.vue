<!--
 * @Author: admin@attacker.club
 * @Date: 2022-10-17 11:42:08
 * @LastEditTime: 2022-11-11 07:35:50
 * @Description: 
-->
<template>
  <div class="dashboard-container">
    <Panel-Sytem :service="service"  />
    <!-- <Panel-Layout /> -->
  </div>
</template>

<script>

import PanelSytem from './components/PanelSytem'

export default {
    name:"test-dashboard",
  components: {
    PanelSytem,
  },
  data() {
    return {
      service: {
        platform: 'Linux-4.19.91-24.1.al7.x86_64-x86_64-with-glibc2',
        ip: '10.244.0.63',
        users: 6,
        hosts: 3,
        apps: 3
      },
    }
  },
}
</script>


<style scoped>
.dashboard-editor-container {
  padding: 32px;
  background-color: rgb(240, 242, 245);
  position: relative;
}
</style>
