const { defineConfig } = require('cypress');
const fs = require('fs');



module.exports = defineConfig({
  e2e: {
    env:{
      session:"f4735d0a-ec02-4013-8b2b-07ec5f033353",
    },
    baseUrl: 'https://meizhe.meideng.net',
    specPattern: 'cypress/e2e/**/*.cy.{js,jsx,ts,tsx}',
    viewportWidth: 1440,
    viewportHeight: 900,
    video: false,
    videoUploadOnPasses: false,
    reporter: 'mochawesome',
    reporterOptions: {
      reportDir: 'mochawesome-report',
      reportFilename: 'mochawesome',
      overwrite: false, 
      json: true,
      quiet: true,
    },
    setupNodeEvents(on, config) {
      
      //清理旧的mochawesome-report目录
      on('before:run', () => {
        // 清理mochawesome-report目录
        console.log('开始前清理mochawesome-report目录');
        //const reportPath = path.join(__dirname, 'mochawesome-report');

         // 清理旧的测试报告
        if (fs.existsSync('C:\\Users\\zhanglu\\meizhe2025\\mochawesome-report')) {
        fs.rmSync('C:\\Users\\zhanglu\\meizhe2025\\mochawesome-report', { recursive: true });

        // 清理mochawesome-report目录
        console.log('开始前清理screenshots目录'); 
          
        if (fs.existsSync('C:\\Users\\zhanglu\\meizhe2025\\cypress\\screenshots')) {
        fs.rmSync('C:\\Users\\zhanglu\\meizhe2025\\cypress\\screenshots', { recursive: true });
        }

      }
    
      })

   

      on('before:browser:launch', (browser, launchOptions) => {
        if (browser.name === 'chrome') {
          launchOptions.args.push('--disable-blink-features=AutomationControlled');
          launchOptions.args.push('--disable-web-security');
        }
        return launchOptions;
      });

      on('task', {
        generateReport: () => {
          try {
            return require('./utils/generate-feishu-report')();
          } catch (error) {
            console.error('生成报告失败:', error);
            throw new Error(`报告生成失败: ${error.message}`);
          }
        },
      });
    },

  },
 
});
