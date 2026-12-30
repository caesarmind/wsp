.. _wsctl_plugin_install-url:

wsctl plugin install-url
------------------------

Install plugin from url

Synopsis
~~~~~~~~


Supply one or multiple URLs to plugins compressed in a .tar.gz file. Plugins must be enabled in the server's config settings

::

  wsctl plugin install-url <url>... [flags]

Examples
~~~~~~~~

::

    # You can install one plugin
    $ wsctl plugin install-url https://example.com/workspace-plugin.tar.gz

    # Or install multiple in one go
    $ wsctl plugin install-url https://example.com/workspace-plugin-one.tar.gz https://example.com/workspace-plugin-two.tar.gz

Options
~~~~~~~

::

  -f, --force[=true|false]   overwrite a previously installed plugin with the same ID, if any
  -h, --help[=true|false]    help for install-url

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

* `wsctl plugin <wsctl_plugin.rst>`_ 	 - Management of plugins

