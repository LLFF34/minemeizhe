export NODE_ENV=development
export TEST_HOST_PORT=${TEST_HOST_PORT:-"10.23.0.7:8843"} # 默认test4:8730 内网
export HTTP_PROXY="http://mztest:mzceshi@${TEST_HOST_PORT}"
export HTTPS_PROXY=${HTTP_PROXY}
export http_proxy=${HTTP_PROXY}
export https_proxy=${HTTP_PROXY}
export SESSION_ID=${SESSION_ID:-"d63264bd-7194-4bbd-84e1-000123456789"}
export FEISHU_TOKEN=${FEISHU_TOKEN:-"03ac6713-2593-4ed9-ae6d-9f5059b606a2"}
export MOCHAWESOME_REPORT_DIR=${MOCHAWESOME_REPORT_DIR:-"./mochawesome-report"}
export SCREENSHOTS_DIR=${SCREENSHOTS_DIR:-"./mochawesome-report"}
export SUCCESSFUL_REPORT_BEEN_SENT=${SUCCESSFUL_REPORT_BEEN_SENT:-"true"}
export ENABLE_SERVICES=${ENABLE_SERVICES:-"meizhe"}
if [[ "${TEST_HOST_PORT}" =~ ^test[0-9]\.goodtp\.com:87[0-9]0$ ]]; then
    # 格式: test[x].goodtp.com:87[y]0
    machine_num="${TEST_HOST_PORT:(4):1}"
    env_num="${TEST_HOST_PORT:(-2):1}"
    export TEST_ENV_ADDR="test${machine_num}:87${env_num}0"
else
    # 格式: 10.23.0.7:88[x][y]
    machine_num="${TEST_HOST_PORT:(-1)}"
    env_num="${TEST_HOST_PORT:(-2):1}"
    export TEST_ENV_ADDR="test${machine_num}:87${env_num}0"
fi
