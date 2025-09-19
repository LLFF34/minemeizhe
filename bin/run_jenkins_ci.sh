#!/bin/bash

set -e

ROOT_DIR="$(cd "$(dirname "$(dirname "$BASH_SOURCE[0]")")" && pwd)"

if [[ -z "${BUILD_ID}" ]]; then
    echo -e "\033[31mBUILD_ID 不能为空\033[0m"
    exit 1
fi

RESULTS_ROOT=${RESULTS_ROOT:-"${ROOT_DIR}/jenkins_results"}

function main() {
    mkdir -p "${RESULTS_ROOT}"

    export TEST_HOST_PORT=${TEST_HOST_PORT}
    export MOCHAWESOME_REPORT_DIR="${RESULTS_ROOT}/mochawesome-report"
    export SCREENSHOTS_DIR="${RESULTS_ROOT}/mochawesome-report"
    export SCREENSHOTS_NAME="/job/测试环境自动化测试/${BUILD_ID}/MochawesomeReport"
    export SUCCESSFUL_REPORT_BEEN_SENT="false"
    export JENKINS_REPORT_URL="https://jenkins.i.meideng.net${SCREENSHOTS_NAME}/mochawesome.html"
    # python -m http.server 8856 -d ${RESULTS_ROOT}
    bash -x ./bin/run.sh build
    bash -x ./bin/run.sh docker ci
}

main "$@"