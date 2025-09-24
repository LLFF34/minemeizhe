#!/bin/bash

set -e

ROOT_DIR="$(cd "$(dirname "$(dirname "$BASH_SOURCE[0]")")" && pwd)"

if [[ -z "${BUILD_ID}" || -z "${TEST_HOST_PORT}" ]]; then
    echo -e "\033[31mBUILD_ID、TEST_HOST_PORT 不能为空\033[0m"
    exit 1
fi

RESULTS_ROOT=${RESULTS_ROOT:-"${ROOT_DIR}/jenkins_results"}
RESULTS_DIR="${RESULTS_ROOT}/${BUILD_ID}"

function main() {
    mkdir -p "${RESULTS_DIR}"
    export NODE_ENV=development
    export TEST_HOST_PORT=${TEST_HOST_PORT}
    export MOCHAWESOME_REPORT_DIR="${RESULTS_DIR}/mochawesome-report"
    export SCREENSHOTS_DIR="${RESULTS_DIR}/screenshots"
    export SUCCESSFUL_REPORT_BEEN_SENT="false"
    # python -m http.server 8856 -d ${RESULTS_ROOT}
    bash -x ./bin/run.sh build
    bash -x ./bin/run.sh docker_ci
}

main "$@"