.. _wsctl_config:

wsctl config
------------

Configuration

Synopsis
~~~~~~~~


Configuration

Options
~~~~~~~

::

  -h, --help[=true|false]   help for config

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

* `wsctl <wsctl.rst>`_ 	 - Remote client for the Open Source, self-hosted Slack-alternative
* `wsctl config edit <wsctl_config_edit.rst>`_ 	 - Edit the config
* `wsctl config export <wsctl_config_export.rst>`_ 	 - Export the server configuration
* `wsctl config get <wsctl_config_get.rst>`_ 	 - Get config setting
* `wsctl config history <wsctl_config_history.rst>`_ 	 - List saved configurations
* `wsctl config migrate <wsctl_config_migrate.rst>`_ 	 - Migrate existing config between backends
* `wsctl config patch <wsctl_config_patch.rst>`_ 	 - Patch the config
* `wsctl config reload <wsctl_config_reload.rst>`_ 	 - Reload the server configuration
* `wsctl config reset <wsctl_config_reset.rst>`_ 	 - Reset config setting
* `wsctl config rollback <wsctl_config_rollback.rst>`_ 	 - Roll back to a saved configuration
* `wsctl config set <wsctl_config_set.rst>`_ 	 - Set config setting
* `wsctl config show <wsctl_config_show.rst>`_ 	 - Writes the server configuration to STDOUT
* `wsctl config subpath <wsctl_config_subpath.rst>`_ 	 - Update client asset loading to use the configured subpath

