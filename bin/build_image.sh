#!/usr/bin/env bash

set -xe

[[ -n "$BUILD_HOME" && -n "$BUILD_IMAGE" && -n "$BUILD_TAG" ]] || exit 1

cd "$BUILD_HOME"

# 启用 BuildKit, 支持每个 dockerfile 配备相应的 dockerignore
export DOCKER_BUILDKIT=1

docker build --target runtime-stage \
	--cache-from="$BUILD_IMAGE:$BUILD_TAG" \
	--tag "$BUILD_IMAGE:$BUILD_TAG" \
	-f ./Dockerfile . 1> >(cat) 2>&1
