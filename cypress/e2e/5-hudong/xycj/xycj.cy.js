import "cypress-real-events";
import { setupTest } from '../../common.js';
import { xycjcreate } from './xycj_xinjian.cy.js';  


describe("幸运抽奖活动流程", () => {
    beforeEach(() => {
      setupTest();
    
    });

    it("1. 创建关注有礼活动", () => {
        xycjcreate();
        
    })



});




