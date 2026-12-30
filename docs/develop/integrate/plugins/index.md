---
title: "Plugins"
sidebar_position: 40
---

Workspace supports plugins that offer powerful features for extending and deeply integrating with both the Server and Web/Desktop Apps.

Share constructive feedback [on our forum post](https://forum.workspace.com/t/plugin-system-upgrade-in-workspace-5-2/5498) or join the [Toolkit channel](https://community.workspace.com/core/channels/developer-toolkit) on our Workspace community server.

## Features

### Customize user interfaces

Write a Web App plugin to add to the channel header, sidebars, main menu, and more. Register your plugin against a post type to render custom posts or wire up a root component to build an entirely new experience. All this is possible without having to fork the source code and rebase on every Workspace release.

### Launch tightly-integrated services

Launch and manage Server plugins as services from your Workspace server over RPC. Handle events via real-time hooks and invoke Workspace server methods directly using a dedicated plugin API.

### Extend the Workspace REST API

Extend the Workspace REST API with custom endpoints for use by Web App plugins or third-party services. Custom endpoints have access to all the features of the standard Workspace REST API, including personal access tokens and OAuth 2.0.


<Note title="Tip">
See the [Workspace Server SDK Reference](/developers/integrate/reference/server) and [Workspace Client UI SDK Reference](/developers/integrate/reference/webapp) documentation for details on available server API endpoints and client methods.
</Note>


### Simple development and installation

It's simple to set up a plugin development environment with the [workspace-plugin-starter-template](https://github.com/workspace/workspace-plugin-starter-template). Just select "Use this template" when cloning the repository. Please see the [developer setup](https://developers.workspace.com/integrate/plugins/developer-setup) and [developer workflow](https://developers.workspace.com/integrate/plugins/developer-workflow) pages for more information.

Read the plugins [overview](/developers/integrate/plugins/overview) to learn more.
