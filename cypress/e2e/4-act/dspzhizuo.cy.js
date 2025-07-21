import { setupTest } from '../common.js';

describe('短视频制作', () => {
    beforeEach(() => {
      setupTest();
    });

    it('短视频制作', () => {

      cy.log('进入短视频制作');
      //hover 素材 出现菜单 点击短视频制作
      cy.get('li.YR7K63Ew.header-nav-list').eq(2).realHover();
      cy.contains('短视频制作').should('be.visible').click();
      cy.wait(3000);

      //悬停模板，点击开始制作
      cy.get('span._3LGKM2qI._1Zl0OFEp._3OHrno9B._3ZumXtNi._3DXNfCAE.mzc-margin.mzc-margin-small-horz.mzc-margin-medium-vert').eq(4).trigger('mouseover').trigger('mouseenter');
      cy.contains('开始制作').should('be.visible').click();
      cy.wait(3000);

      //点击替换图片
      cy.contains('替换图片').eq(0).click();
      cy.wait(2000);

      //截图
      cy.screenshot('短视频替换图片');

      //点击选择图片
      cy.contains('选择图片').click();
      cy.get('i.icon.icon-guanbi.mzc-margin.mzc-margin-xs._2EtgTS19').click();

      //点击下载
      cy.contains('下载').click();
      cy.wait(2000);

      //截图
      cy.screenshot('短视频下载图片');
      
      //点击不想等了
      cy.contains('不想等了').click();

      //截图
      cy.screenshot('短视频任务列表');

      //点击所有模板
      cy.contains('所有模板').click();  
      cy.wait(2000);

      //截图
      cy.screenshot('短视频所有模板');

      //点击我的模板
      cy.contains('我的模板').click();
      cy.wait(2000);

      //截图
      cy.screenshot('短视频我的模板');

   
    })  

});