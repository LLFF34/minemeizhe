const { defineConfig } = require('cypress');
const fs = require('fs');
const path = require('path');
const reportPath = path.join(__dirname, 'mochawesome-report');
const screenshotsPath = path.join(__dirname, 'cypress/screenshots');

const session_id = process.env.SESSION_ID || 'd9d97855-bcaf-4584-8e6c-a1826d8e9ac6';
console.log("cypress config session_id:", session_id);


function removeDir(dirPath, removeSelf) {
  if (!fs.existsSync(dirPath)) {
    return
  }
  if (removeSelf) {
    fs.rmSync(dirPath, { recursive: true });
    return
  }
  const items = fs.readdirSync(dirPath);
  for (const item of items) {
    const itemPath = path.join(dirPath, item);
    fs.rmSync(itemPath, { recursive: true, force: true });
  }
}

module.exports = defineConfig({
  env: {
    session_id: session_id,
  },
  e2e: {
    env:{
      session_id: session_id,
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
        // 清理旧的测试报告
        removeDir(reportPath);
        // 清理mochawesome-report目录
        console.log('开始前清理screenshots目录');
        removeDir(screenshotsPath)
      })

   

      on('before:browser:launch', (browser, launchOptions) => {
        console.log("browser name:", browser.name);
        if (['chrome', 'chromium', 'electron'].includes(browser.name)) {
          launchOptions.args.push('--disable-blink-features=AutomationControlled');
          launchOptions.args.push('--disable-web-security');
          launchOptions.args.push('--disable-gpu'); // Disable GPU acceleration
          launchOptions.args.push('--enable-unsafe-swiftshader'); // Opt into unsafe SwiftShader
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
