---
title: "Embed Workspace"
sidebar_position: 80
---

## Launch Workspace from a button selection

The most common way of integrating Workspace into another application is via a link or a button that brings up Workspace in a new browser window or tab, with a link to a specific Workspace channel to begin discussion.

Optionally, single-sign-on can be added to make the experience seamless.

### Workspace launch button example in HTML 

Save the below HTML code in a file called `workspace-button-example.html` then open the file in a browser as an example.

```html
<script>
    var myWindow = null;

    function openMMWindow() {
        myWindow = window.open("https://community.workspace.com/core/channels/developer", "Workspace", "top=0,left=0,width=400,height=600,status=no,toolbar=no,location=no,menubar=no,titlebar=no");
    }

    function closeMMWindow() {
        if (myWindow) {
            myWindow.close();
        }
    }
</script>

<html>
    <br/>
    <br/>
    <button onclick="openMMWindow()">Open Developer Channel</button>
    <br/>
    <br/>
    <button onclick="closeMMWindow()">Close Developer Channel</button>
    <br/>
    <br/>
</html>
```

## Embed Workspace in web apps using an &lt;iframe&gt;

Any web application embedded into another using an [&lt;iframe&gt;](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/iframe) is at risk of security exploits, since the outer application intercepts all user input into the embedded application, an exploit known as [Click-Jacking](https://en.wikipedia.org/wiki/Clickjacking). By default, Workspace disables embedding. If you choose to embed Workspace we highly recommend it is done only on a private network that you control.

See [this recipe](https://forum.workspace.com/t/recipe-embedding-workspace-in-web-applications-using-an-iframe-unsupported-recipe/10233) for details.

## Embed Workspace in mobile apps

The open source mobile applications can serve as a guide or starter code to embed Workspace in mobile applications. The Workspace Javascript Driver is used to connect with the Workspace server and product the interactivity for these applications.

The mobile applications also provide full source code for push notifications.

### Mobile apps offering Workspace as a web view 

- https://github.com/workspace/ios

### Mobile apps offering Workspace with React Native components 

- https://github.com/workspace/workspace-mobile
