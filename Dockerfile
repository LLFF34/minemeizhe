# https://docs.cypress.io/app/get-started/install-cypress

ARG RESTY_IMAGE_BASE=cypress/base:22.19.0

FROM ${RESTY_IMAGE_BASE} AS runtime-stage
WORKDIR /code
ARG DEBIAN_MIRROR=https://mirrors.tuna.tsinghua.edu.cn

RUN set -xe \
    && sed -i "s#https\?://\(security\|deb\).debian.org#${DEBIAN_MIRROR}#g" /etc/apt/sources.list.d/debian.sources \
    && apt-get -qqy update && apt-get -qqy install -y curl jq fonts-wqy-zenhei dbus-x11 \
    && rm -rf /var/lib/apt/lists/* /var/cache/apt/* ~/.cache/* \
    && apt-get -qyy clean

COPY .yarnrc yarn.lock package.json ./
RUN yarn install --no-emoji --no-progress --non-interactive \
    && yarn cache clean --force \
    && rm -rf ~/.cache/yarn ~/.cache/Cypress/13.17.0 \
    && yarn autoclean

COPY . .

RUN mkdir -p mochawesome-report cypress/screenshots/
CMD ["bash", "./bin/run.sh", "ci"]
