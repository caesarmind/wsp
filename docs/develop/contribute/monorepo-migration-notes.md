---
title: "Monorepo migration notes"
sidebar_position: 2
---

If you are transitioning from the non-monorepo ``workspace-server`` to the monorepo, the easiest way to do so is to move the old workspace server folder to something like ``workspace-server-old`` then re-clone workspace-server.
Then:

1. Copy over your old config

    ```sh
    cd server
    cp ../../workspace-server-old/config/config.json ./config/
    ```

1. Copy over your developer config override

    ```sh
    cd server
    cp ../../workspace-server-old/config.override.mk ./
    ```

1. Update your development Docker containers for the new location of the server folder:

    ```sh
    cd server
    make update-docker
    ```
