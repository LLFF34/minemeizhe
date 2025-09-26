const path = require('path');
const projectPath = path.dirname(__dirname);


function removeProjectPathPrefix(name, dirPath) {
    dirPath = dirPath || projectPath;
    return name.replace(dirPath, '').replace(/^\/+/, '')
}
const isDev = process.env.NODE_ENV === 'development';
const titlePrefix = isDev ? `[开发环境] ${process.env.TEST_ENV_ADDR}` : '[线上环境]';
const sessionId = process.env.SESSION_ID || 'b8500172-6aa4-475d-934f-c432fc1b7103';
const feishuToken = process.env.FEISHU_TOKEN || 'f131644d-a3a1-48d6-a96d-ccd87a72291b';
const ignoreSuccessfulReport = process.env.SUCCESSFUL_REPORT_BEEN_SENT === 'false';
const jenkinsReportUrl = process.env.JENKINS_REPORT_URL || '';
const enableServicesSet = new Set((process.env.ENABLE_SERVICES || 'meizhe mshow sms kanjia shuiyin').split(' ').filter(i => i));
const enableServices = {
    meizhe: enableServicesSet.has('meizhe'),
    mshow: enableServicesSet.has('mshow'),
    sms: enableServicesSet.has('sms'),
    kanjia: enableServicesSet.has('kanjia'),
    shuiyin: enableServicesSet.has('shuiyin'),
}

const reportName = 'mochawesome-report';
const reportPath = path.join(projectPath, reportName);
const originScreenshotsName = path.join('cypress', 'screenshots');
const screenshotsName = process.env.SCREENSHOTS_NAME || originScreenshotsName;
const screenshotsPath = path.join(projectPath, originScreenshotsName);
console.log({
    "报告目录": reportPath,
    "截图目录": screenshotsPath,
    "截图前缀": screenshotsName,
    "报告文件名": reportName,
});
const reportFilename = 'mochawesome';
const reportJsonName = `${reportFilename}.json`;
const reportJsonPath = path.join(reportPath, reportJsonName);
const reporterOptions = {
    reportDir: reportName,
    reportFilename,
    reportPageTitle: `${titlePrefix} 美折自动化测试报告`,
    overwrite: false,
    json: true,
    quiet: true,
    html: false,
    charts: true,
    embeddedScreenshots: true,
    inlineAssets: true,
    saveAllAttempts: false,
}

module.exports = {
    isDev,
    sessionId,
    feishuToken,
    ignoreSuccessfulReport,
    jenkinsReportUrl,
    titlePrefix,
    reportName,
    reportFilename,
    reportPath,
    reportJsonName,
    reportJsonPath,
    originScreenshotsName,
    screenshotsName,
    screenshotsPath,
    reporterOptions,
    enableServices,
    removeProjectPathPrefix,
}