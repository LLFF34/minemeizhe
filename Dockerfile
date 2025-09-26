# https://docs.cypress.io/app/get-started/install-cypress


ARG NODE_VERSION=22.20.0
ARG YARN_VERSION=1.22.22
ARG CHROME_VERSION=140.0.7339.127-1
ARG GECKODRIVER_VERSION=0.36.0
ARG RESTY_IMAGE_BASE=cypress/factory:6.1.1

FROM ${RESTY_IMAGE_BASE} AS runtime-stage
WORKDIR /code
ARG DEBIAN_MIRROR=https://mirrors.tuna.tsinghua.edu.cn

RUN set -xe \
    && sed -i "s#https\?://\(security\|deb\).debian.org#${DEBIAN_MIRROR}#g" /etc/apt/sources.list.d/debian.sources \
    && apt-get -qqy update && apt-get -qqy install -y curl jq fonts-wqy-zenhei dbus-x11 \
    && apt-get -qyy clean \
    && rm -rf /var/lib/apt/lists/* /var/cache/apt/* ~/.cache/* /tmp/* /var/tmp/*

COPY .yarnrc yarn.lock package.json ./
RUN yarn install --no-emoji --no-progress --non-interactive \
    && yarn cache clean --force \
    && yarn autoclean \
    && rm -rf ~/.cache/yarn ~/.cache/Cypress/13.17.0 \
    && rm -rf /opt/firefox && rm -rf /opt/microsoft

COPY . .

RUN mkdir -p mochawesome-report cypress/screenshots/
CMD ["bash", "./bin/run.sh", "ci"]
