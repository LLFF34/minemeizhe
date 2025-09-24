# https://docs.cypress.io/app/get-started/install-cypress

ARG RESTY_IMAGE_BASE=cypress/base:22.19.0

FROM ${RESTY_IMAGE_BASE} AS compile-stage
WORKDIR /code
ARG DEBIAN_MIRROR=https://mirrors.tuna.tsinghua.edu.cn

RUN set -xe \
    && sed -i "s#https\?://\(security\|deb\).debian.org#${DEBIAN_MIRROR}#g" /etc/apt/sources.list.d/debian.sources \
    && apt-get update && apt-get install -y curl jq \
    && rm -rf /var/lib/apt/lists/* /var/cache/apt/*

COPY .yarnrc yarn.lock package.json ./
RUN yarn install --no-emoji --no-progress --non-interactive && yarn cache clean --force && rm -rf ~/.cache/yarn && yarn autoclean


FROM ${RESTY_IMAGE_BASE} AS runtime-stage
WORKDIR /code

COPY --from=compile-stage /usr/lib/x86_64-linux-gnu/libcurl.so.4 /usr/lib/x86_64-linux-gnu/libcurl.so.4
COPY --from=compile-stage /usr/bin/curl /usr/bin/curl

COPY --from=compile-stage /usr/lib/x86_64-linux-gnu/libjq.so.1 /usr/lib/x86_64-linux-gnu/libjq.so.1
COPY --from=compile-stage /usr/lib/x86_64-linux-gnu/libonig.so.5 /usr/lib/x86_64-linux-gnu/libonig.so.5
COPY --from=compile-stage /usr/bin/jq /usr/bin/jq

COPY --from=compile-stage /code/node_modules /code/node_modules

COPY --from=compile-stage /root/.cache/Cypress/14.5.4 /root/.cache/Cypress/14.5.4

COPY . .

RUN mkdir -p mochawesome-report cypress/screenshots/
CMD ["bash", "./bin/run.sh", "ci"]
