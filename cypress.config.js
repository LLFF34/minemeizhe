const { defineConfig } = require('cypress');
const fs = require('fs');
const path = require('path');
const constants = require('./utils/constants');

console.log("cypress config sessionId:", constants.sessionId, "enableServices:", constants.enableServices);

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
    try {
      fs.rmSync(itemPath, { recursive: true, force: true });
    } catch (error) {
      console.error("removeDir", itemPath, "error:", error.message);
    }
  }
}

module.exports = defineConfig({
  experimentalCspAllowList: true,
  screenshotOnRunFailure: true,
  // experimentalRunEvents: true,
  env: {
    sessionId: constants.sessionId,
  },
  e2e: {
    env: {
      sessionId: constants.sessionId,
    },
    baseUrl: 'https://meizhe.meideng.net',
    specPattern: 'cypress/e2e/**/*.cy.{js,jsx,ts,tsx}',
    viewportWidth: 1440,
    viewportHeight: 900,
    video: false,
    videoUploadOnPasses: false,
    reporter: 'cypress-mochawesome-reporter',
    reporterOptions: constants.reporterOptions,
    setupNodeEvents(on, config) {

      //清理旧的mochawesome-report目录
      on('before:run', () => {
        // 清理mochawesome-report目录
        console.log('开始前清理mochawesome-report目录');
        // 清理旧的测试报告
        removeDir(constants.reportPath);
        // 清理mochawesome-report目录
        console.log('开始前清理screenshots目录');
        removeDir(constants.screenshotsPath)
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

      on('after:screenshot', (details) => {
        const oldImgPath = details.path
        const prefix = constants.screenshotsName == constants.originScreenshotsName ? '' : constants.screenshotsName
        const newImgPath = `${prefix}/${constants.removeProjectPathPrefix(oldImgPath, constants.screenshotsPath)}`
        return new Promise((resolve, reject) => {
          // fs.rename(oldImgPath, newImgPath, (err) => {
          //   if (err) return reject(err)

          resolve({ path: newImgPath })
          // })
        })
      })
    },

  },
});
