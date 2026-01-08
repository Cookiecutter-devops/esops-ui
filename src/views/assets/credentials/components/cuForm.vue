<template>
  <el-dialog
    :model-value="dialogVisible"
    :title="curId ? '编辑名称' : '新增名称'"
    width="700px"
    :before-close="close"
  >
    <el-form
      ref="ruleForm"
      label-position="left"
      :model="ruleForm"
      status-icon
      :rules="rules"
      label-width="100px"
      class="demo-ruleForm"
    >
      <el-form-item label="名称" prop="name">
        <el-input v-model="ruleForm.name" clearable autocomplete="off" />
      </el-form-item>

      <el-form-item label="端口" prop="ssh_port">
        <el-input v-model="ruleForm.ssh_port" clearable autocomplete="off" />
      </el-form-item>

      <el-form-item label="账号" prop="ssh_user">
        <el-input v-model="ruleForm.ssh_user" clearable autocomplete="off" />
      </el-form-item>

      <el-form-item label="认证方式：">
        <el-radio-group v-model="ruleForm.authentication_type">
          <el-radio label="Text">密码</el-radio>
          <el-radio label="Key">秘钥</el-radio>
        </el-radio-group>
      </el-form-item>

      <el-form-item
        label="密码："
        prop="password"
        v-if="ruleForm.authentication_type == 'Text'"
      >
        <el-input
          v-model="ruleForm.password"
          type="password"
          show-password
        ></el-input>
      </el-form-item>

      <el-form-item
        label="私钥："
        prop="private"
        v-if="ruleForm.authentication_type == 'Key'"
      >
        <el-input
          v-model="ruleForm.private"
          type="textarea"
          :autosize="{ minRows: 2, maxRows: 8 }"
          clearable
          autocomplete="off"
        ></el-input>
      </el-form-item>

      <el-form-item
        label="公钥"
        prop="public"
        v-if="ruleForm.authentication_type == 'Key'"
      >
        <el-input
          v-model="ruleForm.public"
          type="textarea"
          :autosize="{ minRows: 2, maxRows: 8 }"
          clearable
          autocomplete="off"
        />
      </el-form-item>

      <!-- <el-form-item label="类型"
                    prop="">
        <el-select v-model="ruleForm.authentication_type"
                   clearable
                   placeholder="选择类型">
          <el-option v-for="item in sshtypes"
                     :key="item.value"
                     :label="item.value"
                     :value="item.value" />
        </el-select>
      </el-form-item> -->
      <!-- :label="item.label" -->

      <!-- <el-form-item label="private" prop="private">
        <el-input v-model="ruleForm.private" :autosize="{ minRows: 2, maxRows: 8 }" type="textarea" clearable autocomplete="off" />
      </el-form-item> -->

      <!-- <el-form-item label="public" prop="public">
        <el-input v-model="ruleForm.public" :autosize="{ minRows: 2, maxRows: 8 }" type="textarea" clearable autocomplete="off" />
      </el-form-item> -->

      <el-form-item label="描述" prop="desc">
        <el-input v-model="ruleForm.desc" clearable autocomplete="off" />
      </el-form-item>

      <el-form-item>
        <el-button type="primary" @click="submitForm('ruleForm')"
          >提交</el-button
        >
        <el-button @click="resetForm('ruleForm')">重置</el-button>
      </el-form-item>
    </el-form>
  </el-dialog>
</template>
<script>
import {
  createssh,
  getsshs,
  getssh,
  updatessh,
  getsshtypes,
} from "@/api/asset/ssh";

export default {
  name: "CuForm",
  props: {
    dialogVisible: {
      type: Boolean,
      default: false,
    },
    curId: {
      type: Number,
      default: null,
    },
  },
  data() {
    return {
      ruleForm: {
        name: "",
        ssh_port: 22,
        authentication_type: "Text",
        desc: "",
      },
      sshtypes: [],
      rules: {
        name: [{ required: true, trigger: "blur", message: "名称不能为空" }],
        ssh_port: [
          { required: true, trigger: "blur", message: "请输入端口号" },
        ],
      },
    };
  },
  watch: {
    dialogVisible(v) {
      console.log("监听到子组件开启");
      if (v) {
        if (this.curId) {
          console.log("cuId:", this.curId);
          getssh(this.curId).then((response) => {
            this.ruleForm = response.data;
            console.log("EditDate:", response.data);
          });
        }
        // 获取列表
        this.getsshs();
        this.getsshtypes();
      }
    },
  },
  methods: {
    getsshtypes() {
      getsshtypes().then((response) => {
        this.sshtypes = response.data.results;
      });
    },
    getsshs() {
      getsshs().then((response) => {
        this.sshsList = response.data.results;
      });
    },
    close() {
      this.$refs.ruleForm.resetFields();
      this.$emit("close");
    },
    search() {
      this.close();
      this.$emit("search");
    },

    // 提交表单
    submitForm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          if (this.curId) {
            if (!this.ruleForm.id) {
              this.ruleForm.id = null;
            }
            updatessh(this.curId, this.ruleForm).then((res) => {
                res.data
              this.$message({
                message: "修改成功",
                type: "success",
              });
              this.search();
            });
          } else {
            createssh(this.ruleForm).then((res) => {
                res.data
              this.$message({
                message: "新增成功",
                type: "success",
              });
              this.search();
            });
          }
        } else {
          console.log("error submit!!");
          return false;
        }
      });
    },
    resetForm(formName) {
      this.$refs[formName].resetFields();
    },
  },
};
</script>
