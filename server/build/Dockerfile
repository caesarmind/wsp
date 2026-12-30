# Releases use the Chainguard org images. Without org access, override with the public images (best-effort, unpinned):
#   --build-arg BASE_IMAGE=cgr.dev/chainguard/static:latest-glibc --build-arg BUILDER_IMAGE=cgr.dev/chainguard/go:latest-dev
ARG BASE_IMAGE=cgr.dev/workspace.com/static:latest-glibc-tzdata@sha256:53586100cc122ca2f2c631c7e946378376bf4de72c1096679f7436033c157441
ARG BUILDER_IMAGE=cgr.dev/workspace.com/go:v1.27.4-dev@sha256:beb16d11281c4a429dfd38c4c1159ac620a19beb2f1d143e5e43ac59649d4875

FROM ${BASE_IMAGE} AS base

FROM ${BUILDER_IMAGE} AS builder
SHELL ["/bin/sh", "-o", "pipefail", "-c"]

# WS_PACKAGE build arguments controls which version of workspace to install, defaults to latest stable enterprise
# e.g. https://releases.workspace.com/9.7.1/workspace-9.7.1-linux-amd64.tar.gz
ARG WS_PACKAGE="https://latest.workspace.com/workspace-enterprise-linux"

RUN apk add --no-cache curl

# static has no glibc, so it is installed here.
# Document extraction for file search:
#   poppler-utils: pdfinfo + pdftotext (docconv needs both)
#   unrtf + glibc-iconv: RTF
#   tidy-html5: HTML
#   wv: kept for parity; .doc does not work because wvText is a /bin/sh script
# Packages are installed into a chroot copy of the base, so the apk database (and scanners/SBOMs) track them:
# https://www.chainguard.dev/docs/chainguard/containers/building-and-modifying/install-apks-in-distroless-variants
COPY --from=base / /base-chroot
RUN apk add --no-cache --no-scripts --root /base-chroot \
    glibc \
    ld-linux \
    glibc-iconv \
    mailcap \
    poppler-utils \
    tidy-html5 \
    tzdata \
    unrtf \
    wv \
  && ldconfig -r /base-chroot

# CJK PDFs: Wolfi has no poppler-data package. Pinned and checksummed until it ships one.
ARG POPPLER_DATA_VERSION=0.4.12
ARG POPPLER_DATA_SHA256=c835b640a40ce357e1b83666aabd95edffa24ddddd49b8daff63adb851cdab74
RUN curl -fsSL --retry 3 --connect-timeout 30 --max-time 120 \
      "https://poppler.freedesktop.org/poppler-data-${POPPLER_DATA_VERSION}.tar.gz" \
      -o /tmp/poppler-data.tar.gz \
  && echo "${POPPLER_DATA_SHA256}  /tmp/poppler-data.tar.gz" | sha256sum -c - \
  && tar -xzf /tmp/poppler-data.tar.gz -C /tmp --no-same-owner \
  && mkdir -p /base-chroot/usr/share/poppler /base-chroot/usr/share/licenses/poppler-data \
  && cp -a "/tmp/poppler-data-${POPPLER_DATA_VERSION}/cMap" \
           "/tmp/poppler-data-${POPPLER_DATA_VERSION}/cidToUnicode" /base-chroot/usr/share/poppler/ \
  && cp "/tmp/poppler-data-${POPPLER_DATA_VERSION}/COPYING" \
        "/tmp/poppler-data-${POPPLER_DATA_VERSION}/COPYING.adobe" \
        "/tmp/poppler-data-${POPPLER_DATA_VERSION}/COPYING.gpl2" /base-chroot/usr/share/licenses/poppler-data/ \
  && rm -rf /tmp/poppler-data.tar.gz "/tmp/poppler-data-${POPPLER_DATA_VERSION}"

RUN chown -R 2000:2000 /base-chroot/etc/ssl/certs \
  && chmod 1777 /base-chroot/var/tmp

# Download Workspace
RUN mkdir -p /workspace/data /workspace/plugins /workspace/client/plugins \
  && curl -L $WS_PACKAGE | tar -xvz \
  && chown -R 2000:2000 /workspace /workspace/data /workspace/plugins /workspace/client/plugins

# Create PostgreSQL client SSL directory structure for ssl_mode=require
RUN mkdir -p /workspace/.postgresql \
  && chmod 700 /workspace/.postgresql

# Final stage using distroless for minimal attack surface
FROM scratch

# Some ENV variables
ENV PATH="/workspace/bin:/usr/sbin:/usr/bin:/sbin:/bin"
ENV WS_SERVICESETTINGS_ENABLELOCALMODE="true"
ENV WS_INSTALL_TYPE="docker"

COPY --from=builder /base-chroot /
COPY --from=builder --chown=2000:2000 /workspace /workspace

# Copy passwd including workspace user
COPY  passwd /etc/passwd

# We should refrain from running as privileged user
USER workspace

# Healthcheck to make sure container is ready - using wsctl instead of curl for distroless compatibility
HEALTHCHECK --interval=30s --timeout=10s \
  CMD ["/workspace/bin/wsctl", "system", "status", "--local"]

# Configure entrypoint and command with proper permissions
WORKDIR /workspace
CMD ["/workspace/bin/workspace"]

EXPOSE 8065 8067 8074

# Declare volumes for mount point directories
VOLUME ["/workspace/data", "/workspace/logs", "/workspace/config", "/workspace/plugins", "/workspace/client/plugins"]
