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

```bash
yarn install
```

## 3. 填入美折账号session

找到文件cypress文件夹下的common.js  ，更新session

```JavaScript
  cy.setCookie("session", "b8c048b4-1d60-41cf-9687-e4529513ecc4"); //要修改这里的session 因为会过期
```

## 4. 执行命令

```bash
# 运行 Cypress
npx cypress open     # 打开可视化界面
# 或
npx cypress run      # 命令行运行页面加载结果测试---推荐
```

## 5. 执行单个项目

```bash
# 执行素材测试套件
npx cypress run --spec cypress/e2e/4-act/act-suite.cy.js

# 执行关注有礼
npx cypress run --spec cypress/e2e/5-hudong/gzyl.cy.js

# 执行幸运抽奖
npx cypress run --spec cypress/e2e/5-hudong/xycj.cy.js
```
