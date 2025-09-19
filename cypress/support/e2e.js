// ***********************************************************
// This example support/e2e.js is processed and
// loaded automatically before your test files.
//
// This is a great place to put global configuration and
// behavior that modifies Cypress.
//
// You can change the location of this file or turn off
// automatically serving support files with the
// 'supportFile' configuration option.
//
// You can read more here:
// https://on.cypress.io/configuration
// ***********************************************************

// Import commands.js using ES2015 syntax:
import './commands'
import "cypress-fs";
import 'cypress-mochawesome-reporter/register';

Cypress.on('uncaught:exception', (e, runnable) => {
  console.log('捕获到异常:', e.message);
  return false; // 防止 Cypress 将此异常记录为测试失败
});


// 监听测试运行完成事件，在测试失败时截图
Cypress.on('test:after:run', (test, runnable) => {
  if (test.state === 'failed') {
    const screenshotName = `failed-${test.title.replace(/\s+/g, '-')}-${Date.now()}`;
    cy.screenshot(screenshotName, {
      capture: 'fullPage', // 捕获整个页面
      overwrite: false    // 不覆盖已有截图
    }).then(() => {
      console.log(`测试失败截图已保存: ${screenshotName}`);
    });
  }
});
