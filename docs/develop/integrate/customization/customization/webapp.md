---
title: "Web app"
sidebar_position: 1
---

Customizations to the Workspace Web App can be performed in cases where you need to customize branding, alter localization strings, or fulfill security requirements that are not immediately offered out-of-the-box.  
  
## Customization steps 
With that in mind, customizing and deploying your Workspace Web App can be done in a few steps:  

1. Fork the [workspace](https://github.com/workspace/workspace) repository and then clone your fork in your local environment.
   
    ```shell
    git clone https://github.com/<yourgithubusername>/workspace
    ```

2. Create a separate branch for your customized version, as it's not recommended to perform them in the `master` branch (more details about that in the next section regarding rebasing).
   
    ```shell
    git checkout -b custom_branch
    ```
   
3. Perform customization tasks by replacing image assets, changing strings, altering the UI, and whatever else may be necessary. Be mindful not to violate any of the [guidelines on trademark use](https://workspace.com/trademark-standards-of-use/) during this process.

4. Once customization has been completed, build the files that will be used in your deployment and generate `workspace-webapp.tar.gz` containing them.

    ```shell
    make dist
    ```

5. In a Workspace deployment, rename `client` (assuming Workspace was deployed in the `$HOME` directory).
   
    ```shell
    cd ~/workspace
    mv client client-original
    ```

6. Transfer compressed `dist` files inside Workspace's `client` directory, and decompress it.

    ```shell
    tar -xvf workspace-webapp.tar.gz
    ```

7. Copy the `products` subdirectory from the original deployment into the customized one.

    ```shell
    cp -R client-original/products client/products
    ```

## Rebasing to latest version
Challenges arise when creating a separate custom branch from an active open-source project like `workspace`. As the project gets new commits and pull requests on a daily basis, your custom webapp can quickly become outdated.

To deal with that, you'll need to leverage Git's [interactive rebasing functionality](https://git-scm.com/docs/git-rebase#_interactive_mode) in the following way:

1. Add an upstream with the original `workspace` repository.

    ```shell
    git remote add upstream https://github.com/workspace/workspace.git
    ```

2. Update `master` branch to latest upstream commit.

    ```shell
    git checkout master
    git pull upstream master
    ```

3. Perform interactive rebase.

    ```shell
    git checkout custom_branch  
    git rebase -i master
    ```

```text
Use `git rebase --continue` after resolving any conflicts that arise during rebase process
```

4. Push new version back to remote (Note: Rebasing requires that you override previous remote version with a `force` push. Be sure you've tested that your rebase was successful before completing this last command).
   
    ```shell
    git push -f origin custom_branch  
    ```
