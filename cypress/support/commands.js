// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })

import 'cypress-real-events/support';

Cypress.Commands.add('closeWatermarkAlert', () => {
  cy.get('body').then($body => {
    if ($body.find(':contains("多尺寸水印上线啦")').length) {
      cy.contains('我知道了').click();
    }
  });
});
Cypress.Commands.add('closePopup',()=>{
  cy.get('body').then(($body) => {
      const global_popwin_close = $body.find('button.mz-modal-adv-close-button:visible');
      const global_tip1_close = $body.find('button.ant-tour-close:visible');
      const global_tip2_close = $body.find('button.mzc-margin-large-horz:contains("知道了")');
      if (global_popwin_close.length !== 0) {
        cy.wrap(global_popwin_close).click(); // 使用 cy.wrap 包装 jQuery 对象
      }
      if (global_tip1_close.length !== 0){
        cy.wrap(global_tip1_close).click();
      }
      if (global_tip2_close.length !== 0){
        cy.wrap(global_tip2_close).click();
      }
    });
})