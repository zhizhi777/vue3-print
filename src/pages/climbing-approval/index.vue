<script lang="ts" setup>

// 打印
const printInfo = {
  id: "printData",
};
</script>

<template>
  <button v-print="printInfo">打印</button>
  <div class="container">
    <div id="printData">
      <div class="title">登高作业审批表</div>
      <div class="order font-12">编号：</div>
      <table>
        <tbody>
        <tr>
          <td style="width: 15%;">申请单位/部门</td>
          <td style="width: 35%;"></td>
          <td style="width: 15%;">项目名称</td>
          <td style="width: 35%;"></td>
        </tr>
        <tr>
          <td>作业地点<br/>(部位)</td>
          <td></td>
          <td>登高作业时间</td>
          <td>
            <div class="space"/>
            月
            <div class="space"/>
            日
            <div class="space"/>
            时
            <div class="space"/>
            分 至
            <br/>
            <div class="space"/>
            月
            <div class="space"/>
            日
            <div class="space"/>
            时
            <div class="space"/>
            分 止
          </td>
        </tr>
        </tbody>
      </table>
      <table class="border-top-none">
        <tbody>
        <tr class="border-top-none">
          <td colspan="4">高空作业类型</td>
        </tr>
        <tr>
          <td style="width: 25%;">
            <div>
              <div>□ 一 级 (2- 5m)</div>
              <div>□ 1级</div>
            </div>
          </td>
          <td style="width: 25%;">
            <div>
              <div>□ 二 级 (5-15m)</div>
              <div>□ 2级</div>
            </div>
          </td>
          <td style="width: 25%;">
            <div>
              <div>□ 三 级 (15-30m)</div>
              <div>□ 3级</div>
            </div>
          </td>
          <td style="width: 25%;">
            <div>
              <div>□ 特 级 (≥ 30m)</div>
              <div>□ 4级</div>
            </div>
          </td>
        </tr>
        <tr>
          <td colspan="2" class="bold w-p-50">要求事项</td>
          <td colspan="2" class="bold w-p-50">作业前检查审核情况</td>
        </tr>
        <tr>
          <td colspan="2" class="text-left">1、登高作业人员应接受培训，身体健康，无登高作业禁忌。</td>
          <td colspan="2">合格 □
            <div class="space"/>
            不合格 □
          </td>
        </tr>
        <tr>
          <td colspan="2" class="text-left">2、登高作业应使用合格的脚手架、吊篮、梯子、安全带等。
            作业前应检查所有安全设施是否坚固、牢靠。
          </td>
          <td colspan="2">合格 □
            <div class="space"/>
            不合格 □
          </td>
        </tr>
        <tr>
          <td colspan="2" class="text-left">3、使用坠落保护装备（如安全带、安全帽、安全网、安全
            生命绳等）。
          </td>
          <td colspan="2">合格 □
            <div class="space"/>
            不合格 □
          </td>
        </tr>
        <tr>
          <td colspan="2" class="text-left">4、登高作业人员严禁骑坐、倚靠在未安装牢固的设备、管
            道、模板或其他构件上。禁止在不牢固的结构物(如石棉瓦、
            木板条等)上进行作业或行走，禁止在平台、孔洞边缘、通
            道、安全网及材料支撑下方内休息。
          </td>
          <td colspan="2">合格 □
            <div class="space"/>
            不合格 □
          </td>
        </tr>
        <tr>
          <td colspan="2" class="text-left">5、作业现场必须要设置监护人</td>
          <td colspan="2">合格 □
            <div class="space"/>
            不合格 □
          </td>
        </tr>
        <tr>
          <td colspan="2" class="text-left">其他防护措施：</td>
          <td colspan="2"></td>
        </tr>
        <tr>
          <td>具体作业人员（姓名）</td>
          <td>身体状况</td>
          <td>监护人员（姓名）</td>
          <td>身体状况</td>
        </tr>
        <tr>
          <td></td>
          <td></td>
          <td></td>
          <td></td>
        </tr>
        <tr>
          <td></td>
          <td></td>
          <td></td>
          <td></td>
        </tr>
        <tr>
          <td></td>
          <td></td>
          <td></td>
          <td></td>
        </tr>
        <tr>
          <td colspan="2">部门（施工单位）作业人</td>
          <td colspan="2">
            <div class="sign">
              <div>签名：</div>
              <div>日期：</div>
            </div>
          </td>
        </tr>
        <tr>
          <td colspan="2">监护人（项目监理）</td>
          <td colspan="2">
            <div class="sign">
              <div>签名：</div>
              <div>日期：</div>
            </div>
          </td>
        </tr>
        <tr>
          <td colspan="2">项目的主管部门负责人</td>
          <td colspan="2">
            <div class="sign">
              <div>签名：</div>
              <div>日期：</div>
            </div>
          </td>
        </tr>
        <tr>
          <td colspan="2">作业区域部门负责人</td>
          <td colspan="2">
            <div class="sign">
              <div>签名：</div>
              <div>日期：</div>
            </div>
          </td>
        </tr>
        <tr>
          <td colspan="2">管理职能部门</td>
          <td colspan="2">
            <div class="sign">
              <div>签名：</div>
              <div>日期：</div>
            </div>
          </td>
        </tr>
        </tbody>
      </table>
      <div class="remark">备注：1、本表一式 3 份，作业部门、监护人、管理职能部门各一份</div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.container {
  width: 800px;
  padding: 12px;
  margin: 0 auto;
}

.title {
  font-size: 24px;
  text-align: center;
}

.order {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  margin-right: 60px;
}

table {
  width: 100%;
  font-size: 12px;
  color: #000;
  text-align: center;
  border-collapse: collapse;
  page-break-inside: avoid;
  border: 1px solid rgb(140 140 140);
}

th,
td {
  height: 22px;
  padding: 2px;
  border: 1px solid rgb(140 140 140);
}

.space {
  width: 40px;
  display: inline-block;
}

.space2 {
  width: 80px;
  display: inline-block;
}

.under-line {
  margin: 0 4px;
  border-bottom: 1px solid rgb(140 140 140);
}

.w-80 {
  width: 82px;
}

.border-top-none {
  border-top: none;
}

.border-top-none td {
  border-top: none;
}

.flex-1 {
  flex: 1;
}

.content {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  height: 100%;
}

.sign {
  display: flex;
  align-items: flex-end;
  justify-content: flex-end;
  height: 30px;
}

.sign div {
  margin: 4px;
  flex: 1;
  text-align: left;
}

.sign div:last-child {
  margin: 4px;
}

.remark {
  font-size: 12px;
  color: #666;
  margin-top: 4px;
  line-height: 18px;
}

.m-t-4 {
  margin-top: 4px;
}

.m-b-4 {
  margin-bottom: 4px;
}

.bold {
  font-weight: bold;
}

.text-left {
  text-align: left;
  padding: 4px;
}

.w-p-50 {
  width: 50%;
}

.font-12 {
  font-size: 12px;
}
</style>
