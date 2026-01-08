<template>
  <el-card class="box-card">
    <el-form ref="form"
             :model="form"
             inline>

      <el-form-item prop="search">
        <el-input v-model="form.search"
                  clearable
                  @clear="search"
                  style="width:200px"
                  prefix-icon="search"
                  placeholder="输入国家/城市/地区" />
      </el-form-item>

      <el-form-item>
        <el-button type="success"
                   icon="search"
                   size="small"
                   @click="search(form)">搜索</el-button>
      </el-form-item>

    </el-form>

    <el-button 
               type="primary"
               style="margin-bottom:20px"
               icon="plus"
               size="small"
               @click="createRegion()">新增</el-button>

    <!--表单组件-->
    <el-table ref="table"
              :data="tableData"
              style="width: 100%"
              row-key="id"
              highlight-current-row>

      <el-table-column prop="city"
                       label="城市"
                       min-width="100"
                       show-overflow-tooltip />

      <el-table-column prop="country"
                       label="国家"
                       min-width="100"
                       show-overflow-tooltip />

      <el-table-column prop="region"
                       label="区域"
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
                     @click="updateRegion(scope.row)">编辑</el-button>
          <el-button
                     type="danger"
                     icon="delete"
                     size="small"
                     @click="deleteRegion(scope.row)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <!--分页组件-->
    <el-pagination 
    
     background
     :current-page="currentPage"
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
  deleteRegion,
  getRegions,
} from '@/api/cloudPlatform/region'

export default {
  name: 'Platform-Region',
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
      currentPage:1,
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
      getRegions(this.form).then(res => {
        this.tableData = res.data.results;
        this.total = res.data.count;
        this.currentPage = 1;
        
      })
    },
    // 重置
    resetForm () {
      this.$refs.form.resetFields()
      this.search()
    },
    // 删除
    deleteRegion (row) {
      this.$confirm('此操作将删除"' + row.name + '" , 是否继续？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        deleteRegion(row.id).then(response => {
            response.data.results
          this.$message({
            message: '删除' + row.name + '成功',
            type: 'success'
          })
          // 刷新table
          this.search()
        })
      })
    },


    // cuForm子组件
    createRegion () {
      this.cuDialogVisible = true
    },
    updateRegion (row) {
      this.curId = row.id
      this.cuDialogVisible = true
    },
    close () {
      this.cuDialogVisible = false
      this.curId = null
    },
    //页面大小发生变化时触发，赋值并重新获取列表
    handleSizeChange (val) {
      this.form.size = val;
      this.search();
    },
    
    //页数发生变化时触发，复制并重新获取列表
    handleCurrentChange (val) {
      this.form.page = val;
      this.search();
    },

  }
}
</script>
