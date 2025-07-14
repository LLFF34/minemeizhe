//将测试用例导为函数
export const xycjcreate = ()  =>  {
    //创建幸运抽奖活动

    //进入美折
    cy.wait(2000);

    //点击幸运抽奖
    cy.contains('幸运抽奖').should('be.visible').click();
    cy.wait(2000);

    //定位活动标题
    cy.get('input.Ns1bnhKQ').should('be.visible').eq(0).type('测试');

    //点击7天
    cy.contains('7天').should('be.visible').click();

    //点击保存活动 去添加奖品
    cy.contains('保存活动 去添加奖品').should('be.visible').click();
    cy.wait(2000);

    //点击添加奖品
    cy.contains('添加奖品').should('be.visible').click();

    //点击【点击选择】
    cy.contains('点击选择').should('be.visible').click();

    //选择优惠券
    cy.get('div.uJ2O84Vt.LGWqf6YB').should('be.visible').eq(0).click();

    //数量改成1
    cy.get('input.Ns1bnhKQ').should('be.visible').eq(0).clear().type('1');

    //点击添加
    cy.get('button._10FPpG77._1O3lqufx._2NB3rG9u._1CC5_bmo.mzc-margin.mzc-margin-medium-horz.mzc-margin-small-vert').should('be.visible').click();

    
    //点击添加奖品
    cy.contains('添加奖品').should('be.visible').click();

    //点击商品优惠券
    cy.contains('商品优惠券').should('be.visible').click();

    //点击【点击选择】
    cy.contains('点击选择').should('be.visible').click();

    //选择优惠券
    cy.get('div.uJ2O84Vt.LGWqf6YB').should('be.visible').eq(0).click();

    //点击添加
    cy.get('button._10FPpG77._1O3lqufx._2NB3rG9u._1CC5_bmo.mzc-margin.mzc-margin-medium-horz.mzc-margin-small-vert').should('be.visible').click();

    //点击添加奖品
    cy.contains('添加奖品').should('be.visible').click();

    //点击自定义奖品
    cy.contains('自定义奖品').should('be.visible').click();

     //定位奖品名称输入框（请输入奖品名称）
     cy.get('input[placeholder="请输入奖品名称"]').should('be.visible').eq(0).type('测试不发货');
     cy.wait(2000);

     //点击添加
    cy.get('button._10FPpG77._1O3lqufx._2NB3rG9u._1CC5_bmo.mzc-margin.mzc-margin-medium-horz.mzc-margin-small-vert').should('be.visible').click();

     // 点击下一步 设置抽奖规则
    cy.contains('下一步 设置抽奖规则').should('be.visible').click();
    cy.wait(2000);

    // 选择勾选框 
    cy.contains('直接赠送').should('be.visible').click();
    cy.contains('关注店铺赠送').should('be.visible').eq(0).click();

    // 点击下一步发布活动
    cy.contains('下一步 发布活动').should('be.visible').click();    
    
    //截图
    cy.screenshot('幸运抽奖活动详情');



   


















};