// 将测试用例导出为函数
export const createWatermark = () => {

        // 创建水印活动
        // 检查页面是否有主图水印按钮并点击
        cy.log('创建水印');
    cy.contains('主图水印').should('be.visible').click();
    cy.wait(7000);
        
        // 处理"多尺寸水印上线"弹窗
     cy.get('body').then($body => {
        if ($body.find(':contains("多尺寸水印上线啦")').length) {
            cy.contains('我知道了').click();
        }
    });
  
      //点击新功能引导，我知道了
      cy.contains('我知道了').should('be.visible').click();

      cy.wait(3000);
    
        // 等待页面跳转跳到指定 URL
        cy.url().should('include', 'shuiyin-new/template');
        
        
        // 检查是否进入主图水印并点击高级版
        cy.contains('高级版').should('be.visible').click();
  
        // 悬停在第一个水印模板上并点击1:1水印按钮
        cy.get('div.nVWvCqpy').eq(2).realHover();

        cy.get('div.nVWvCqpy').should('be.visible');

        //等待悬停操作完成
        cy.wait(3000);

        //点击创建水印活动
        cy.get('button.DnvwO91p._10FPpG77._1O3lqufx._2NB3rG9u._1CC5_bmo.mzc-margin.mzc-margin-medium-horz.mzc-margin-small-vert').should('be.visible').eq(2).click();
  
        // 检查是否成功进入编辑器页面
        cy.url().should('include', 'shuiyin-new/create').wait(2000);
  
        //引导点击下一步
         cy.get('button.ant-btn.ant-btn-primary.ant-btn-color-primary.ant-btn-variant-solid.ant-btn-sm.ant-tour-next-btn').should('be.visible').click();

         //引导点击下一步
         cy.get('button.ant-btn.ant-btn-primary.ant-btn-color-primary.ant-btn-variant-solid.ant-btn-sm.ant-tour-next-btn').should('be.visible').click();

         //引导点击下一步
         cy.get('button.ant-btn.ant-btn-primary.ant-btn-color-primary.ant-btn-variant-solid.ant-btn-sm.ant-tour-next-btn').should('be.visible').click();

         //引导点击下一步
         cy.get('button.ant-btn.ant-btn-primary.ant-btn-color-primary.ant-btn-variant-solid.ant-btn-sm.ant-tour-next-btn').should('be.visible').click();

         //结束引导
         cy.get('button.ant-btn.ant-btn-primary.ant-btn-color-primary.ant-btn-variant-solid.ant-btn-sm.ant-tour-next-btn').should('be.visible').click();
         
         //点击添加商品
         cy.get('div.v_xfjJRN._3WEGmgu3.TeWGv5Dl.mzc-column-container.mzc-margin.mzc-margin-small').should('be.visible').click();

         //点击第一个选择商品
         cy.contains('选择商品').eq(0).click();

         //如果没有弹窗，则继续执行
// 这段代码的作用是检查页面中是否存在特定的提示弹窗。
// 首先，使用 cy.get('body') 获取整个页面的 body 元素。
// 然后通过 .then($div) 进入一个回调函数，在这个回调函数中操作 $body 元素。
// 在回调函数里，使用 $div.find(':contains("商品已参加其他同类水印计划，本计划开始时将自动应用此水印，是否加入？")') 查找页面中是否包含指定文本的元素。
// 如果找到的元素数量大于 0，说明存在该提示弹窗，此时使用 cy.contains('确定').eq(0).click() 点击弹窗中的第一个“确定”按钮。
cy.get('div').then($div => {
    if ($div.find(':contains("商品已参加其他同类水印计划，本计划开始时将自动应用此水印，是否加入？")').length) {
        cy.get('button._10FPpG77._1O3lqufx._2NB3rG9u._1CC5_bmo.mzc-margin.mzc-margin-medium-horz.mzc-margin-small-vert').eq(0).click();
    }
})
        

         //点击仓库中
         cy.contains('仓库中').click();

         //点击第一个选择商品
         cy.contains('选择商品').eq(0).click();

         cy.get('div').then($div => {
            if ($div.find(':contains("商品已参加其他同类水印计划，本计划开始时将自动应用此水印，是否加入？")').length) {
                cy.get('button._10FPpG77._1O3lqufx._2NB3rG9u._1CC5_bmo.mzc-margin.mzc-margin-medium-horz.mzc-margin-small-vert').eq(0).click();
            }
        })
         //点击确定
         cy.get('div.MdjTA3xO._1RoRMXu4.TeWGv5Dl.mzc-row-container').click();


         //点击高级版筛选模板
         //cy.contains('高级版').click();
         //点击模板
        // cy.get('div.q8_t2tj0._3wegmgu3.tewgv5dl.mzc-row-container').first().click().wait(2000);

         //弹层提示点击确定
         //cy.get('button._10FPpG77._1O3lqufx._2NB3rG9u._1CC5_bmo.mzc-margin.mzc-margin-medium-horz.mzc-margin-small-vert').should('be.visible').click();

         //点击下一步发布
         cy.contains('下一步 发布').should('be.visible').click();

         //点击确定发布
         cy.contains('确认发布').should('be.visible').click();

         //等待发布完成出现弹层
         cy.wait(15000);
         //点击查看任务详情
         cy.contains('查看任务详情').should('be.visible').click();

         cy.wait(10000);

};