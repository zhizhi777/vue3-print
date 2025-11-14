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
      <div class="title">动火作业审批表</div>
      <div class="order font-12">编号：</div>
      <table>
        <tbody>
        <tr>
          <td>申请单位/部门</td>
          <td colspan="3"></td>
          <td>申请人</td>
          <td></td>
        </tr>
        <tr>
          <td class="w-80">项目名称</td>
          <td></td>
          <td class="w-80">动火地点(部位)</td>
          <td></td>
          <td class="w-80">动火种类</td>
          <td></td>
        </tr>
        <tr>
          <td>动火时间</td>
          <td colspan="5">
            <div class="space"></div>
            年
            <div class="space"></div>
            月
            <div class="space"></div>
            日
            <div class="space"></div>
            时
            <div class="space"></div>
            分起
            <div class="space"></div>
            年
            <div class="space"></div>
            月
            <div class="space"></div>
            日
            <div class="space"></div>
            时
            <div class="space"></div>
            分止
          </td>
        </tr>
        </tbody>
      </table>
      <table class="border-top-none">
        <tbody>
        <tr class="border-top-none">
          <td rowspan="3" class="w-80">动火等级</td>
          <td class="w-80">一级动火</td>
          <td></td>
          <td rowspan="3" colspan="5">
            <div class="content">
              <div class="m-t-4">动火内容及安全防范技术措施(方案)</div>
              <div class="flex-1"></div>
              <div class="m-b-4">制订人
                <div class="space2 under-line"></div>
                <div class="space under-line"></div>
                年
                <div class="space under-line"></div>
                月
                <div class="space under-line"></div>
                日
              </div>
            </div>
          </td>
        </tr>
        <tr>
          <td class="w-80">一般动火</td>
          <td></td>
        </tr>
        <tr>
          <td class="w-80">抢修动火</td>
          <td></td>
        </tr>
        <tr>
          <td rowspan="3" class="w-80">操作人</td>
          <td></td>
          <td rowspan="3" class="w-80">操作证号</td>
          <td></td>
          <td rowspan="3" class="w-80">监护人</td>
          <td></td>
          <td rowspan="3" class="w-80">安全对接人</td>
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
        </tbody>
      </table>
      <table class="border-top-none">
        <tbody>
        <tr class="border-top-none">
          <td colspan="4" class="bold w-p-50">要求事项</td>
          <td colspan="4" class="bold w-p-50">作业前检查审核情况</td>
        </tr>
        <tr>
          <td colspan="4" class="text-left">1、作业现场必须配备 2 公斤（以上）灭火器</td>
          <td colspan="4">合格 □<div class="space"/>不合格 □</td>
        </tr>
        <tr>
          <td colspan="4" class="text-left">2、乙炔瓶必须安装回火装置</td>
          <td colspan="4">合格 □<div class="space"/>不合格 □</td>
        </tr>
        <tr>
          <td colspan="4" class="text-left">3、动火前必须先清理四周易燃易爆物品</td>
          <td colspan="4">合格 □<div class="space"/>不合格 □</td>
        </tr>
        <tr>
          <td colspan="4" class="text-left">4、乙炔、氧气瓶相距 5 米、气瓶离明火 10 米，气瓶存放牢固</td>
          <td colspan="4">合格 □<div class="space"/>不合格 □</td>
        </tr>
        <tr>
          <td colspan="4" class="text-left">5、作业现场必须要设置监护人</td>
          <td colspan="4">合格 □<div class="space"/>不合格 □</td>
        </tr>
        <tr>
          <td colspan="4" class="text-left">6、严禁撞击气瓶口、单瓶吊运、氧气瓶暴晒</td>
          <td colspan="4">合格 □<div class="space"/>不合格 □</td>
        </tr>
        <tr>
          <td colspan="4" class="text-left">7、严格遵守“十不烧”规定</td>
          <td colspan="4">合格 □<div class="space"/>不合格 □</td>
        </tr>
        <tr>
          <td colspan="4" class="text-left">8、作业完毕必须清理现场</td>
          <td colspan="4">合格 □<div class="space"/>不合格 □</td>
        </tr>
        </tbody>
      </table>
      <table class="border-top-none">
        <tbody>
        <tr class="border-top-none">
          <td colspan="5" class="bold" style="font-size: 16px">审 批 (确认) 部 门 意 见</td>
        </tr>
        <tr>
          <td style="width: 20%;">部门（施工单位）作业人</td>
          <td style="width: 20%;">监护人（项目监理）</td>
          <td style="width: 20%;">项目的主管部门负责人</td>
          <td style="width: 20%;">动火作业区域部门负责人</td>
          <td style="width: 20%;">管理职能部门</td>
        </tr>
        <tr>
          <td>
            <div class="sign">
              <div>签名：</div>
              <div>日期：</div>
            </div>
          </td>
          <td>
            <div class="sign">
              <div>签名：</div>
              <div>日期：</div>
            </div>
          </td>
          <td>
            <div class="sign">
              <div>签名：</div>
              <div>日期：</div>
            </div>
          </td>
          <td>
            <div class="sign">
              <div>签名：</div>
              <div>日期：</div>
            </div>
          </td>
          <td>
            <div class="sign">
              <div>签名：</div>
              <div>日期：</div>
            </div>
          </td>

        </tr>
        </tbody>
      </table>
      <div class="remark">
        <div>备注：1、本表一式 3 份，作业部门、监护人、管理职能部门各一份</div>
        <div>2、一级动火作业：危险品库、动火作业点 10 米开放立体区域范围内有较高燃烧、爆炸危险的动火作
          业项目。
        </div>
        <div>3、 一般动火作业：是指除一级动火作业项目以外的所有动火作业。</div>
        <div>4、 抢修动火作业：指在生产、施工等过程中发生突然事故危及安全、影响生产时，需及时修复的动
          火作业。
        </div>
      </div>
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
  align-items: flex-start;
  justify-content: flex-end;
  flex-direction: column;
  height: 60px;
}

.sign div {
  margin: 4px;
}

.sign div:last-child {
  margin-top: 0;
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
  padding-left: 12px;
}

.w-p-50 {
  width: 50%;
}
.font-12{
  font-size: 12px;
}
</style>
