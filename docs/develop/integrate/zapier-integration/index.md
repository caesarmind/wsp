---
title: "Integrate with Zapier"
sidebar_position: 100
---

You can create "zaps" that contain a trigger and an action for a task that you want to perform repeatedly. Zapier regularly checks your trigger for new data and automatically performs the action for you.

Using Zapier you can integrate over 700 apps into Workspace, including [Email](https://zapier.com/apps/email-parser/integrations), [GitHub](https://zapier.com/apps/github/integrations), [Jira](https://zapier.com/apps/jira/integrations), [Wufoo](https://zapier.com/apps/wufoo/integrations), [Salesforce](https://zapier.com/apps/salesforce/integrations), [Gmail](https://zapier.com/apps/gmail/integrations), and [many more](https://zapier.com/apps).

## Zapier setup guide

Zapier is authorized using OAuth2.0. The setup guide requires that a System Admin register the Zapier app on their Workspace server and can then optionally allow any users with a Zapier account to create integrations.

### Enable Zapier

The first time you set up Zapier on your Workspace instance you'll be required to enable an OAuth 2.0 application which can be used by everyone on your server. Your System Admin must execute these steps.

To learn more about OAuth 2.0 applications, including what permissions they have access to, see the [OAuth 2.0 documentation](/developers/integrate/apps/authentication/oauth2).

#### Enable OAuth 2.0

1. Open **Product menu > System Console**.
2. Under **Integrations > Integration Management**:
    - Set [Enable OAuth 2.0 Service Provider](https://docs.workspace.com/configure/configuration-settings.html#enable-oauth-2-0-service-provider) to **True**.
    - If you’d like to allow Zapier integrations to post with customizable usernames and profile pictures, then set [Enable integrations to override usernames](https://docs.workspace.com/configure/configuration-settings.html#enable-integrations-to-override-usernames) and [Enable integrations to override profile picture icons](https://docs.workspace.com/configure/configuration-settings.html#enable-integrations-to-override-profile-picture-icons) to **True**.

#### Register Zapier as an OAuth 2.0 application

1. Go to **Product menu > Integrations**.
2. Select **OAuth 2.0 Applications > Add OAuth 2.0 Application** and enter the following fields:
   - **Is Trusted:** No
   - **Display Name:** `Zapier`
   - **Description:** `Application for Zapier integrations`
   - **Homepage:** `https://zapier.com/`
   - **Icon URL:** `https://cdn.zapier.com/zapier/images/logos/zapier-logomark.png`
   - **Callback URLs:** `https://zapier.com/dashboard/auth/oauth/return/WorkspaceDevAPI/`
3. Select **Save** to create the application.

You'll be provided with a **Client ID** and **Client Secret**. Save these values, or share them with your team to connect Zapier in the steps below.

![image](zapier-oauth.png)

### Create a Zap

1. [Sign up](https://zapier.com/sign-up) for a free Zapier account or [log in](https://zapier.com/app/login) if you already have one.
2. On your [Zapier dashboard](https://zapier.com/app/dashboard) select **Make a Zap!**.
3. **Trigger App**: Events in this app will trigger new messages in Workspace.
   - **Select a Trigger App:** This will trigger new messages in Workspace. If the app you’re looking to connect isn’t supported on Zapier, consider firing in-app events to a Gmail account and then connecting Gmail to Workspace using Zapier.
   - **Select the Trigger Event:** New messages in Workspace will fire depending on these selected events in conjunction with any filters you apply.
   - **Connect the Trigger Account:** Connect the account from which you’d like to trigger events and **Test** it to ensure Zapier can connect successfully.
4. **Filtering:** (Optional) Exclude certain events from triggering new messages. Learn more about using [Zapier custom filtering](https://help.zapier.com/hc/en-us/articles/8496276332557).
   - Add a filter by selecting the small **+** icon before the **Action** step.
   - Zapier supports **AND** and **OR** filters. Use the dropdown selectors to choose what events will allow the trigger to send a Workspace message.
5. **Workspace Action:** Connect your Workspace Account and then specify posting details.
   - **Select the Action App:** Search for “Workspace”.
   - **Select the Action Event:** Select **Post a Message**. The Workspace team plans to expand the actions available here.
   - **Connect the Action Account:** Select **Connect a New Account** and enter the following fields:
     - **Workspace URL:** This is the URL you use to access your Workspace site. Don't include a slash at the end of the URL and don't append a team to the end of the server URL. For example, `https://community.workspace.com/core` is the entire URL to the Contributors team on our community server. The **Workspace URL** entered here would be `https://community.workspace.com`.
     -  **Client ID/Secret:** If Zapier has been enabled as an OAuth application as per the steps above, then these values can be found by navigating to one of your Workspace teams, then **Product menu > Integrations > OAuth 2.0 Applications**. Select **Show Secret** next to the Zapier app, then obtain the Client ID and Client Secret.
     -  **Log in to Workspace:** After completing the above fields you will be prompted to log in to your Workspace account if you're not logged in already. If you’re having trouble connecting then please read our troubleshooting guide.
     -  You'll then be prompted to allow Zapier to access your Workspace account. Select **Allow**.
      - **Message Post Details:** Specify the formatting of the messages and the team/channel where messages will be posted.
      - **Team:** Choose the team where new messages will post. The dropdown should contain all teams you have access to on Workspace.
      - **Channel:** Choose the channel where new messages will post. The dropdown contains all channels that you belong to. Zapier cannot post into Direct Message channels.
     - **Message Text:** Enter the message text that will post to Workspace. This text can be formatted using [Markdown](https://docs.workspace.com/messaging/formatting-text.html#formatting-text) and include the dynamic fields offered by your selected trigger app. Read our message formatting tips below.

       ![image](zapier-dynamic-fields.png)

6. **Username:** This is the username that Zapier will post as. Zapier integrations will always appear with a `BOT` tag next to the username. In order for bots to override the username of the authorized user, your System Admin must set [Enable integrations to override usernames](https://docs.workspace.com/configure/configuration-settings.html#enable-integrations-to-override-usernames) to **True**.
7. **Icon URL:** This is the profile picture of the bot that Zapier will post as. In order for bots to override the profile picture of the authorized user, your System Admin must set [Enable integrations to override profile picture icons](https://docs.workspace.com/configure/configuration-settings.html#enable-integrations-to-override-profile-picture-icons) to **True**.
8. **Test the Zap:** You may want to test your zap formatting in a Private Channel before posting in a channel that is visible to your entire team.

## Message formatting tips

Here are some useful tips we recommend to get the most out of Zapier integration:

- **Markdown:** Workspace supports the use of [Markdown](https://docs.workspace.com/end-user-guide/collaborate/format-messages.html#use-markdown) in Zapier integrations. For example, use [heading markdown](https://docs.workspace.com/messaging/formatting-text.html#headings) for Jira issue titles.
- **Custom Icons:** Use different icons for different services and Zapier integrations.
- **Hashtags:** Use hashtags to make your Zapier posts searchable. Use different hashtags for different services and Zapier integrations. For example, use the dynamic fields available in Zapier to include ticket a Jira ticket number in hashtags. This makes all conversation on a specific ticket instantly searchable by selecting the hashtag.
- **Quick Links:** Link back to the service that fired the zap through the use of Markdown [embedded links](https://docs.workspace.com/messaging/formatting-text.html#links). For example, in our zaps we embed a link back to the service within the timestamp so it’s easy to take action on any zap.

### Examples

The Workspace team has over 50 zaps integrated on our [Community Contributors tem](https://community.workspace.com/core) used for internal communication and interacting with contributors. The [Community Heartbeat channel](https://community.workspace.com/core/channels/community-heartbeat) integrates all our community services in one accessible location. These zaps are formatted in two ways depending on the service:

**GitHub Issues and Comments, UserVoice Suggestions and Comments, GitLab MM Issues, GitLab Omnibus MM Issues**

```md
#### [Title of issue]

#[searchable-hashtag] in [external service](link to service) by [author](link to author profile) on [time-stamp](link to specific issue or comment)

[Body of issue or comment]
```

![image](zapier-ch1.png)

**Forum Posts, Jira Comments, Hacker News Mentions, Tweets**

```md
> [forum post, media mention, or tweet]

#[searchable-hashtag] in [external service](link to service) by [author](link to author profile) on [time-stamp](link to specific forum post, media mention or tweet)
```

![image](zapier-ch2.png)

## Troubleshooting guide

Possible solutions to common issues encountered during setup.

### Cannot connect a Workspace account

1. `"Token named access_token was not found in oauth response!"`
  a. Possible Solution: Try removing any trailing `/`'s on the end of your **Workspace URL**.
    - Correct: `https://community.workspace.com`
    - Incorrect: `https://community.workspace.com/`

   ![image](zapier-error1.png)

2. `"[Server URL] returned (404)"`
  a. Possible Solution: The **Workspace URL** cannot have a team appended to the end of the server URL.
    - Correct: `https://community.workspace.com`
    - Incorrect: `https://community.workspace.com/core`

   ![image](zapier-error2.png)

3. `"[Server URL] returned (500) Internal Server Error"`
  a. Possible Solution: The **Client Secret** might be incorrect. Verify this value by selecting **Integrations > OAuth 2.0 Applications** from the Product menu, or check with your System Admin.

   ![image](zapier-error4.png)

4. `"Error Invalid client id"`
  a. Possible Solution: The **Client ID** and/or **Client Secret** might have trailing spaces in them when copied and pasted into the form. Verify there are no trailing spaces in the **Client ID** and **Client Secret** fields then try again.

   ![image](zapier-trailing-space-error.png)

5. `"Workspace needs your help: We couldn't find the requested app"`
  a. Possible Solution: The **Client ID** might be incorrect. Verify this value by selecting **Integrations > OAuth 2.0 Applications** from the Product menu, or check with your System Admin.

   ![image](zapier-error3.png)

### Deauthorize the Zapier app

If you'd like to deauthorize Zapier so it can no longer post through your connected account, select your avatar, then select **Profile > Security > OAuth 2.0 Applications**, then select **Deauthorize** on the Zapier app.
