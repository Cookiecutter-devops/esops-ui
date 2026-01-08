<!--
 * @Author: admin@attacker.club
 * @Date: 2022-07-07 13:42:00
 * @LastEditTime: 2022-07-10 23:39:20
 * @Description: 
-->
<template>

  <el-row>
    <el-col>
      <el-card>
        <Sunny style="width: 1em; height: 1em; margin-right: 8px" />
        <span>
          系统: {{ service.platform }}
        </span>
        <span>
          IP: {{ service.ip }}
        </span>

      </el-card>
    </el-col>
  </el-row>

</template>

<script>
export default {
  name: 'PanelSystem',
  props: {
    service: Object
  }
}
</script>


