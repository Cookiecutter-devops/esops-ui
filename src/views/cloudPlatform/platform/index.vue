<template>
  <el-card class="box-card">
    <el-form ref="form"
             :model="form"
             inline>

      <el-form-item prop="search">
        <el-input v-model="form.search"
                  clearable
                  style="width:200px"
                  prefix-icon="search"
                  placeholder="输入名称" />
      </el-form-item>

      <el-form-item>
        <el-button type="success"
                   icon="search"
                   size="small"
                   @click="search(form)">搜索</el-button>
        <el-button type="warning"
                   icon="refresh-left"
                   size="small"
                   @click="resetForm()">重置</el-button>
      </el-form-item>

    </el-form>

    <el-button
               type="primary"
               style="margin-bottom:20px"
               icon="Edit"
            size="small"
               @click="createPlatform()">新增</el-button>

    <!--表单组件-->
    <el-table ref="table"
              :data="tableData"
              style="width: 100%"
              row-key="id"
              highlight-current-row>

      <el-table-column prop="name"
                       label="名称"
                       min-width="100"
                       show-overflow-tooltip />

      <el-table-column prop="desc"
                       label="备注"
                       min-width="100"
                       show-overflow-tooltip />

      <el-table-column fixed="right"
                       align="center"
                       label="操作"
                       width="220">
        <template #default="scope">
          <el-button
                     type="primary"
                     icon="edit"
                     size="small"
                     @click="updatePlatform(scope.row)">编辑</el-button>
          <el-button 
                     type="danger"
                     icon="delete"
                     size="small"
                     @click="deletePlatform(scope.row)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <!--分页组件-->
    <el-pagination 
      style="margin-top:10px;"
             background
             :current-page="1"
                   :page-sizes="[10, 20, 50, 100]"
                   :page-size="10"
                   :total="total"
                   layout="total, sizes, prev, pager, next, jumper"
                   @size-change="handleSizeChange"
                   @current-change="handleCurrentChange" />



    <cuForm :dialog-visible="cuDialogVisible"
            :cur-id="curId"
            @close="close"
            @search="search" />

  </el-card>
</template>
<script>
import cuForm from './components/cuForm'
import {
  deletePlatform,
  getPlatforms,
} from '@/api/cloudPlatform/platform'

export default {
  name: 'platform-platform',
  components: { cuForm },
  data () {
    return {
      form: {
        page: 1,
        size: 10,
        search: '',
        ordering: ''
      },
      tableData: [],
      total: 0,
      isAllSelect: false,
      multipleSelection: [],
      // cuForm数据
      cuDialogVisible: false,
      curId: null
    }
  },
  created () {
    this.search()
  },
  methods: {
    // 获取列表/搜索功能
    search () {
      getPlatforms(this.form).then(response => {
        this.tableData = response.data.results;
        this.total =  response.data.count;
        console.log("当前total数量:",this.total)
      })
    },
    // 重置
    resetForm () {
      this.$refs.form.resetFields()
      this.search()
    },
    // 删除
    deletePlatform (row) {
      this.$confirm('此操作将删除"' + row.name + '" , 是否继续？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
 
        deletePlatform(row.id).then(
            response => {
                          if(response.status ==204) {
                            this.$message.success('删除成功');
                            this.search()   // 刷新table
                          } else {
                            this.$message.error(response);
                          }
                            
                        });

      
       
      
      })
    },


    // cuForm子组件
    createPlatform () {
      this.cuDialogVisible = true
    },
    updatePlatform (row) {
      this.curId = row.id
      this.cuDialogVisible = true
    },
    close () {
      this.cuDialogVisible = false
      this.curId = null
    },
    // 分页
    handleSizeChange (val) {
      this.form.size = val;
      this.search();
    },
    handleCurrentChange (val) {
      this.form.page = val;
      this.search();
    },

  }
}
</script>
