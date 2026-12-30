---
title: "Server files"
sidebar_position: 1
---

In both Workspace Team and Enterprise editions, you have the freedom to alter how content is displayed by being able to change the contents of localized files and email templates.

Before proceeding with the steps below, make sure you have completed the [workspace-server](/developers/contribute/developer-setup) and [workspace-webapp](/developers/contribute/developer-setup) setup process.

## i18n files
The `i18n` files define many of the contents seen in email notifications and responses from the server.

1. Edit contents of files in the `workspace/server/i18n` directory according to your requirements.

2. Once you're ready, create a tarball or zip the files __within__ the `i18n` directory.

    ```shell
    cd i18n
    tar -cvf i18n.tar *
    ```

3. Before replacing the files, stop your Workspace instance if it's currently running.

    ```shell
    sudo service workspace stop
    ```

4. In your Workspace deployment, back up and remove the files inside `i18n` that will no longer be in use.

    ```shell
    cd ~/workspace/i18n
    tar -cvf i18n-yyyy-MM-dd.tar *
    rm -f *.json
    ```

5. Transfer your custom `i18n.tar` file to the deployment server and extract it in the `i18n` directory.

    ```shell
    mv i18n.tar workspace/i18n
    cd ~/workspace/i18n
    tar -xvf i18n.tar
    ```

6. Restart your Workspace instance.

    ```shell
    sudo service workspace start
    ```

## Email templates
Similarly to the i18n files, email templates can be edited and applied onto a running Workspace instance in the following manner:

1. Edit the `html` files inside of the `templates` directory. In this example we'll assume the `post_body_full.html` file has been customized.

2. Stop your Workspace instance if it's currently running.

    ```shell
    sudo service workspace stop
    ```

3. (optional) Rename the template file to be replaced to keep it as a backup.

    ```shell
    cd ~/workspace/templates
    mv post_body_full.html post_body_full_yyyy_MM_dd.html
    ```

4. Transfer your custom `post_body_full.html` file to the deployment server and place it inside `templates`.
   
    ```shell
    mv ./post_body_full.html ~/workspace/templates/
    ```

5. Restart your Workspace instance.
   
    ```shell
    sudo service workspace start
    ```
