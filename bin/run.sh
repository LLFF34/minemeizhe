#!/bin/bash

ETVAL=0

ENV=${ENV:-"production"}
CODE_URL="https://oauth.taobao.com/authorize?force_auth=false&from_site=plugins&response_type=code&client_id=12265875&state=mz_cypress_test&view=web&redirect_uri=http://meizhe.meideng.net/xxxxx?fmt=json"
IS_PROD=true
if [[ ${ENV} == "development" ]]; then
    IS_PROD=false
fi

function load_env() {
    env_file="./bin/.env.production.sh"
    if [[ ${ENV} == "development" ]]; then
        env_file="./bin/.env.development.sh"
    fi
    if [[ ! -f ${env_file} ]]; then
        print_error "${env_file} 文件不存在"
        exit 2
    fi
    # source <(cat ${env_file})
    source ${env_file}
}

function print_error() {
    echo -e "\033[31m$1\033[0m"
}

function print_help() {
    echo "Usage: bash $0 { -h | --help | cypress | get_code | login | promotion | shuiyin | wireless | report }"
    echo "e.g: $0 cypress"
    echo "e.g: ENV=development $0 cypress"
}

function exec_get_code() {
    echo "请在浏览器中打开以下链接，登录后复制地址栏中的 code 信息"
    echo "${CODE_URL}"

    echo "复制 code 后，执行如下命令"
    echo "code=xxx bash $0 login"
}

function exec_login() {
    echo "code: ${code}, SESSION_ID: ${SESSION_ID}, http_proxy: ${http_proxy}"
    schema="http"
    if [[ ${IS_PROD} == "true" ]]; then
        schema="https"
    fi
    curl -i -H "Cookie: session=${SESSION_ID};super_id=${SESSION_ID}" "${schema}://meizhe.meideng.net/user/cb?fmt=json&redirect_uri=http%3A%2F%2Fmeizhe.meideng.net%2Fxxxxx%3Ffmt%3Djson&code=${code}"
    curl -i -H "Cookie: session=${SESSION_ID};super_id=${SESSION_ID}" "${schema}://meizhe.meideng.net/user/basic-info?fmt=json"
}

function cypress() {
    npx cypress $*
}

function exec_promotion() {
    echo "促销模块"
    cypress run --spec cypress/e2e/1-myproject/meizhe2012/
}


function exec_shuiyin() {
    echo "水印模块"
    cypress run --spec cypress/e2e/4-act/act-suite.cy.js
}


function exec_wireless() {
    echo "无线互动模块"
    cypress run --spec cypress/e2e/5-hudong/gzyl.cy.js
    cypress run --spec cypress/e2e/5-hudong/xycj.cy.js
}

function exec_report {
    node utils/generate-feishu-report.js
}

function main() {
    # 命令行参数小于 1 时打印提示信息后退出
    if [ $# -lt 1 ]; then
        print_help
        exit 1
    fi
    local cmd="$1"; shift

    case "${cmd}" in
        cypress)
            load_env
            cypress "$@"
            ;;
        get_code|login|report|promotion|shuiyin|wireless)
            load_env
            exec_"${cmd}" "$@"
            ;;
        -h | --help)
            print_help
            ETVAL=1
            ;;
        *) # 匹配都失败执行
            print_help
            ETVAL=1
            ;;
    esac

    exit ${ETVAL}
}

main "$@"