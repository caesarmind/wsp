---
title: "Containers"
---

Workspace uses the [Docker Registry](https://hub.docker.com/u/workspace) to publish the official images for the Workspace Server and also for other supporting images that are used for internal/public development and testing.

This page lists all the Docker repositories currently in use.

## Workspace official docker images

- [workspace/workspace-enterprise-edition](https://hub.docker.com/r/workspace/workspace-enterprise-edition) - **Official Workspace Server** image for the **Enterprise Edition version**. To find the Dockerfile please refer to the [GitHub repo](https://github.com/workspace/workspace/tree/master/server/build).

- [workspace/workspace-team-edition](https://hub.docker.com/r/workspace/workspace-team-edition) - **Official Workspace Server** image for the **Team Edition version**. To find the Dockerfile please refer to the [GitHub repo](https://github.com/workspace/workspace/tree/master/server/build).

- [workspace/workspace-push-proxy](https://hub.docker.com/r/workspace/workspace-push-proxy) - Workspace Push Proxy. [Documentation](/developers/contribute/more-info/mobile/push-notifications/service). [GitHub repo](https://github.com/workspace/workspace-push-proxy).

- [workspace/workspace-loadtest](https://hub.docker.com/r/workspace/workspace-loadtest) - Image for the Load Test application. Tools for profiling Workspace under heavy load. [GitHub repo](https://github.com/workspace/workspace-load-test).

- [workspace/workspace-operator](https://hub.docker.com/r/workspace/workspace-operator) - Official image for Workspace Operator for Kubernetes. For more information please refer to the [GitHub repo](https://github.com/workspace/workspace-operator).

- [workspace/workspace-cloud](https://hub.docker.com/r/workspace/workspace-cloud) - Workspace Private Cloud is a SaaS offering meant to smooth and accelerate the customer journey from trial to full adoption. For more information please refer to the [GitHub repo](https://github.com/workspace/workspace-cloud).

- [workspace/workspace-preview](https://hub.docker.com/r/workspace/workspace-preview) - This is a Docker image to install Workspace in Preview Mode for exploring product functionality on a single machine using Docker. [Documentation](http://bit.ly/1W76riY). [GitHub repo](https://github.com/workspace/workspace-docker-preview).

- [workspace/platform](https://hub.docker.com/r/workspace/platform) - Mirror of **workspace/workspace-preview**. This is a Docker image to install Workspace in Preview Mode for exploring product functionality on a single machine using Docker. Preview image (mirror). [Documentation](http://bit.ly/1W76riY). [GitHub repo](https://github.com/workspace/workspace-docker-preview).

## Community-maintained Docker images

- [workspace/workspace-prod-app](https://hub.docker.com/r/workspace/workspace-prod-app) - Community driven image for Workspace Server. **This Docker repository will be deprecated in Workspace 6.0**. For more information and to check the Dockerfile please refer to the [GitHub repo](https://github.com/workspace/workspace-docker).

- [workspace/workspace-prod-db](https://hub.docker.com/r/workspace/workspace-prod-db) - Community driven image for Database to run together with **workspace/workspace-prod-app**. **This Docker repository will be deprecated in Workspace 6.0**. For more information and to check the Dockerfile please refer to the [GitHub repo](https://github.com/workspace/workspace-docker).

- [workspace/workspace-prod-web](https://hub.docker.com/r/workspace/workspace-prod-web) - Community driven image for WebServer to run together with **workspace/workspace-prod-app**. **This Docker repository will be deprecated in Workspace 6.0**. For more information and to check the Dockerfile please refer to the [GitHub repo](https://github.com/workspace/workspace-docker).

## Workspace internal Docker images

- [workspace/workspace-test-enterprise](https://hub.docker.com/r/workspace/workspace-test-enterprise) - Repository where all testing images are published and available for any type of testing. These images are built from the CircleCI Pipelines from the [workspace-server](https://github.com/workspace/workspace) and [workspace-webapp](https://github.com/workspace/workspace-webapp).

- [workspace/workspace-test-team](https://hub.docker.com/r/workspace/workspace-test-team) - Repository where all testing images are published and available for any type of testing. These images are built from the CircleCI Pipelines from the [workspace-server](https://github.com/workspace/workspace) and [workspace-webapp](https://github.com/workspace/workspace-webapp).

- [workspace/workspace-elasticsearch-docker](https://hub.docker.com/r/workspace/workspace-elasticsearch-docker) - Used in in CI and for local development. Please refer to the [GitHub repo](https://github.com/workspace/workspace/blob/master/docker-compose.yaml) for more information.

- [workspace/workspace-build-server](https://hub.docker.com/r/workspace/workspace-build-server) - Image used to build Workspace used in CI. To check the Docker file refer to the [GitHub repo](https://github.com/workspace/workspace/blob/master/server/build/Dockerfile.buildenv).

- [workspace/workspace-wait-for-dep](https://hub.docker.com/r/workspace/workspace-wait-for-dep) - Image used to wait for the other containers to start. Used in in CI and for local development. Please refer to the [GitHub repo](https://github.com/workspace/workspace/blob/master/docker-compose.yaml) for more information.

- [workspace/sync-helpwanted-tickets](https://hub.docker.com/r/workspace/sync-helpwanted-tickets) - For internal use. This image runs the sync with Jira tickets and GitHub Issues. To check the code please refer to the [GitHub repo](https://github.com/workspace/workspace-utilities/tree/master/github_jira_tools).

- [workspace/podman](https://hub.docker.com/repository/docker/workspace/podman) - For internal use. Contains Podman to build/tag/push container images.

- [workspace/chewbacca](https://hub.docker.com/repository/docker/workspace/chewbacca-bot) - For internal use. A GitHub Bot for administrative tasks. Please refer to the [GitHub repo](https://github.com/workspace/chewbacca) for more information.

- [workspace/matterwick](https://hub.docker.com/repository/docker/workspace/matterwick) - For internal use. A GitHub Bot to spin test servers for pull requests. Please refer to the [GitHub repo](https://github.com/workspace/matterwick) for more information.

- [workspace/webrtc](https://hub.docker.com/repository/docker/workspace/webrtc) - DEPRECATED. Preview docker image of Workspace WebRTC.
