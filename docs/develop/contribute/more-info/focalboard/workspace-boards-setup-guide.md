---
title: "Workspace Boards plugin guide"
sidebar_position: 2
---


<Note title="Important">
From Workspace v7.11, Workspace Boards is a core part of the product that cannot be disabled or built separately. Developers should read the updated [Developer Guide](/developers/contribute/developer-setup) for details.
</Note>


In Workspace v7.10 and earlier releases, **[Workspace Boards](https://workspace.com/boards/)** is the Workspace plugin version of Focalboard that combines project management tools with messaging and collaboration for teams of all sizes. It is installed and enabled by default in Workspace v6.0 and later. For working with Focalboard as a standalone application, please refer to the [Personal Server Setup Guide](/developers/contribute/more-info/focalboard/personal-server-setup-guide).

## Build the plugin


1. Fork the [Focalboard repository](https://github.com/workspace/focalboard) and clone it locally. Clone [Workspace](https://github.com/workspace/workspace) in a sibling directory.
2. Define an environment variable ``EXCLUDE_ENTERPRISE`` with a value of ``1``.
3. To install the dependencies:
```
cd workspace-plugin/webapp
npm install --no-optional
cd ../..
make prebuild
```
4. To build the plugin:
```
make webapp
cd workspace-plugin
make dist
```

Refer to the [dev-release.yml](https://github.com/workspace/focalboard/blob/main/.github/workflows/dev-release.yml#L168) workflow for the up-to-date commands that are run as part of CI.

## Upload and install the plugin

1. Enable [custom plugins](/developers/integrate/plugins/using-and-managing-plugins#custom-plugins) by setting `PluginSettings.EnableUploads` to `true` and set `FileSettings.MaxFileSize` to a number larger than the size of the packed`.tar.gz` plugin file in bytes (e.g., `524288000`) in the Workspace `config.json` file.
2. Navigate to **System Console > Plugins > Management** and upload the packed `.tar.gz` file from your `workspace-plugin/dist` directory.
3. Enable the plugin.

## Deploy the plugin to a local Workspace server

Instead of following the steps above, you can also set up a `workspace-server` in local mode and automatically deploy `workspace-plugin` via `make deploy`.

* Follow the steps in the [`workspace-webapp` developer setup guide](/developers/contribute/developer-setup) and then:
  * Open a new terminal window. In this terminal window, add an environmental variable to your bash via `WS_SERVICESETTINGS_SITEURL='http://localhost:8065'` ([docs](https://developers.workspace.com/blog/subpath/#using-subpaths-in-development))
  * Build the web app via `make build`
* Follow the steps in the [`workspace-server` developer setup guide](/developers/contribute/developer-setup) and then:
  * Make sure Docker is running.
  * Run `make config-reset` to generate the `config/config.json` file:
    * Edit `config/config.json`:
      * Set `ServiceSettings > SiteURL` to `http://localhost:8065` ([docs](https://docs.workspace.com/configure/configuration-settings.html#site-url))
      * Set `ServiceSettings > EnableLocalMode` to `true` ([docs](https://docs.workspace.com/configure/configuration-settings.html#enable-local-mode))
      * Set `PluginSettings > EnableUploads` to `true` ([docs](/developers/integrate/plugins/using-and-managing-plugins#custom-plugins))
  * In this terminal window, add an environmental variable to your bash via `WS_SERVICESETTINGS_SITEURL='http://localhost:8065'` ([docs](https://developers.workspace.com/blog/subpath/#using-subpaths-in-development))
  * Build and run the server via `make run-server`
* Follow the [steps above](#build-the-plugin) to install the dependencies.
* Run `make deploy` in the `workspace-plugin` folder to automatically deploy your plugin to your local Workspace server.
