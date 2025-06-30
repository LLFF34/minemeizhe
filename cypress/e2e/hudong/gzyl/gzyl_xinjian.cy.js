

//将测试用例导为函数
export default gzylcreate = ()  =>  {
    //创建关注有礼活动
    //点击关注有礼
    cy.contains('关注有礼').should('be.visible').click();
    cy.wait(7000);

    

};