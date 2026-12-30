.. _wsctl_config_subpath:

wsctl config subpath
--------------------

Update client asset loading to use the configured subpath

Synopsis
~~~~~~~~


Update the hard-coded production client asset paths to take into account Workspace running on a subpath. This command needs access to the Workspace assets directory to be able to rewrite the paths.

::

  wsctl config subpath [flags]

Examples
~~~~~~~~

::

    # you can rewrite the assets to use a subpath
    wsctl config subpath --assets-dir /opt/workspace/client --path /workspace

    # the subpath can have multiple steps
    wsctl config subpath --assets-dir /opt/workspace/client --path /my/custom/subpath

    # or you can fallback to the root path passing /
    wsctl config subpath --assets-dir /opt/workspace/client --path /

Options
~~~~~~~

::

  -a, --assets-dir string   directory of the Workspace assets in the local filesystem
  -h, --help[=true|false]   help for subpath
  -p, --path string         path to update the assets with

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

* `wsctl config <wsctl_config.rst>`_ 	 - Configuration

