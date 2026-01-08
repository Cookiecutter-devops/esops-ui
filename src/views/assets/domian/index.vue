<template>
  <div class="app-container">
    <el-form ref="form"
             :model="form"
             inline>

      <el-form-item prop="search">
        <el-input v-model="form.search"
                  clearable
                  @clear="search"
                  style="width:200px"
                  prefix-icon="el-icon-search"
                  placeholder="输入国家/城市/地区" />
      </el-form-item>

      <el-form-item>
        <el-button type="success"
                   icon="el-icon-search"
                   size="medium"
                   @click="search(form)">搜索</el-button>
      </el-form-item>

    </el-form>

    <el-button v-permission="['admin','asset-region-add']"
               type="primary"
               style="margin-bottom:20px"
               icon="el-icon-plus"
               size="medium"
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
                       label="地区"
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
        <template slot-scope="{row}">
          <el-button v-permission="['admin','asset-region-update']"
                     type="primary"
                     icon="el-icon-edit"
                     size="mini"
                     @click="updateRegion(row)">编辑</el-button>
          <el-button v-permission="['admin','asset-region-del']"
                     type="danger"
                     icon="el-icon-delete"
                     size="mini"
                     @click="deleteRegion(row)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <!--分页组件-->
    <el-pagination :current-page="1"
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

  </div>
</template>
<script>
import cuForm from './components/cuForm'
import {
  deleteRegion,
  getRegions,
  getRegion,
  updateRegion
} from '@/api/asset/region'

export default {
  name: 'Region',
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
      getRegions(this.form).then(res => {
        this.tableData = res.data.results;
        this.total = res.data.count;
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
        deleteRegion(row.id).then(res => {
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
