import "cypress-real-events";
import { setupTest } from '../../common.js';
import { gzylcreate } from './gzyl_xinjian.cy.js';  


describe("关注有礼活动流程", () => {
    beforeEach(() => {
      setupTest();
    
    });

    it("1. 创建关注有礼活动", () => {
        gzylcreate();
        
    })







});




