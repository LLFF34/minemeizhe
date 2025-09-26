#!/bin/bash

set -e

ROOT_DIR="$(cd "$(dirname "$(dirname "$BASH_SOURCE[0]")")" && pwd)"

DEVELOPMENT="development"
PRODUCTION="production"

NODE_ENV=${NODE_ENV:-$PRODUCTION}
CODE_URL="https://oauth.taobao.com/authorize?force_auth=false&from_site=plugins&response_type=code&client_id=12265875&state=mz_cypress_test&view=web&redirect_uri=http://meizhe.meideng.net/xxxxx?fmt=json"
IS_PROD=true
if [[ ${NODE_ENV} == ${DEVELOPMENT} ]]; then
    IS_PROD=false
fi

BUILD_HOME=${ROOT_DIR}
BUILD_IMAGE=${BUILD_IMAGE:-"mz-ui-test"}
BUILD_TAG="cypress"
spec_files=()

function print_success() {
    echo -e "\033[32m$1\033[0m"
}

function print_error() {
    echo -e "\033[31m$1\033[0m"
}

function print_warning() {
    echo -e "\033[33m$1\033[0m"
}

function print_text() {
    echo -e "$1"
}

function print_sub_text() {
    echo -e "\t$1"
}

function print_empty_line() {
    echo -e "\n\n"
}

function load_env() {
    env_file="./bin/.env.production.sh"
    if [[ ${IS_PROD} != "true" ]]; then
        env_file="./bin/.env.development.sh"
    fi
    if [[ ! -f ${env_file} ]]; then
        print_error "${env_file} 文件不存在"
        exit 2
    fi
    # source <(cat ${env_file})
    source ${env_file}


    print_success "NODE_ENV: ${NODE_ENV}, IS_PROD: ${IS_PROD}, SESSION_ID: ${SESSION_ID}, HTTP_PROXY: ${HTTP_PROXY}"
    print_success "MOCHAWESOME_REPORT_DIR: ${MOCHAWESOME_REPORT_DIR}, SCREENSHOTS_DIR: ${SCREENSHOTS_DIR}"
}

function print_help() {
    print_success "Usage: bash $0 { -h | --help | <comand> [args...] }"
    print_text "0. 支持的环境变量如下:"
    print_sub_text "1. NODE_ENV , 默认 production"
    print_sub_text "2. TEST_HOST_PORT, 线上环境无效，默认 test5:8730 内网环境"
    print_sub_text "3. SESSION_ID , 线上、测试环境默认值不同"
    print_sub_text "4. FEISHU_TOKEN , 线上、测试环境默认值不同"
    print_sub_text "5. SUCCESSFUL_REPORT_BEEN_SENT , 测试成功的报告是否发送飞书通知，默认 true"
    print_sub_text "6. MOCHAWESOME_REPORT_DIR , 报告目录，默认 ./mochawesome-report"
    print_sub_text "7. SCREENSHOTS_DIR , 截图目录，默认 ./cypress/screenshots"
    print_text "1. 获取登录授权码链接:"
    print_sub_text "bash $0 get_code"
    print_warning "测试环境访问如下函数需要先设置 export NODE_ENV=development"
    print_warning "线上环境则不用"
    print_text "2. 打开可视化界面:"
    print_sub_text "bash $0 cypress open"
    print_text "3. 命令行运行页面加载结果测试:"
    print_sub_text "bash $0 cypress run"
    print_text "4. 通过code登录:"
    print_sub_text "code=fCjg6qbcPVRNR0XUQVT1QQvw1187921 bash $0 login"
    print_text "5. 通过token登录，无法对W2授权续期:"
    print_sub_text "ACCESS_TOKEN=50000200c38rxiyuWOvDB6Gyhhyhyof7dgpdqzWDIkNm3hyXCn1cb87f18SrsJScv USER_NICK=杭州美登科技 bash $0 login_by_token"
    print_text "6. 执行全页面加载情况:"
    print_sub_text "bash $0 page"
    print_text "7. 执行报告推送到飞书:"
    print_sub_text "bash $0 report"
    print_text "8. 构建Docker镜像:"
    print_sub_text "bash $0 build"
    print_text "9. 执行促销等常规模块:"
    print_sub_text "bash $0 meizhe"
    print_text "10. 执行素材测试套件:"
    print_sub_text "bash $0 shuiyin"
    print_text "11. 执行互动测试套件:"
    print_sub_text "bash $0 kanjia"
}

function exec_get_code() {
    print_text "请在浏览器中打开以下链接，登录后复制地址栏中的 code 信息"
    print_success "${CODE_URL}"

    print_text "复制 code 后，执行如下命令"
    print_sub_text "code=xxx bash $0 login"
}

function exec_login() {
    schema="http"
    if [[ ${IS_PROD} == "true" ]]; then
        schema="https"
    fi

    print_success "执行登录操作"
    curl -H "Cookie: session=${SESSION_ID};super_id=${SESSION_ID}" "${schema}://meizhe.meideng.net/user/cb?fmt=json&redirect_uri=http%3A%2F%2Fmeizhe.meideng.net%2Fxxxxx%3Ffmt%3Djson&code=${code}"
    print_empty_line

    print_success "执行获取用户信息操作"
    curl -H "Cookie: session=${SESSION_ID};super_id=${SESSION_ID}" "${schema}://meizhe.meideng.net/user/basic-info?fmt=json" | jq
    print_empty_line
}

function exec_login_by_token() {
    if [ $# -gt 2 ]; then
        print_error "参数错误，请输入正确的参数"
        print_warning "bash $0 login_by_token <nick> <token>"
        exit 1
    fi
    print_success "解析用户信息"
    local nick="";
    if [ $# -gt 0 ]; then
        nick="$1"; shift
    fi
    local token="";
    if [ $# -gt 0 ]; then
        token="$1"; shift
    else
        case "${nick}" in
            taovip)
                token="6200614909dc07f84d17e9ZZ3481dba11b9eac57c0615082201258573803"
                ;;
            huangjiandong1101)
                token="62022167223fdbcc5266f0dcegd3b0c4455dde5fc4a60201131344432"
                ;;
            杭州美登科技)
                token="6200c1216ed73a01685ace58ef74a098683183b2d036bbd2829330402"
                ;;
            *)
                nick="寒茜璐"
                token="6200316560edccedf647f035ZZ81bc34d5ec97906c700ed670299621"
                ;;
        esac
    fi

    schema="http"
    if [[ ${IS_PROD} == "true" ]]; then
        schema="https"
    fi

    print_success "用户: ${nick}, Token: ${token}, 执行登录操作"
    curl -H "Cookie: session=${SESSION_ID};super_id=${SESSION_ID}" "${schema}://meizhe.meideng.net/user/cb?access_token=${token}&user_nick=${nick}&w2_expires_in=1800&form=a&fmt=json" | jq
    print_empty_line

    print_success "执行获取用户信息操作"
    curl -H "Cookie: session=${SESSION_ID};super_id=${SESSION_ID}" "${schema}://meizhe.meideng.net/user/basic-info?fmt=json" | jq
    print_empty_line
}

function cypress() {
    npx cypress $*
}

function join_by_comma() {
    local IFS=','  # 设置分隔符为逗号
    echo "$*"      # 拼接所有参数
}

function cypress_run_spec() {
    spec=$(join_by_comma $*)
    cypress run --browser chrome  --spec ${spec}
}

function exec_meizhe() {
    spec_files+=(
        cypress/e2e/1-myproject/meizhe2012/main-process-putongzhekou.cy.js
        cypress/e2e/1-myproject/meizhe2012/main-process-manjian.cy.js
    )
}

function exec_kanjia() {
    spec_files+=(
        cypress/e2e/5-hudong/gzyl/gzyl.cy.js
        cypress/e2e/5-hudong/xycj/xycj.cy.js
    )
}

function exec_shuiyin() {
    spec_files+=(
        cypress/e2e/4-act/act-suite.cy.js
    )
}

function exec_mshow() {
    spec_files+=(
    )
}

function exec_sms() {
    spec_files+=(
    )
}

function exec_page() {
    spec_files+=(
        cypress/e2e/ymjiazaijieguo.cy.js
    )
}

function exec_e2e() {
    if [[ ${#spec_files[@]} -eq 0 ]]; then
        return 0
    fi
    cypress_run_spec ${spec_files[@]}
}

function exec_report {
    node utils/generate-feishu-report.js
}


function exec_dbus {
    if [[ $(service dbus status | grep -c "failed") -eq 0 ]]; then
        print_warning "dbus 已启动，跳过执行。"
        return
    fi
    # 启动系统级 DBus 服务
    service dbus start
    sleep 1

    # 启动虚拟 X11 显示器(解决 X11 依赖问题)
    export DISPLAY=":99"
    Xvfb ${DISPLAY} -screen 0 1280x720x16 &
    sleep 1

    # DBus 会话启动
    DBUS_SOCKET=$(mktemp -u /tmp/dbus-XXXXXX)
    export DBUS_SESSION_BUS_ADDRESS=$(dbus-daemon --session --fork --address=unix:path=${DBUS_SOCKET} --print-address)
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
        get_code|dbus)
            exec_"${cmd}" "$@"
            ;;
        login|login_by_token)
            load_env
            exec_"${cmd}" "$@"
            ;;
        report|page|meizhe|mshow|sms|kanjia|shuiyin)
            load_env
            exec_"${cmd}" "$@"
            ;;
        build)
            BUILD_HOME=${BUILD_HOME} BUILD_IMAGE=${BUILD_IMAGE} BUILD_TAG=${BUILD_TAG} bash ./bin/build_image.sh
            ;;
        docker)
            remaining_args=("$@")
            load_env
            print_success "启动容器测试, 报告目录: ${MOCHAWESOME_REPORT_DIR}, 截图目录: ${SCREENSHOTS_DIR}"
            container_name="${BUILD_IMAGE}_docker_ci"
            docker stop ${container_name} || true
            docker rm ${container_name} || true
            docker run --name ${container_name} \
                -v ${MOCHAWESOME_REPORT_DIR}:/code/mochawesome-report \
                -v ${SCREENSHOTS_DIR}:/code/cypress/screenshots \
                -e NODE_ENV=${NODE_ENV} \
                -e TEST_HOST_PORT=${TEST_HOST_PORT} \
                -e SESSION_ID=${SESSION_ID} \
                -e FEISHU_TOKEN=${FEISHU_TOKEN} \
                -e SUCCESSFUL_REPORT_BEEN_SENT=${SUCCESSFUL_REPORT_BEEN_SENT} \
                -e JENKINS_REPORT_URL=${JENKINS_REPORT_URL} \
                -e SCREENSHOTS_NAME=${SCREENSHOTS_NAME} \
                -e ENABLE_SERVICES="${ENABLE_SERVICES}" \
                ${BUILD_IMAGE}:${BUILD_TAG} \
                bash -c "bash ./bin/run.sh ${remaining_args[*]}"
            ;;
        ci)
            load_env
            exec_login_by_token "$@"

            for i in "dbus" "page" "e2e" "report"; do
                exec_"${i}" || true
            done
            ;;
        batch)
            load_env
            for i in "$@"; do
                exec_"${i}" || true
            done
            ;;
        -h | --help)
            print_help
            ;;
        *) # 匹配都失败执行
            print_help
            ;;
    esac

    exit 0
}

main "$@"