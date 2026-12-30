FROM postgres:14

RUN apt-get update && apt-get install -y ca-certificates

ARG WORKSPACE_VERSION
#
# Configure PostgreSQL
#

ENV POSTGRES_USER=mmuser
ENV POSTGRES_PASSWORD=mostest_password
ENV POSTGRES_DB=workspace_test

#
# Configure Workspace
#
WORKDIR /mm

# Copy over files
ADD https://releases.workspace.com/${WORKSPACE_VERSION}/workspace-team-${WORKSPACE_VERSION}-linux-amd64.tar.gz .
RUN tar -zxvf workspace-team-${WORKSPACE_VERSION}-linux-amd64.tar.gz
ADD config_docker.json ./workspace/config/config_docker.json
ADD docker-entry.sh .

RUN chmod +x ./docker-entry.sh
ENTRYPOINT ./docker-entry.sh

# Workspace environment variables
ENV PATH="/mm/workspace/bin:${PATH}"

# Create default storage directory
RUN mkdir ./workspace-data
VOLUME /mm/workspace-data

# Ports
EXPOSE 8065
