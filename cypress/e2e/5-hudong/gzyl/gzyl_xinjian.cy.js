

//将测试用例导为函数
export const gzylcreate = ()  =>  {
    //创建关注有礼活动

    //进入美折
    cy.wait(2000);

    //点击关注有礼
    cy.contains('关注有礼').should('be.visible').click();
    cy.wait(7000);

    //检查当前地址是否包含指定的URL
    cy.url().should('include', '/wl/fg/create#step=1');

    //点击添加奖品
    cy.contains('添加奖品').should('be.visible').click();
    
    //点击新建店铺优惠券
    cy.contains('新建店铺优惠券').should('be.visible').click();

    //点击好的，去创建
    cy.get('button._10FPpG77._1O3lqufx._2NB3rG9u._1CC5_bmo.mzc-margin.mzc-margin-medium-horz.mzc-margin-small-vert').should('be.visible').eq(1).click();

    //系统新开一页,截图查看
    cy.screenshot('新建店铺优惠券');
 
    
    cy.wait(7000);

    //点击已创建，去设置
    cy.get('button._10FPpG77._2HNw7_rq.YQ6MBSnb._3S4rs61U._1CC5_bmo.mzc-margin.mzc-margin-medium-horz.mzc-margin-small-vert').should('be.visible').eq(1).click();

    //选择优惠券
    cy.get('div.xlNmrkyN.xJDtP9VY').eq(0).click();

    //点击添加
    cy.get('button._10FPpG77._1O3lqufx._2NB3rG9u._1CC5_bmo.mzc-margin.mzc-margin-medium-horz.mzc-margin-small-vert').should('be.visible').click();

    //修改时间点击7天
    //cy.contains('帮我修改').should('be.visible').click();

    //点击下一步发布活动
    cy.contains('下一步 发布活动').should('be.visible').click();

    //点击复制链接
    cy.contains('复制链接').should('be.visible').click();

    //点击发布成功，下一步
    cy.contains('发布成功，下一步').should('be.visible').click();

    //点击查看活动详情
    cy.contains('查看活动详情').should('be.visible').click();
    cy.wait(10000);

    //截图
    cy.screenshot('关注有礼活动详情');
    






    

    





};