function setCustomCookies() {
  // 通过设置 cookie 来模拟已登录状态
  const sessionId = Cypress.env("sessionId");
  cy.setCookie("session", sessionId); // 线上
  cy.setCookie("super_id", sessionId); // 本地、测试环境
}

function setupTest() {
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
    win.ga = () => { };
  });
}



/**
 * 检查页面版本，并根据版本类型验证不同的元素
 * @param {string} nonPremiumSelector - 非旗舰版时需要验证的元素选择器
 * @param {string} activityName - 活动名称（用于日志输出）
 */
function checkElementsByVersion(nonPremiumSelector, activityName = '') {
  cy.get('body').then(($body) => {
    // 检查右上角版本是否为旗舰版
    const isPremiumVersion = $body.text().includes('旗舰体验') ||
      $body.find(':contains("旗舰体验")').length > 0;

    const activityPrefix = activityName ? `${activityName} - ` : '';

    if (isPremiumVersion) {
      // 如果是旗舰版，验证'未结束'和'已结束'元素存在
      cy.log(`${activityPrefix}当前为旗舰版`);
      cy.contains('未结束').should('exist');
      cy.contains('已结束').should('exist');
    } else {
      // 如果不是旗舰版，验证原本的元素是否存在
      cy.log(`${activityPrefix}当前不是旗舰版`);
      cy.get(nonPremiumSelector).should('exist');
    }
  });
}

module.exports = {
  setCustomCookies,
  setupTest,
  checkElementsByVersion
};