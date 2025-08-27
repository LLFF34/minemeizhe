import "cypress-real-events";
import { setupTest } from './common.js';

describe("主要页面跳转落地加载结果", () => {
    beforeEach(() => {
      setupTest();
    
    });

    it("1. 首页顶部导航栏所有关键跳转", () => {
        // 导航栏跳转
        cy.contains('促销').should('be.visible').click();
        cy.wait(2000);

        // 确认元素是否存在
        cy.get('div.mz-nav-screen-bar._1RoRMXu4._37POTSUj.mzc-row-container.mzc-margin.mzc-margin-small').should('exist');
        cy.contains('展示近7天即将结束的活动').should('be.visible');
        cy.contains('成交量').should('be.visible');
        cy.contains('点击查看活动详情 ').should('be.visible');
        cy.contains('我知道了').should('be.visible').click();
        cy.wait(1000);

        // 截屏
        cy.screenshot('促销落地页');

        // 点击 商品
        cy.contains('商品').should('be.visible').click();
        cy.wait(2000);

        // 确认元素是否存在
        cy.get('thead.ant-table-thead').should('exist');
        cy.contains('我的商品').should('be.visible');
        cy.contains('商品信息').should('be.visible');
        cy.wait(2000);

        // 截屏
        cy.screenshot('商品落地页');

        // 点击 素材
        cy.contains('素材').should('be.visible').click();   
        cy.wait(2000);

        //  处理弹窗
            cy.closeWatermarkAlert();

        //确认元素存在   
        cy.get('div.iv0akhwE._1RoRMXu4.mzc-row-container.mzc-margin.mzc-margin-large').should('exist');
        cy.contains('创建 多尺寸水印').should('be.visible');
        cy.contains('水印模板').should('be.visible');
        cy.contains('创建自定义水印').should('be.visible');
        cy.wait(2000);

        // 截屏
        cy.screenshot('素材落地页');

        //点击 短信
        cy.contains('短信').should('be.visible').click();
        cy.wait(2000);

        // 确认元素是否存在
        cy.get('div._1RoRMXu4.mzc-row-container._3S6tL7dV').should('exist');
        cy.contains('群发短信').should('be.visible');
        cy.contains('场景营销').should('be.visible');
        cy.contains('订单关怀').should('be.visible');
        cy.contains('短信记录').should('be.visible');
        cy.wait(2000);

        // 截屏
        cy.screenshot('短信落地页');

        //点击 客户管理
        cy.contains('客户管理').should('be.visible').click();
        cy.wait(2000);

        // 确认元素是否存在
        cy.get('div.ZZL1icU3').should('exist');
        cy.contains('客户工作台').should('be.visible');
        cy.contains('重点客户分组').should('be.visible');
        cy.wait(2000);

        // 截屏
        cy.screenshot('客户管理落地页');

        //点击 涨粉引流
        cy.contains('涨粉引流').should('be.visible').click();
        cy.wait(2000);

        // 确认元素是否存在
        cy.get('div.bpPUXyEv._2y-RzB5a.mzc-column-container').should('exist');
        cy.contains('商品浏览').should('be.visible');
        cy.contains('余额不足提醒').should('be.visible');
        cy.contains('功能介绍').should('be.visible');
        cy.wait(2000);

        // 截屏
        cy.screenshot('涨粉引流落地页');

        //点击 工具箱
        cy.contains('工具箱').should('be.visible').click();
        cy.wait(2000);

        // 确认元素是否存在
        cy.get('div.QT6ohc82').should('exist');
        cy.contains('账户信息').should('be.visible');
        cy.contains('功能开关').should('be.visible');   

        // 截屏
        cy.screenshot('工具箱落地页');

    })

    it("2. 促销主要页面加载情况", () => {

        // 点击图标进入美折首页
        cy.get('a.VU2j0npV').should('be.visible').click();
        cy.wait(2000);

        // 点击创建折扣
        cy.contains('创建折扣').should('be.visible').click();
        cy.wait(2000);

        // 点击sku折扣/减价
        cy.contains('SKU折扣/减价').should('be.visible').click();
        cy.wait(2000);

        // 确认元素是否存在
        cy.get('div.GYJpCAhE._3WEGmgu3.mzc-row-container.mzc-margin.mzc-margin-large').should('exist');

        // 截屏
        cy.screenshot('sku折扣落地页');

        // 点击 循环折扣/减价
        cy.contains('循环折扣/减价').should('be.visible').click();
        cy.wait(2000);  

        // 确认元素是否存在
        cy.get('div.R3_DF2ha._1RoRMXu4.mzc-row-container.mzc-margin.mzc-margin-small').should('exist');

        // 截屏
        cy.screenshot('循环折扣落地页');

        // 点击 满减/满包邮
        cy.contains('满减/包邮').should('be.visible').click();
        cy.wait(2000);

        // 确认元素是否存在
        cy.get('div.BYLQkoJX.kfmTPc9a._1RoRMXu4.mzc-row-container').should('exist');

        // 截屏
        cy.screenshot('满减满包邮落地页');

        // 点击第二件促销
        cy.contains('第二件促销').should('be.visible').click();
        cy.wait(2000);

        // 确认元素是否存在
        cy.get('div._3rbrh-ak._2lcB1_ya.mzc-margin.mzc-margin-large').should('exist');

        // 截屏
        cy.screenshot('第二件促销落地页');

        // 点击 全店折扣/减价
        cy.contains('全店折扣/减价').should('be.visible').click();
        cy.wait(2000);

        // 确认元素是否存在
        cy.get('div.BYLQkoJX.kfmTPc9a._1RoRMXu4.mzc-row-container').should('exist');

        // 截屏
        cy.screenshot('全店折扣减价落地页');

        // 点击 全店满减/包邮
        cy.contains('全店满减/包邮').should('be.visible').click();
        cy.wait(2000);

        // 确认元素是否存在
        cy.get('div.GYJpCAhE._3WEGmgu3.mzc-row-container.mzc-margin.mzc-margin-large').should('exist');

        // 截屏
        cy.screenshot('全店满减包邮落地页');

        // 点击 定时折上折
        cy.contains('定时折上折').should('be.visible').click();
        cy.wait(2000);

        // 确认元素是否存在
        cy.get('div.BYLQkoJX.kfmTPc9a._1RoRMXu4.mzc-row-container').should('exist');

        // 截屏
        cy.screenshot('定时折上折落地页');

        // 点击 折扣 2024
        cy.contains('折扣2024').should('be.visible').click();
        cy.wait(2000);

        // 确认元素是否存在
        cy.get('div.Go_jlKKJ._2y-RzB5a.mzc-column-container.mzc-margin.mzc-margin-small').should('exist');

        // 截屏
        cy.screenshot('折扣2024落地页');

        // 点击 为结束活动
        cy.contains('未结束活动').should('be.visible').click();
        cy.wait(2000);

        // 确认元素是否存在
        cy.get('div.mz-nav-screen-bar._1RoRMXu4._37POTSUj.mzc-row-container.mzc-margin.mzc-margin-small').should('exist');

        // 截屏
        cy.screenshot('未结束活动落地页');
        cy.get('path').should('be.visible').click();


        // 点击 已结束活动
        cy.contains('已结束活动').should('be.visible').click();
        cy.wait(2000);

        // 确认元素是否存在
        cy.contains('永久删除').should('be.visible');
        cy.contains('结束超过两年的活动会被系统清理，无法重开').should('be.visible');

        // 截屏
        cy.screenshot('已结束活动落地页');

        // 点击商品管理
        cy.contains('商品管理').should('be.visible').click();
        cy.wait(2000);

        // 确认元素是否存在
        cy.get('div.lgvbENMf._2_PdpjNl').should('exist');
        cy.contains('改促销').should('be.visible');

        // 截屏
        cy.screenshot('商品管理落地页');

        // 点击 历史促销价
        cy.contains('历史促销价').should('be.visible').click();
        cy.wait(2000);

        // 确认元素是否存在
        cy.get('div.qD847xFy._2y-RzB5a.mzc-column-container.mzc-margin.mzc-margin-small').should('exist');
        cy.contains('促销日志').should('be.visible');

        // 截屏
        cy.screenshot('历史促销价落地页');

        
    })

    it("3. 商品主要页面加载情况", () => {
        // 点击图标进入美折首页
        cy.get('a.VU2j0npV').should('be.visible').click();
        cy.wait(2000);

        // 点击商品
        cy.contains('商品').should('be.visible').click();
        cy.wait(2000);

        //截图
        cy.screenshot('商品页面');

        //点击 改促销
        cy.contains('改促销').should('be.visible').click();
        cy.wait(2000);

        //确认元素是否存在
        cy.get('div.lkvJLFuu.ant-flex.ant-flex-align-flex-start.ant-flex-justify-space-between').should('exist');
        cy.contains('修改折扣').should('be.visible');

        //截图
        cy.screenshot('改促销页面');

        //点击 改标题
        cy.contains('改标题').should('be.visible').click();
        cy.wait(2000);

        //确认元素是否存在
        cy.get('div._3WEGmgu3._37POTSUj.mzc-row-container.mzc-margin.mzc-margin-small').should('exist');
        cy.contains('修改后').should('be.visible');

        //截图
        cy.screenshot('改标题页面');

        //点击 改价格
        cy.contains('改价格').should('be.visible').click();
        cy.wait(2000);

        //确认元素是否存在
        cy.get('th.ant-table-cell').should('exist');
        cy.contains('公式调价').should('be.visible');

        //截图
        cy.screenshot('改价格页面');

        //点击 改库存
        cy.contains('改1:1主图').should('be.visible').click();
        cy.wait(2000);

        //确认元素是否存在
        cy.get('div.gdoiv3kT._1RoRMXu4.mzc-row-container.mzc-margin.mzc-margin-small').should('exist');
        cy.contains('修改后').should('be.visible');

        //截图
        cy.screenshot('改1:1主图页面');

        //点击 改3:4主图
        cy.contains('改3:4主图').should('be.visible').click();
        cy.wait(5000);

        //确认元素是否存在
        cy.get('th.ant-table-cell').should('exist');
        cy.contains('修改后').should('be.visible');

        //截图
        cy.screenshot('改3:4主图页面');

        //点击修改记录
        cy.contains('修改记录').should('be.visible').click();
        cy.wait(2000);

        //确认元素是否存在
        cy.get('table.Q3HxUE8s._2YnxkrVN._1VQJKEY-._174sLHKp._37l8OZV9').should('exist');
        cy.contains('操作').should('be.visible');

    })

    it("4. 素材主要页面加载情况", () => {
        // 点击图标进入美折首页
        cy.get('a.VU2j0npV').should('be.visible').click();
        cy.wait(2000);

        // 点击素材
        cy.get('span._3LGKM2qI._1Zl0OFEp._3OHrno9B._3ZumXtNi._3DXNfCAE.mzc-margin.mzc-margin-small-horz.mzc-margin-medium-vert').eq(5).should('be.visible').click();
        cy.wait(2000);

        //截图
        cy.screenshot('素材页面');

        //点击 我知道了
        cy.contains('我知道了').should('be.visible').click();
        cy.closeWatermarkAlert();

        //确认元素是否存在
        cy.get('div.LLYgwslY._1RoRMXu4._37POTSUj.mzc-row-container.mzc-margin.mzc-margin-small').should('exist');
        cy.contains('创建 多尺寸水印').should('be.visible');

        //点击我的模板
        cy.contains('我的模板').should('be.visible').click();
        cy.wait(2000);

        //确认元素是否存在
        cy.get('div.tHyR00cY').should('exist');
        cy.contains('类型').should('be.visible');

        //截图
        cy.screenshot('我的模板页面');

        //点击未结束列表
        cy.contains('未结束列表').should('be.visible').click(); 
        cy.wait(2000);

        //确认元素是否存在
        cy.get('div.LLYgwslY._1RoRMXu4._37POTSUj.mzc-row-container.mzc-margin.mzc-margin-small').should('exist');
        cy.contains('活动列表').should('be.visible');

        //截图
        cy.screenshot('未结束列表页面');

        //点击 已结束列表
        cy.contains('已结束列表').should('be.visible').click();
        cy.wait(2000);

        //确认元素是否存在
        cy.get('li.Im8TzINh').should('exist');
        cy.contains('已结束活动').should('be.visible');

        //截图
        cy.screenshot('已结束列表页面');

        //点击 创建1:1主图水印
        cy.contains('创建 1:1 主图水印').should('be.visible').click();
        cy.wait(2000);  

        //确认元素是否存在
        cy.get('div.CanvasContainer_canvasRowContent__ccWfC').should('exist');
        cy.contains('文本').should('be.visible');

        //截图
        cy.screenshot('创建1:1水印页面');

        //点击 弹窗x
        cy.get('path').should('be.visible').click();

          // 点击图标进入美折首页
          cy.get('a._3LGKM2qI._19pDre2v._3DfKlmEC.mzc-margin.mzc-margin-medium.pJYhj5ci').should('be.visible').click();
          cy.wait(2000);

        //点击创建多尺寸水印
        cy.contains('创建 多尺寸水印').should('be.visible').click();
        cy.wait(2000);

        //多选尺寸后 点击创建
        cy.get('div.GBtRKl8T.ant-flex.css-apn68.ant-flex-align-center.ant-flex-justify-center').eq(2).click();
        cy.wait(2000);
        // 然后再点击按钮
        cy.get('button.RoiJudZ3._10FPpG77._1O3lqufx._2NB3rG9u._1_W4UU-M.mzc-margin.mzc-margin-large-horz.mzc-margin-medium-vert').should('be.visible').click();
        cy.wait(2000);

         //截图
         cy.screenshot('创建多尺寸水印页面')

         // 点击图标进入美折首页
         cy.get('a._3LGKM2qI._19pDre2v._3DfKlmEC.mzc-margin.mzc-margin-medium.pJYhj5ci').should('be.visible').click();
         cy.wait(2000);

          //点击创建多尺寸水印
        cy.contains('创建 2:3 长图水印').should('be.visible').click();
        cy.wait(2000);
        //截图
        cy.screenshot('创建2:3水印页面');

        // 点击图标进入美折首页
        cy.get('a._3LGKM2qI._19pDre2v._3DfKlmEC.mzc-margin.mzc-margin-medium.pJYhj5ci').should('be.visible').click();
        cy.wait(2000);

        //点击创建3:4水印
        cy.contains('创建 3:4 主图水印').should('be.visible').click();
        cy.wait(2000);
        //截图
        cy.screenshot('创建3:4水印页面');

        // 点击图标进入美折首页
        cy.get('a._3LGKM2qI._19pDre2v._3DfKlmEC.mzc-margin.mzc-margin-medium.pJYhj5ci').should('be.visible').click();
        cy.wait(2000);

        //点击创建9:16水印
        cy.contains('创建 9:16 主图水印').should('be.visible').click();
        cy.wait(2000);
        //截图
        cy.screenshot('创建9:16水印页面');

        // 点击图标进入美折首页
        cy.get('a._3LGKM2qI._19pDre2v._3DfKlmEC.mzc-margin.mzc-margin-medium.pJYhj5ci').should('be.visible').click();
        cy.wait(2000);

        //点击创建sku水印
        cy.contains('创建 SKU 图水印').should('be.visible').click();
        cy.wait(2000);
        //截图
        cy.screenshot('创建sku水印页面');

    })

    it("5. 短信主要页面加载情况", () => {
        // 点击图标进入美折首页
        cy.get('a.VU2j0npV').should('be.visible').click();
        cy.wait(2000);

        // 点击短信
        cy.contains('短信').should('be.visible').click();
        cy.wait(2000);

        //截图
        cy.screenshot('短信页面');

        //点击空白位置
        cy.get('div._1RoRMXu4.mzc-row-container.mzc-margin.mzc-margin-small').eq(2).click();
        cy.wait(2000);

        //点击 会员筛选
        cy.contains('会员筛选').should('be.visible').click();
        cy.wait(2000);

        //确认元素是否存在
        cy.get('div._2y-RzB5a.mzc-column-container').should('exist');
        cy.contains('条件过滤').should('be.visible');

        //截图
        cy.screenshot('会员筛选页面');

        //点击 订单筛选
        cy.contains('订单筛选').should('be.visible').click();
        cy.wait(2000);

        //确认元素是否存在
        cy.get('button._10FPpG77._1O3lqufx._2NB3rG9u.gZs7NM99.mzc-margin.V9S0CRjI.mzc-margin-large-horz.mzc-margin-medium-vert').should('exist');
        cy.contains('条件过滤').should('be.visible');

        //截图
        cy.screenshot('订单筛选页面');

        //点击 指定号码
        cy.contains('指定号码').should('be.visible').click();
        cy.wait(2000);  

        //确认元素是否存在
        cy.get('textarea.BMwJojif.mzc-always-show-scroller').should('exist');
        cy.contains('条件过滤').should('be.visible');
        //截图
        cy.screenshot('指定号码页面');

        //点击 客户分组
        cy.contains('客户分组').should('be.visible').click();
        cy.wait(2000);

        //确认元素是否存在
        cy.get('div.yAmH2XBX').should('exist');
        cy.contains('RFM分组').should('be.visible');

        //截图
        cy.screenshot('客户分组页面');

        //点击 旺旺侧边栏发送
        cy.contains('旺旺侧边栏发送').should('be.visible').click();
        cy.wait(2000);

        //确认元素是否存在
        cy.get('div.ZR3ok5VM').should('exist');
        cy.contains('发送记录').should('be.visible');

        //截图
        cy.screenshot('旺旺侧边栏发送页面');

        //点击 测试短信/记录
        cy.contains('测试短信/记录').should('be.visible').click();
        cy.wait(2000);

        //确认元素是否存在
        cy.get('textarea.Mj7w7BbW.BMwJojif.mzc-always-show-scroller').should('exist');
        cy.contains('短信测试').should('be.visible');

        //截图
        cy.screenshot('测试短信记录页面');

        //点击 群发记录/效果
        cy.contains('群发记录/效果').should('be.visible').click();
        cy.wait(2000);

        //确认元素是否存在
        cy.get('div.J3ncRjSm').should('exist');
        cy.contains('查看效果').should('be.visible');

        //点击订单关怀
        cy.contains('订单关怀').should('be.visible').click();
        //点击 下单关怀
        cy.contains('下单关怀').should('be.visible').click();
        cy.wait(2000);

        //确认元素是否存在
        cy.get('div._1RoRMXu4._37POTSUj.mzc-row-container.mzc-margin.mzc-margin-small').should('exist');
        cy.contains('按宝贝筛选').should('be.visible');

        //点击 订单催付
        cy.contains('订单催付').should('be.visible').click();

        //确认元素是否存在
        cy.get('div.mz-form-horizontal.mz-sms-create-form-new').should('exist');
        cy.contains('按宝贝筛选').should('be.visible');

        //截图
        cy.screenshot('订单催付页面');

        //点击 预售催付
        cy.contains('预售催付').should('be.visible').click();
        cy.wait(2000);

        //确认元素是否存在
        cy.contains('选择预售宝贝').should('be.visible');
        //截图
        cy.screenshot('预售催付页面');

        // 点击 付款关怀
        cy.contains('付款关怀').should('be.visible').click();
        cy.wait(2000);

        //确认元素是否存在
        cy.contains('按宝贝筛选').should('be.visible');
        //截图
        cy.screenshot('付款关怀页面');

        //点击 发货提醒
        cy.contains('发货提醒').should('be.visible').click();
        cy.wait(2000);

        //确认元素是否存在
        cy.contains('按宝贝筛选').should('be.visible');
        //截图
        cy.screenshot('发货提醒页面');


        //点击 抵达同城
        cy.contains('抵达同城').should('be.visible').click();
        cy.wait(2000);

        //确认元素是否存在
        cy.contains('按宝贝筛选').should('be.visible');
        //截图
        cy.screenshot('抵达同城页面');

        //点击 派送提醒
        cy.contains('派送提醒').should('be.visible').click();
        cy.wait(2000);

        //确认元素是否存在
        cy.contains('按宝贝筛选').should('be.visible');
        //截图
        cy.screenshot('配送提醒页面');

        //点击 签收提醒
        cy.contains('签收提醒').should('be.visible').click();
        cy.wait(2000);

        //确认元素是否存在
        cy.contains('按宝贝筛选').should('be.visible');
        //截图
        cy.screenshot('签收提醒页面');

        //点击 确认收货提醒
        cy.contains('确认收货提醒').should('be.visible').click();
        cy.wait(2000);

        //确认元素是否存在
        cy.contains('按宝贝筛选').should('be.visible');
        //截图
        cy.screenshot('确认收货提醒页面');

        //点击 回款关怀
        cy.contains('回款关怀').should('be.visible').click();
        cy.wait(2000);

        //确认元素是否存在
        cy.contains('按宝贝筛选').should('be.visible');
        //截图
        cy.screenshot('回款关怀页面');

        //点击 退款关怀
        cy.contains('退款关怀').should('be.visible').click();
        cy.wait(2000);

        //确认元素是否存在
        cy.contains('按宝贝筛选').should('be.visible');
        //截图
        cy.screenshot('退款关怀页面');

        //点击 未评价提醒
        cy.contains('未评价提醒').should('be.visible').click();
        cy.wait(2000);

        //确认元素是否存在
        cy.contains('按宝贝筛选').should('be.visible');
        //截图
        cy.screenshot('未评价提醒页面');

        //点击 好评感谢
        cy.contains('好评感谢').should('be.visible').click();
        cy.wait(2000);

        //确认元素是否存在
        cy.contains('按宝贝筛选').should('be.visible');
        //截图
        cy.screenshot('好评感谢页面');

        //点击 中差评安抚
        cy.contains('中差评安抚').should('be.visible').click();
        cy.wait(2000);

        //确认元素是否存在
        cy.contains('按宝贝筛选').should('be.visible');
        //截图
        cy.screenshot('中差评安抚页面');

    })

    it("6. 互动主要页面加载情况", () => {

        cy.get('a.VU2j0npV').should('be.visible').click();
        cy.wait(2000);

        // 点击互动营销
        cy.contains('互动营销').should('be.visible').click();
        cy.wait(2000);

        //确认元素是否存在
        cy.get('div.NhCDndEf').should('exist');
        cy.contains('店铺推广活动').should('be.visible');

        //截图
        cy.screenshot('互动营销页面');

        //点击 关注有礼
        cy.contains('关注有礼').should('be.visible').click();
        cy.wait(2000);

        //确认元素是否存在
        cy.get('div.JGLBB463').should('exist');
        cy.contains('未结束').should('be.visible');

        //截图
        cy.screenshot('关注有礼页面');

        //点击 关注有礼（多奖品）
        cy.contains('关注有礼-多奖品').should('be.visible').click();
        cy.wait(2000);

        //确认元素是否存在
        cy.get('div._3a7BF1Hp._2gSscZw5._1yszss1X').should('exist');
        cy.contains('亲，您还没有关注有礼活动哦~').should('be.visible');

        //截图
        cy.screenshot('关注有礼-多奖品页面');

        // 点击 幸运抽奖
        cy.contains('幸运抽奖').should('be.visible').click();
        cy.wait(2000);

        //确认元素是否存在
        cy.get('div._3a7BF1Hp._2gSscZw5._1yszss1X').should('exist');

        //截图
        cy.screenshot('幸运抽奖页面');

        // 点击 评价有礼
        cy.contains('评价有礼').should('be.visible').click();
        cy.wait(2000);
        
        //确认元素是否存在
        cy.get('div._3a7BF1Hp._2gSscZw5._1yszss1X').should('exist');
        cy.contains('亲，您还没有评价有礼活动哦~').should('be.visible');

        //截图
        cy.screenshot('评价有礼页面');

        // 点击 幸运锦鲤
        cy.contains('幸运锦鲤').should('be.visible').click();
        cy.wait(2000);

        //确认元素是否存在
        cy.get('div.gkv1t706._3WEGmgu3.mzc-column-container.mzc-margin.mzc-margin-small').should('exist');
        
        //截图
        cy.screenshot('幸运锦鲤页面');

        // 点击 扭蛋机
        cy.contains('扭蛋机').should('be.visible').click();
        cy.wait(2000);

        //确认元素是否存在
        cy.get('div._3a7BF1Hp._2gSscZw5._1yszss1X').should('exist');
        cy.contains('亲，您还没有扭蛋机活动哦~').should('be.visible');

        //截图
        cy.screenshot('扭蛋机页面');

        // 点击 疯狂老虎机  
        cy.contains('疯狂老虎机').should('be.visible').click();
        cy.wait(2000);

        //确认元素是否存在
        cy.get('div.jBPeuJLG._3WEGmgu3.mzc-column-container.mzc-margin.mzc-margin-small').should('exist');
       
        //截图
        cy.screenshot('疯狂老虎机页面');

        // 点击 翻牌赢好礼
        cy.contains('翻牌赢好礼').should('be.visible').click();
        cy.wait(2000);

         //确认元素是否存在
         cy.get('div.enjQyHez._3WEGmgu3.mzc-column-container.mzc-margin.mzc-margin-small').should('exist');
       
         //截图
         cy.screenshot('疯狂老虎机页面');

         //点击 拉新有礼
         cy.contains('拉新有礼').should('be.visible').click();
         cy.wait(2000);

         //确认元素是否存在
         cy.get('div.j4BWviGu._3WEGmgu3.mzc-column-container.mzc-margin.mzc-margin-small').should('exist');
         //截图
         cy.screenshot('拉新有礼页面');

         //点击 邀请关注有礼
         cy.contains('邀请关注有礼').should('be.visible').click();
         cy.wait(2000);

         //确认元素是否存在
         cy.get('div.O_zSH60t._3WEGmgu3.mzc-column-container.mzc-margin.mzc-margin-small').should('exist');
         //截图
         cy.screenshot('邀请关注有礼页面');

         //点击 天天拼团
         cy.contains('天天拼团').should('be.visible').click();
         cy.wait(2000);

         //确认元素是否存在
         cy.get('div._3a7BF1Hp._2gSscZw5._1yszss1X').should('exist');
         cy.contains('亲，您还没有天天拼团活动哦~').should('be.visible');

         //截图
         cy.screenshot('天天拼团页面');

         //点击 疯狂砍价
         cy.contains('疯狂砍价').should('be.visible').click();
         cy.wait(2000);

         //确认元素是否存在
         cy.get('div._3a7BF1Hp._2gSscZw5._1yszss1X').should('exist');
         
         //截图
         cy.screenshot('疯狂砍价页面');

         //点击 收藏/加购享优惠
         cy.contains('收藏/加购享优惠').should('be.visible').click();
         cy.wait(2000);

         //确认元素是否存在
         cy.get('div._3a7BF1Hp._2gSscZw5._1yszss1X').should('exist');
         cy.contains('亲，您还没有收藏/加购享优惠的活动哦~').should('be.visible');

         //截图
         cy.screenshot('收藏加购享优惠页面');

         //点击 前N件优惠
         cy.contains('前N件优惠').should('be.visible').click();
         cy.wait(2000);

         //确认元素是否存在
         cy.get('div.MjhDGzG6._3WEGmgu3.mzc-column-container.mzc-margin.mzc-margin-small').should('exist');
         //截图
         cy.screenshot('前N件优惠页面');

        
    })

    it("7. 涨粉引流主要页面加载情况", () => {
        
        cy.get('a.VU2j0npV').should('be.visible').click();
        cy.wait(2000);

        // 点击涨粉引流
        cy.contains('涨粉/引流').should('be.visible').click();
        cy.wait(2000);

        //确认元素是否存在
        cy.contains('活动管理').should('be.visible');
        //截图
        cy.screenshot('涨粉引流页面');

        //点击 活动管理
        cy.contains('活动管理').should('be.visible').click();
        cy.wait(2000);

        //确认元素是否存在
        cy.contains('涨粉').should('be.visible');
        //点击 商品浏览
        cy.get('div._1czTjgIL').should('be.visible').eq(1).click();
        cy.wait(2000);
        //点击 店铺首页浏览tab
        cy.get('div._1czTjgIL').should('be.visible').eq(2).click();
        cy.wait(2000);
        //点击 直播间浏览tab
        cy.get('div._1czTjgIL').should('be.visible').eq(3).click();
        cy.wait(2000);
        //截图  
        cy.screenshot('活动管理浏览页面');
        
        //点击 店铺涨粉
        cy.get('li.ant-menu-item.ant-menu-item-only-child.uM_fMF31').should('be.visible').eq(0).click();
        cy.wait(2000);

        //确认元素是否存在
        cy.contains('任务类型').should('be.visible');
        //截图
        cy.screenshot('店铺涨粉页面');      

        //点击 侧边商品浏览 
        cy.get('li.ant-menu-item.ant-menu-item-only-child.uM_fMF31').should('be.visible').eq(1).click();
        cy.wait(2000);
        //确认元素是否存在
        cy.contains('投放服务类型').should('be.visible');
        //截图
        cy.screenshot('侧边商品浏览页面');

        //点击 店铺首页浏览
        cy.get('li.ant-menu-item.ant-menu-item-only-child.uM_fMF31').should('be.visible').eq(2).click();
        cy.wait(2000);

        //确认元素是否存在
        cy.contains('无定向条件').should('be.visible');

        //点击 直播间浏览
        cy.get('li.ant-menu-item.ant-menu-item-only-child.uM_fMF31').should('be.visible').eq(3).click();
        cy.wait(2000);

         //确认元素是否存在
         cy.contains('下一步 设置活动信息').should('be.visible');

        //截图
        cy.screenshot('直播间浏览页面');

        //点击涨粉托管包
        cy.contains('涨粉托管包').should('be.visible').click();
        cy.wait(2000);  
        //确认元素是否存在
        cy.contains('每天400粉丝，持续5天').should('be.visible');
        cy.contains('提示').should('be.visible');
        //截图
        cy.screenshot('涨粉托管包页面');

        //点击 会员拉新
        cy.contains('会员拉新').should('be.visible').click();
        cy.wait(2000);
        //截图
        cy.screenshot('会员拉新页面');

    })

    it("8. crm主要页面加载情况", () => {

        // 点击crm
        cy.contains('客户管理').should('be.visible').click();
        cy.wait(2000);

        //点击订单分组
        cy.contains('订单分组').should('be.visible').click();
        cy.wait(2000);

        //确认元素是否存在
        cy.contains('全店客户').should('be.visible');
        cy.contains('专属折扣').should('be.visible');

        //截图
        cy.screenshot('订单分组页面');

        //点击 手动分组
        cy.contains('手动分组').should('be.visible').click();
        cy.wait(2000);

        //确认元素是否存在
        cy.contains('最早订单数据').should('be.visible');
        cy.contains('创建分组').should('be.visible');

        //截图
        cy.screenshot('手动分组页面');

        //点击 RFM分组
        cy.contains('RFM分组').should('be.visible').click();
        cy.wait(2000);
        //确认元素是否存在
        cy.contains('分组客户信息').should('be.visible');

        //截图
        cy.screenshot('RFM分组页面');
        //点击 创建分组
        cy.contains('创建分组').should('be.visible').click();
        cy.wait(2000);
        //确认元素是否存在
        cy.contains('分组类型').should('be.visible');
        cy.contains('分组名称').should('be.visible');
        cy.contains('预测分组人数').should('be.visible');
        cy.contains('完成创建').should('be.visible');
        //截图
        cy.screenshot('创建分组页面');

        //点击 客户列表
        cy.contains('客户列表').should('be.visible').click();
        cy.wait(2000);
        //确认元素是否存在
        cy.contains('客户名称').should('be.visible');
        cy.contains('购买').should('be.visible');

        //截图
        cy.screenshot('客户列表页面');
    

    })



});


