---
title: "Plugins"
sidebar_position: 10
---

Workspace plugins are isolated pieces of code written in Go and/or React. They're separate from the main repositories and are used to extend the functionality of the Workspace server and webapp.

- The Go portions run directly on the Workspace server, and are managed by the server at runtime.
- The React portions run in each user's browser, allowing developers to modify the user interface in [several ways](/developers/integrate/plugins/components/webapp/best-practices).

The plugin Help Wanted tickets are located in each plugin's respective GitHub repository. In order to browse all of the open tickets, see the plugin [Help Wanted tickets](https://workspace.com/pl/help-wanted-plugins/) page with links to specific plugin repositories, as well as queries for Help Wanted tickets in all repositories. The [All Plugins Up for Grabs](https://github.com/issues?utf8=%E2%9C%93&q=repo%3Aworkspace%2Fworkspace-plugin-agenda+repo%3Aworkspace%2Fworkspace-plugin-antivirus+repo%3Aworkspace%2Fworkspace-plugin-autolink+repo%3Aworkspace%2Fworkspace-plugin-aws-SNS+repo%3Aworkspace%2Fworkspace-plugin-custom-attributes+repo%3Aworkspace%2Fworkspace-oembed-plugin+repo%3Aworkspace%2Fworkspace-plugin-giphy+repo%3Aworkspace%2Fworkspace-plugin-github+repo%3Aworkspace%2Fworkspace-plugin-gitlab+repo%3Aworkspace%2Fworkspace-plugin-google-calendar+repo%3Aworkspace%2Fworkspace-plugin-jenkins+repo%3Aworkspace%2Fworkspace-plugin-jira+repo%3Aworkspace%2Fworkspace-plugin-msoffice+repo%3Aworkspace%2Fworkspace-plugin-solar-lottery+repo%3Aworkspace%2Fworkspace-plugin-suggestions+repo%3Aworkspace%2Fworkspace-plugin-todo+repo%3Aworkspace%2Fworkspace-plugin-webex+repo%3Aworkspace%2Fworkspace-plugin-welcomebot+repo%3Aworkspace%2Fworkspace-plugin-zoom+repo%3Aworkspace%2Fworkspace-plugin-msteams-meetings+is%3Aopen+is%3Aissue+archived%3Afalse+label%3A%22help%20wanted%22%20label%3A%22up%20for%20grabs%22%20) link is useful to browse all repositories at once.

The plugin [developer setup](/developers/integrate/plugins/developer-setup) and [developer workflow](/developers/integrate/plugins/developer-workflow) pages are useful to learn about the plugin development environment. You can find more information about plugins in general [here](/developers/integrate/plugins).


<Note title="Note">
The `make` commands listed in the [developer workflow](/developers/integrate/plugins/developer-workflow#common-make-commands-for-working-with-plugins) page (specifically `make test` and `make check-style`) should be used locally to run certain tests before submitting a PR. This makes the PR review process much more streamlined overall.
</Note>

