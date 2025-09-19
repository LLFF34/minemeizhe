项目git：https://git.meideng.net/zhanglu/Meizhetest
环境准备：node.js    git

# 美折自动化测试

## 0. 原始文档

https://meidengtech.feishu.cn/wiki/B2vxwUPoGiDGDbkQQFwcXEU4nSg

## 1. 项目结构

```PlanText
meizhe2025/
├── .gitignore               # Git忽略文件配置
├── .venv/                   # Python虚拟环境
├── cypress/                 # Cypress测试框架相关文件
    ├── downloads/               # 测试过程中下载的文件
    ├── e2e/                     # 端到端测试用例
    │   ├── 1-myproject/         # 促销相关测试
    │   ├── 4-act/               # 素材相关测试
    │   ├── 5-hudong/            # 互动相关测试
    │   ├── common.js            # 测试公共方法-修改session
    │   └── ymjiazaijieguo.cy.js # 页面加载结果测试
    ├── fixtures/                # 测试数据文件
    │   ├── example.json
    │   ├── manjianbaoyou.xls    # 满减包邮数据
    │   └── putongzhekou.xls     # 普通折扣数据
    └── support/                 # Cypress支持文件
        ├── commands.js          # 自定义Cypress命令
        └── e2e.js               # 测试入口配置
├── mochawesome-report/      # 测试报告生成目录
├── package-lock.json        # npm依赖版本锁定文件
├── package.json             # 项目依赖和脚本配置
└── utils/                   # 工具脚本目录
     ├── feishu.js                # 飞书相关操作脚本
     └── generate-feishu-report.js # 生成飞书报告发送通知的工具





```

## 2. 安装依赖

# 克隆代码库
git clone https://git.meideng.net/zhanglu/Meizhetest

# 安装依赖
npm install         # 或 yarn install

npm install cypress-real-events --save-dev


```bash
yarn install
```

## 3. 完成登录

0. 执行 `bash ./bin/run.sh -h` 查看帮助信息
1. 保持 session_id 不变登录
    1. 获取登录链接: `bash ./bin/run.sh get_code`
    2. 设置 code 变量: `code=eq0Ykzq2GYzBjsxfHAIIdHPl3347192`
    3. 按指定 session_id 进行登录: `code=${code} bash ./bin/run.sh login`
2. 或者直接修改 session_id 登录，修改 `utils/constants.js#11` 中的 `sessionId` 为登录后的 session_id
    1. 设置 SESSION_ID 环境变量也可
3. 运行测试
   1. 线上环境: 直接运行 `npx cypress open` 或者 `bash ./bin/run.sh cypress open`
   2. 测试环境: `TEST_HOST_PORT=xxx ENV=development bash ./bin/run.sh cypress open`
      1. `TEST_HOST_PORT` 为测试环境域名，支持内外网
      2. `test5:8730` 内网配置，如 `TEST_HOST_PORT=10.23.0.7:8853`
      3. `HTTP_PROXYtest5:8730` 外网配置，如 `TEST_HOST_PORT=test5.goodtp.com:8730`

## 4. 执行命令

```bash
# 运行 Cypress
npx cypress open     # 打开可视化界面
# 或
npx cypress run      # 命令行运行页面加载结果测试---推荐
```

## 5. 执行单个项目

```bash
# 执行全页面加载情况----常用
npx cypress run --spec cypress/e2e/ymjiazaijieguo.cy.js

#执行报告推送到飞书----常用
node ./utils/generate-feishu-report.js

#执行满减模块
npx cypress run --spec cypress/e2e/1-myproject/meizhe2012/main-process-manjian.cy.js

#/执行折扣模块
npx cypress run --spec cypress/e2e/1-myproject/meizhe2012/main-process-putongzhekou.cy.js

#执行素材测试套件
npx cypress run --spec cypress/e2e/4-act/act-suite.cy.js

#执行关注有礼
npx cypress run --spec cypress/e2e/5-hudong/gzyl.cy.js

#执行幸运抽奖
npx cypress run --spec cypress/e2e/5-hudong/xycj.cy.js

