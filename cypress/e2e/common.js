export function setCustomCookies() {
  // 通过设置 cookie 来模拟已登录状态
  const session_id = Cypress.env("session_id");
  cy.setCookie("session", session_id); // 线上
  cy.setCookie("super_id", session_id); // 本地、测试环境
}


export function setupTest() {
  setCustomCookies();

  // 访问美折网站首页
  cy.visit("https://meizhe.meideng.net/home");
  cy.wait(3000);

  //检测是否存在引导弹窗
   cy.get('body').then($body => {
    // 当不存在广告弹窗,则继续执行
    if (!$body.find('#mz-global-adv-img').length || !$body.find(':contains("全局弹层_")').length) {
      // 存在新功能引导弹窗,则关闭
      if ($body.find(':contains("新功能引导")').length) {
        cy.contains('我知道了').click();
      }
    
    }
 })
  
  // 禁用谷歌分析追踪功能
  cy.window().then((win) => {
    win.ga = () => {};
  });
}