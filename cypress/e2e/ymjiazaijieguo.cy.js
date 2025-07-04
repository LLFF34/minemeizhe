import "cypress-real-events";
import { setupTest } from './common.js';

describe("主要页面跳转落地加载结果", () => {
    beforeEach(() => {
      setupTest();
    
    });

    it("1. 首页导航栏所有关键跳转", () => {
        // 导航栏跳转
        cy.contains('促销').should('be.visible').click();
        cy.wait(2000);

        // 确认元素是否存在
        cy.get('div._1t2e0L4V._2y-RzB5a.mzc-column-container.mzc-margin.mzc-margin-large').should('exist');
        cy.contains('价格标签').should('be.visible');
        cy.contains('活动备注').should('be.visible');
        cy.contains('下一步 选择活动商品').should('be.visible');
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
        cy.contains('功能介绍').should('be.visible');
        cy.contains('活动创建').should('be.visible');
        cy.contains('余额不足提醒').should('be.visible');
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
        cy.contains('满减/满包邮').should('be.visible').click();
        cy.wait(2000);

        // 确认元素是否存在
        cy.get('div.BYLQkoJX.kfmTPc9a._1RoRMXu4.mzc-row-container').should('exist');

        // 截屏
        cy.screenshot('满减/满包邮落地页');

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
        cy.screenshot('全店折扣/减价落地页');

        // 点击 全店满减/包邮
        cy.contains('全店满减/包邮').should('be.visible').click();
        cy.wait(2000);

        // 确认元素是否存在
        cy.get('div.GYJpCAhE._3WEGmgu3.mzc-row-container.mzc-margin.mzc-margin-large').should('exist');

        // 截屏
        cy.screenshot('全店满减/包邮落地页');

        // 点击 定时折上折
        cy.contains('定时折上折').should('be.visible').click();
        cy.wait(2000);

        // 确认元素是否存在
        cy.get('div.BYLQkoJX.kfmTPc9a._1RoRMXu4.mzc-row-container').should('exist');

        // 截屏
        cy.screenshot('定时折上折落地页');

        // 点击 折扣 2024
        cy.contains('折扣 2024').should('be.visible').click();
        cy.wait(2000);

        // 确认元素是否存在
        cy.get('div.Go_jlKKJ._2y-RzB5a.mzc-column-container.mzc-margin.mzc-margin-small').should('exist');

        // 截屏
        cy.screenshot('折扣 2024落地页');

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
        cy.get('div#main-content.legacy-content.m2-container.mz-main-wrapper').should('exist');
        cy.contains('永久删除').should('be.visible');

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
        cy.get('button.RoiJudZ3._10FPpG77._1O3lqufx._2NB3rG9u._1_W4UU-M.mzc-margin.mzc-margin-large-horz.mzc-margin-medium-vert').should('be.visible').click();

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



});


