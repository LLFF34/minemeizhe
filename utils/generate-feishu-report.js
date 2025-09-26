const axios = require('axios');
const { merge } = require('mochawesome-merge');
const { glob } = require('glob');
const generator = require('mochawesome-report-generator');
const fs = require('fs');
const path = require('path');
const constants = require('./constants');

function buildErrorMessage(errorMsg) {
  return {
    msg_type: "post",
    content: {
      post: {
        zh_cn: {
          title: `❌ ${constants.titlePrefix} 生成美折测试报告失败`,
          content: [
            [{ tag: "text", text: errorMsg }],
          ]
        }
      }
    }
  }
}


async function sendFeishuMessage(message) {
  await axios.post(`https://open.feishu.cn/open-apis/bot/v2/hook/${constants.feishuToken}`, message);
}

function isInvalidArray(data) {
  return !data || !Array.isArray(data) || data.length === 0;
}

function processMergedReport(mergedReport) {
  if (!mergedReport || isInvalidArray(mergedReport.results)) {
    return mergedReport;
  }
  mergedReport.results.forEach(result => {
    if (!result || isInvalidArray(result.suites)) {
      return;
    }
    result.suites.forEach(suite => {
      if (!suite || isInvalidArray(suite.tests)) {
        return;
      }
      suite.tests.forEach(test => {
        if (!test.context) {
          return;
        }
        const orginContext = JSON.parse(test.context);
        if (!orginContext || Array.isArray(orginContext) || isInvalidArray(orginContext.value)) {
          return;
        }
        const newContext = orginContext.value.flat().map(item => {
          return { "title": item, "value": [[item]] }
        });
        test.context = JSON.stringify(newContext);
      });
    });
  });
  return mergedReport;
}

// ================= 核心功能 =================
async function generateReport() {
  try {
    const reportDir = constants.reportPath;

    // 打印配置信息
    console.log('当前配置:', {
      "报告目录": reportDir,
      "截图目录": constants.screenshotsPath,
      "查找的JSON文件": constants.reportJsonName,
    });
    console.log('开始生成测试报告...');


    // 1. 确保目录存在
    if (!fs.existsSync(reportDir)) {
      console.log(`报告目录不存在，将创建: ${reportDir}`);
      fs.mkdirSync(reportDir, { recursive: true });
    }

    // 2. 查找所有测试结果文件
    console.log('正在查找报告文件:', constants.reportJsonPath);
    // Change to use absolute path pattern
    // 使用更宽松的文件匹配模式
    const jsonFiles = glob.sync(`${reportDir}/**/*.json`, {
      dot: true,
      nodir: true,
      absolute: true
    });

    // 添加文件存在检查
    if (!jsonFiles.length) {
      const errorMsg = `在目录 ${reportDir} 中未找到匹配 *.json 的报告文件`;
      console.error(errorMsg);
      await sendFeishuMessage(buildErrorMessage(errorMsg));
      process.exit(1);
    }
    console.log('找到的报告文件:', jsonFiles);
    if (jsonFiles.length === 0) {
      const errorMsg = '未找到任何测试结果文件，请检查配置路径和模式。';
      console.error(errorMsg);
      await sendFeishuMessage(buildErrorMessage(errorMsg));
      throw new Error(errorMsg);
    }

    // 3. 合并所有测试结果文件
    console.log('正在合并测试结果文件...');
    const mergedReport = processMergedReport(await merge({
      files: jsonFiles
    }));

    // 4. 生成 HTML 报告
    console.log('正在生成 HTML 报告...');
    await generator.create(mergedReport, {
      ...constants.reporterOptions,
      reportDir,
      overwrite: true
    });

    // 提取报告关键信息
    const { stats } = mergedReport;
    const { tests, passes, failures, duration } = stats;
    const passRate = ((passes / tests) * 100).toFixed(2);
    const restitle = mergedReport.results.flatMap(result =>
      result.suites ? result.suites.map(suite => suite.title) : []
    ).join('、');

    // 提取失败用例详情
    const failedTests = [];
    mergedReport.results.forEach(result => {
      if (result.suites && result.suites.length) {
        result.suites.forEach(suite => {
          if (suite.tests && suite.tests.length) {
            suite.tests.forEach(test => {
              if (test.state === 'failed') {
                failedTests.push({
                  suite: suite.title,
                  test: test.title
                });
              }
            });
          }
        });
      }
    });

    // 5. 准备飞书消息
    const message = {
      msg_type: "post",
      content: {
        post: {
          zh_cn: {
            title: `${failures > 0 ? '❌' : '✅'}${constants.titlePrefix} 美折测试报告汇总`,
            content: [
              //添加title
              [{ tag: "text", text: `测试内容: ${restitle}` }],
              [{ tag: "text", text: `总用例数: ${tests}` }],
              [{ tag: "text", text: `通过数: ${passes}` }],
              [{ tag: "text", text: `失败数: ${failures}` }],
              [{ tag: "text", text: `通过率: ${passRate}%` }],
              [{ tag: "text", text: `用时: ${(duration / 1000).toFixed(2)} 秒` }],
              [{ tag: "text", text: `测试时间: ${new Date().toLocaleString()}` }],
              ...(constants.jenkinsReportUrl ?
                // 添加 Jenkins 报告链接
                [[{ tag: "a", text: "点击查看 Jenkins 测试报告", href: constants.jenkinsReportUrl }]] : [
                  // 添加报告路径
                  [{ tag: "text", text: `报告路径: ${path.join(reportDir, `${constants.reportFilename}.html`)}` }],
                  // 添加查看截图路径
                  [{ tag: "text", text: `截图路径: ${constants.screenshotsPath}` }],
                ]),
              // 添加失败用例详情
              ...(failures > 0 ? [
                [{ tag: "text", text: "\n 失败用例详情:" }],
                ...failedTests.map(item => [
                  { tag: "text", text: `- 套件: ${item.suite}` },
                  { tag: "text", text: `  用例: ${item.test}` }
                ])
              ] : [])
            ]
          }
        }
      }
    };

    if (constants.ignoreSuccessfulReport && failures === 0) {
      console.log('忽略成功报告，不发送飞书消息');
      return { success: true, message: '测试报告已生成，但忽略成功报告，不发送飞书消息' };
    }
    // 6. 发送飞书消息
    console.log('正在发送飞书报告...');
    await sendFeishuMessage(message);
    console.log('飞书报告已发送');

    return { success: true, message: '测试报告已生成并发送' };
  } catch (error) {
    console.error('生成或发送报告失败:', error);
    return {
      error: error.message,
      stack: error.stack // 包含错误堆栈信息
    };
  }
}

generateReport()
// 直接导出函数
module.exports = generateReport;
