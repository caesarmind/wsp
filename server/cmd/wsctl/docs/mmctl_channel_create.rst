.. _wsctl_channel_create:

wsctl channel create
--------------------

Create a channel

Synopsis
~~~~~~~~


Create a channel.

When the server requires channel attributes, pass each value with --attribute "<attribute>=<value>". The attribute can be its name or its ID, and a select value can be an option name or option ID. Quote the argument when it contains spaces. The text splits on the first "=", so a value may contain "=" and commas.

An attribute that holds one value (select, text) can be passed only once. Repeat --attribute to set several values on a multiselect or graph attribute. A graph value is the name or ID of one of its nodes. The values you pass replace any value the channel already holds for those attributes. Run "wsctl channel attributes fields" to see the attributes and their options.

::

  wsctl channel create [flags]

Examples
~~~~~~~~

::

    channel create --team myteam --name mynewchannel --display-name "My New Channel"
    channel create --team myteam --name mynewprivatechannel --display-name "My New Private Channel" --private
    channel create --team myteam --name ops --display-name "Ops" --attribute "Classification=Secret" --attribute "Region=EMEA" --attribute "Region=APAC"

Options
~~~~~~~

::

      --attribute stringArray   Attribute value to set, as "<attribute>=<value>". Repeat the flag to set several attributes or several values of a multiselect or graph attribute
      --display-name string     Channel Display Name
      --header string           Channel header
  -h, --help[=true|false]       help for create
      --name string             Channel Name
      --private[=true|false]    Create a private channel.
      --purpose string          Channel purpose
      --team string             Team name or ID

Options inherited from parent commands
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

::

      --config string                             path to the configuration file (default "$XDG_CONFIG_HOME/wsctl/config")
      --disable-pager[=true|false]                disables paged output
      --insecure-sha1-intermediate[=true|false]   allows to use insecure TLS protocols, such as SHA-1
      --insecure-tls-version[=true|false]         allows to use TLS versions 1.0 and 1.1
      --json[=true|false]                         the output format will be in json format
      --local[=true|false]                        allows communicating with the server through a unix socket
      --quiet[=true|false]                        prevent wsctl to generate output for the commands
      --strict[=true|false]                       will only run commands if the wsctl version matches the server one
      --suppress-warnings[=true|false]            disables printing warning messages

SEE ALSO
~~~~~~~~

* `wsctl channel <wsctl_channel.rst>`_ 	 - Management of channels

